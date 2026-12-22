#!/usr/bin/env node
// Web UI for the hub. A second front end to the same Router that the CLI
// reaches through tmux: messages typed here are pasted into the Router's tmux
// pane, and the conversation is read back from the Router's session transcript.
// Both front ends therefore see one conversation and one set of work records.
//
//   web/server.mjs [--host 127.0.0.1] [--port 8787]
//
// Environment: CCSA_WEB_HOST, CCSA_WEB_PORT, CCSA_HUB (hub directory; defaults
// to the parent of this file's directory), CCSA_TMUX_SOCKET (default ccsa).
//
// Access needs the token in .webui/token, created on first start. Open the URL
// that the server prints; the browser keeps the token afterwards.
// No dependencies beyond Node itself.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parsePrompt } from './prompt.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const hub = path.resolve(process.env.CCSA_HUB || path.join(here, '..'));
const pub = path.join(here, 'public');
const HOME = process.env.HOME || '/root';
const TMUX = ['-L', process.env.CCSA_TMUX_SOCKET || 'ccsa'];
const PANE = 'ccsa-router';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const host = arg('host', process.env.CCSA_WEB_HOST || '127.0.0.1');
const port = Number(arg('port', process.env.CCSA_WEB_PORT || 8787));

// ---------- token ----------
const tokenFile = path.join(hub, '.webui', 'token');
fs.mkdirSync(path.dirname(tokenFile), { recursive: true });
if (!fs.existsSync(tokenFile)) {
  fs.writeFileSync(tokenFile, crypto.randomBytes(24).toString('base64url') + '\n', { mode: 0o600 });
}
const token = fs.readFileSync(tokenFile, 'utf8').trim();

function authorized(req, url) {
  const h = req.headers.authorization || '';
  const given = h.startsWith('Bearer ') ? h.slice(7) : url.searchParams.get('t') || '';
  const a = Buffer.from(given), b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- helpers ----------
const read = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };
const rel = (...p) => path.join(hub, ...p);

function run(cmd, args, { input, timeout = 15000 } = {}) {
  return new Promise((resolve) => {
    const child = execFile(cmd, args, { cwd: hub, timeout, maxBuffer: 4 << 20 }, (err, stdout, stderr) => {
      resolve({ code: err ? (typeof err.code === 'number' ? err.code : 1) : 0, stdout: String(stdout), stderr: String(stderr) });
    });
    if (input !== undefined) { child.stdin.end(input); }
  });
}

// ---------- Router transcript ----------
function sessionId() { return (read(rel('.router', 'session-id')) || '').trim(); }

function transcriptPath(sid) {
  if (!sid) return null;
  const root = path.join(HOME, '.claude', 'projects');
  let dirs = [];
  try { dirs = fs.readdirSync(root); } catch { return null; }
  for (const d of dirs) {
    const p = path.join(root, d, `${sid}.jsonl`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function toolSummary(name, input = {}) {
  const pick = input.description || input.file_path || input.path || input.pattern || input.command || input.prompt || input.url || input.query || '';
  return String(pick).split('\n')[0].slice(0, 160);
}

// What a tool call amounts to, so the page can say "edited 2 files, ran 3
// commands" rather than count steps. `key` lets it count each file once.
const KINDS = {
  Edit: 'edit', Write: 'edit', NotebookEdit: 'edit', Read: 'read', Grep: 'search', Glob: 'search',
  Bash: 'run', WebSearch: 'web', WebFetch: 'web', SendMessage: 'message', SendToProject: 'message',
};
// Ids of the tasks a command sends to a Worker.
const dispatched = (command) => [...String(command || '').matchAll(/(?:^|[\s;&|/])bin\/dispatch\s+["']?(\d+)\b/g)].map((m) => m[1]);
function toolKind(name, input = {}) {
  if (name === 'Bash') {
    if (dispatched(input.command).length) return 'dispatch';
    if (/(^|[\s;&|/])bin\/task\s+\w/.test(input.command || '')) return 'record';
  }
  return KINDS[name] || 'other';
}

function textOf(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) return content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  return '';
}

// Turn one transcript entry into zero or more chat items.
function itemsFrom(o) {
  const out = [];
  if (o.isSidechain || o.isCompactSummary || o.isMeta) return out;
  const ts = o.timestamp;
  if (o.type === 'user') {
    const kind = o.origin && typeof o.origin === 'object' ? o.origin.kind : undefined;
    const content = o.message && o.message.content;
    if (Array.isArray(content) && content.some((b) => b.type === 'tool_result')) {
      for (const b of content) {
        if (b.type !== 'tool_result') continue;
        const id = `${o.uuid}:${b.tool_use_id}`;
        // `bin/task new` prints "012 tasks/012-homepage-font.md": the task was
        // born in this turn, and the page shows it here.
        const born = textOf(b.content).match(/^(\d+) tasks\/\1-[\w.-]*\.md$/m);
        if (born && !b.is_error) out.push({ id: `${id}:task`, role: 'task', ts, task: born[1] });
        // What the user answered to a question, or said about a plan, is part
        // of the conversation, though Claude Code files it as a tool result.
        const said = b.is_error && textOf(b.content).match(/the user said:\n([\s\S]*?)(?:\n\nNote: The user's next|$)/);
        const denied = b.is_error && /^The user doesn't want to proceed/.test(textOf(b.content));
        if (said) out.push({ id: `${id}:said`, role: 'user', ts, text: said[1].trim() });
        else if (b.is_error) out.push({ id, role: 'failure', ts, tool: b.tool_use_id, denied });
        const answers = o.toolUseResult && o.toolUseResult.answers;
        if (answers && typeof answers === 'object') out.push({ id: `${id}:qa`, role: 'answers', ts, tool: b.tool_use_id, answers: Object.entries(answers).map(([q, a]) => ({ q, a: String(a) })) });
      }
      return out;
    }
    const text = textOf(content).replace(/^\[Request interrupted by user[^\]]*\]\s*/, '').trim();
    if (!text) return out;
    if (kind === 'task-notification' || text.startsWith('<task-notification>')) {
      const summary = (text.match(/<summary>([\s\S]*?)<\/summary>/) || [])[1] || 'Background task finished';
      const status = (text.match(/<status>([\s\S]*?)<\/status>/) || [])[1] || '';
      out.push({ id: o.uuid, role: 'event', ts, text: summary.trim(), status });
    } else if (kind === undefined || kind === 'human') {
      if (text.startsWith('<') && /^<(system-reminder|local-command|command-|bash-)/.test(text)) return out;
      out.push({ id: o.uuid, role: 'user', ts, text });
    }
  } else if (o.type === 'assistant') {
    const blocks = (o.message && o.message.content) || [];
    // Claude Code writes API errors as if the Router had said them.
    if (o.isApiErrorMessage) return [{ id: o.uuid, role: 'error', ts, text: textOf(blocks).trim() }];
    blocks.forEach((b, i) => {
      if (b.type === 'text' && b.text.trim()) out.push({ id: `${o.uuid}:${i}`, role: 'assistant', ts, text: b.text });
      else if (b.type === 'tool_use') out.push({ id: `${o.uuid}:${i}`, role: 'tool', ts, tool: b.id, name: b.name, kind: toolKind(b.name, b.input), key: (b.input && (b.input.file_path || b.input.notebook_path)) || b.id, text: toolSummary(b.name, b.input) });
      if (b.type === 'tool_use' && b.name === 'Bash') for (const id of new Set(dispatched(b.input && b.input.command))) out.push({ id: `${o.uuid}:${i}:${id}`, role: 'task', ts, task: id });
    });
  }
  return out;
}

const chat = { file: null, offset: 0, rest: '', items: [], seq: 0 };
const MAX_ITEMS = 3000;

function refreshChat() {
  const file = transcriptPath(sessionId());
  if (file !== chat.file) { Object.assign(chat, { file, offset: 0, rest: '', items: [] }); }
  if (!file) return [];
  let size;
  try { size = fs.statSync(file).size; } catch { return []; }
  if (size < chat.offset) { Object.assign(chat, { offset: 0, rest: '', items: [] }); }
  if (size === chat.offset) return [];
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(size - chat.offset);
  fs.readSync(fd, buf, 0, buf.length, chat.offset);
  fs.closeSync(fd);
  chat.offset = size;
  const lines = (chat.rest + buf.toString('utf8')).split('\n');
  chat.rest = lines.pop();
  const fresh = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    let o; try { o = JSON.parse(line); } catch { continue; }
    for (const it of itemsFrom(o)) { it.seq = ++chat.seq; fresh.push(it); }
  }
  chat.items.push(...fresh);
  if (chat.items.length > MAX_ITEMS) chat.items.splice(0, chat.items.length - MAX_ITEMS);
  return fresh;
}

// ---------- Router pane ----------
// What the Router is doing, read off its screen. An open question is parsed by
// prompt.mjs; one it cannot read is still shown, once it has stood still for a
// while, so nothing the Router asks can go unseen.
const UNREAD_AFTER = 7000;
let unread = { id: '', since: 0 };

async function routerPane() {
  const alive = (await run('tmux', [...TMUX, 'has-session', '-t', PANE])).code === 0;
  if (!alive) return { alive: false, state: 'down', prompt: null };
  const cap = await run('tmux', [...TMUX, 'capture-pane', '-p', '-J', '-t', PANE, '-S', '-60']);
  let prompt = parsePrompt(cap.stdout);
  const working = /esc to interrupt/i.test(cap.stdout.trimEnd().split('\n').slice(-25).join('\n'));
  if (prompt && prompt.kind === 'screen') {
    if (unread.id !== prompt.id) unread = { id: prompt.id, since: Date.now() };
    if (working || Date.now() - unread.since < UNREAD_AFTER) return { alive: true, state: 'working', prompt: null };
  }
  return { alive: true, state: prompt ? 'asking' : working ? 'working' : 'idle', prompt };
}

// ---------- work records ----------
// A task file starts with front matter that bin/task keeps; the rest is
// Markdown for people to read.
function frontMatter(text) {
  const fields = {};
  const m = (text || '').match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { fields, body: text || '' };
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { fields, body: text.slice(m[0].length) };
}

function parseIndex() {
  const text = read(rel('INDEX.md')) || '';
  const alerts = [], tasks = [];
  for (const line of text.split('\n')) {
    if (/⚠\s*Router:/.test(line)) { alerts.push(line.replace(/^[-*\s]+/, '').trim()); continue; }
    if (!line.startsWith('- ')) continue;
    const m = line.match(/\[([^\]]+)\]\((tasks\/[^)]+)\)/);
    if (!m) continue;
    const [, label, file] = m;
    const parts = line.split(' · ');
    const proj = (parts[1] || '').match(/\[([^\]]+)\]/);
    const { fields } = frontMatter(read(rel(file)) || '');
    const idm = label.match(/^(\d+)\s+(.*)$/);
    tasks.push({
      id: idm ? idm[1] : label, title: idm ? idm[2] : label, file,
      project: proj ? proj[1] : (parts[1] || '').trim(),
      status: fields.status || '', note: fields.note || '', flag: fields.flag || '', warn: line.includes('⚠'),
      updated: fields.updated || '',
    });
  }
  return { alerts, tasks };
}

function runs() {
  const dir = rel('.runs');
  let ids = [];
  try { ids = fs.readdirSync(dir); } catch { return []; }
  return ids.map((id) => {
    const f = (n) => (read(path.join(dir, id, n)) || '').trim();
    let pending = 0;
    try { pending = fs.readdirSync(path.join(dir, id, 'pending')).length; } catch {}
    return { id, status: f('status'), project: f('project'), started: f('started'), ended: f('ended'), pending };
  }).filter((r) => r.status).sort((a, b) => (b.started || '').localeCompare(a.started || ''));
}

// Every task file not listed in INDEX.md: work that has ended. INDEX.md only
// lists open work, so without this the page would hide everything finished.
function pastTasks(openFiles) {
  let names = [];
  try { names = fs.readdirSync(rel('tasks')).filter((n) => /^[\w.-]+\.md$/.test(n)); } catch { return []; }
  return names.map((n) => {
    const file = `tasks/${n}`;
    if (openFiles.has(file)) return null;
    const { fields, body } = frontMatter(read(rel(file)) || '');
    const head = (body.match(/^#\s+(.+)$/m) || [])[1] || n.replace(/\.md$/, '');
    const idm = head.match(/^(\d+)\s+(.*)$/);
    const result = (body.split(/^## Outcome\s*$/m)[1] || '').trim().split('\n')[0];
    const outcome = result.length > 200 ? `${result.slice(0, 199).trimEnd()}…` : result;
    let updated = fields.updated || '';
    if (!updated) { try { updated = fs.statSync(rel(file)).mtime.toISOString(); } catch {} }
    return {
      id: fields.id || (idm ? idm[1] : head), title: fields.title || (idm ? idm[2] : head), file,
      project: fields.project || '', status: fields.status || '', outcome, updated,
    };
  }).filter(Boolean).sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }));
}

async function state() {
  const paused = read(rel('.paused'));
  const index = parseIndex();
  return {
    hub: path.basename(hub),
    router: await routerPane(),
    paused: paused ? paused.trim() : null,
    index,
    past: pastTasks(new Set(index.tasks.map((t) => t.file))),
    runs: runs(),
  };
}

// ---------- actions ----------
const KEYS = { enter: 'Enter', esc: 'Escape', up: 'Up', down: 'Down', y: 'y', n: 'n' };
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
const keys = (...k) => run('tmux', [...TMUX, 'send-keys', '-t', PANE, ...k]);

// Highlight one option of the open question. Returns false when the screen no
// longer shows the question the user saw: then nothing may be confirmed.
async function highlight(id, index) {
  for (let i = 0; i < 5; i++) {
    const { prompt } = await routerPane();
    if (!prompt || prompt.id !== id || !prompt.options[index]) return false;
    const by = index - prompt.cursor;
    if (!by) return true;
    await keys(...Array(Math.abs(by)).fill(by > 0 ? 'Down' : 'Up'));
    await sleep(200);
  }
  return false;
}

// Answer the open question: pick an option, press a key, or type an answer.
let answering = false;
async function answer({ id, option, key, text }) {
  if (answering) return { ok: false, error: 'busy' };
  answering = true;
  try {
    const { prompt } = await routerPane();
    if (!prompt || prompt.id !== id) return { ok: false, error: 'changed' };
    if (Object.hasOwn(KEYS, key ?? '')) return { ok: !(await keys(KEYS[key])).code };
    const index = typeof text === 'string' ? prompt.options.findIndex((o) => o.input) : option;
    const chosen = prompt.options[index];
    if (!chosen) return { ok: false, error: 'no such option' };
    if (!await highlight(id, index)) return { ok: false, error: 'changed' };
    if (typeof text === 'string') {
      // One line: Enter would end the answer early.
      await run('tmux', [...TMUX, 'send-keys', '-t', PANE, '-l', '--', text.trim().replace(/\s*\n\s*/g, ' ')]);
      await sleep(250);
      return { ok: !(await keys('Enter')).code };
    }
    return { ok: !(await keys(chosen.checked === null ? 'Enter' : 'Space')).code };
  } finally { answering = false; }
}

async function sendToRouter(text) {
  const pane = await routerPane();
  if (!pane.alive) return { ok: false, error: 'router-down' };
  // Enter after a pasted message would confirm whatever option is highlighted.
  if (pane.prompt && pane.prompt.kind === 'menu') return { ok: false, error: 'asking' };
  const buf = 'ccsa-web';
  let r = await run('tmux', [...TMUX, 'load-buffer', '-b', buf, '-'], { input: text });
  if (r.code) return { ok: false, error: r.stderr.trim() || 'load-buffer failed' };
  r = await run('tmux', [...TMUX, 'paste-buffer', '-p', '-d', '-b', buf, '-t', PANE]);
  if (r.code) return { ok: false, error: r.stderr.trim() || 'paste-buffer failed' };
  await new Promise((res) => setTimeout(res, 250));
  r = await run('tmux', [...TMUX, 'send-keys', '-t', PANE, 'Enter']);
  return r.code ? { ok: false, error: r.stderr.trim() } : { ok: true };
}

// ---------- HTTP ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'",
};

function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', ...SECURITY });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function body(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1 << 20) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
  });
}

const clients = new Set();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;

  if (!p.startsWith('/api/')) {
    const name = p === '/' ? 'index.html' : p.slice(1);
    if (!/^[\w.-]+$/.test(name)) return send(res, 404, 'Not found', 'text/plain');
    const file = path.join(pub, name);
    const data = read(file);
    if (data === null) return send(res, 404, 'Not found', 'text/plain');
    return send(res, 200, data, TYPES[path.extname(name)] || 'application/octet-stream');
  }

  if (!authorized(req, url)) return send(res, 401, { error: 'unauthorized' });

  try {
    if (req.method === 'GET' && p === '/api/state') return send(res, 200, await state());

    if (req.method === 'GET' && p === '/api/chat') {
      refreshChat();
      const limit = Math.min(Number(url.searchParams.get('limit')) || 400, MAX_ITEMS);
      return send(res, 200, { items: chat.items.slice(-limit), seq: chat.seq });
    }

    if (req.method === 'GET' && p === '/api/task') {
      const file = url.searchParams.get('file') || '';
      if (!/^tasks\/[\w.-]+\.md$/.test(file)) return send(res, 400, { error: 'bad file' });
      const text = read(rel(file));
      return text === null ? send(res, 404, { error: 'not found' }) : send(res, 200, { file, text: frontMatter(text).body });
    }

    if (req.method === 'GET' && p === '/api/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive', ...SECURITY });
      res.write('retry: 3000\n\n');
      // Push everything from here on; the page reads what came before itself.
      refreshChat();
      if (pushedSeq < 0) pushedSeq = chat.seq;
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }

    if (req.method === 'POST' && p === '/api/send') {
      const { text } = await body(req);
      if (typeof text !== 'string' || !text.trim()) return send(res, 400, { error: 'empty' });
      const r = await sendToRouter(text.replace(/\r\n/g, '\n'));
      return send(res, r.ok ? 200 : 409, r);
    }

    if (req.method === 'POST' && p === '/api/answer') {
      const r = await answer(await body(req));
      return send(res, r.ok ? 200 : 409, r);
    }

    if (req.method === 'POST' && p === '/api/router/start') {
      const r = await run(rel('router', 'start.sh'), []);
      return send(res, r.code ? 500 : 200, { ok: !r.code, output: (r.stdout + r.stderr).trim() });
    }

    if (req.method === 'POST' && (p === '/api/pause' || p === '/api/resume')) {
      const { reason } = await body(req);
      const script = rel('bin', p === '/api/pause' ? 'pause' : 'resume');
      const args = p === '/api/pause' && typeof reason === 'string' && reason.trim() ? [reason.trim().slice(0, 300)] : [];
      const r = await run(script, args);
      return send(res, r.code ? 500 : 200, { ok: !r.code, output: (r.stdout + r.stderr).trim() });
    }

    return send(res, 404, { error: 'not found' });
  } catch (e) {
    return send(res, 500, { error: String(e && e.message || e) });
  }
});

// Push changes to open pages.
// Pushes go by sequence number, not by what the last read returned, because
// an HTTP request may read the transcript between two ticks.
let lastState = '';
let pushedSeq = -1;
async function tick() {
  if (!clients.size) return;
  refreshChat();
  if (pushedSeq < 0) pushedSeq = chat.seq;
  const fresh = chat.items.filter((i) => i.seq > pushedSeq);
  pushedSeq = chat.seq;
  const s = await state();
  const sig = JSON.stringify(s);
  const msgs = [];
  if (fresh.length) msgs.push(`event: chat\ndata: ${JSON.stringify({ items: fresh, seq: chat.seq })}\n\n`);
  if (sig !== lastState) { lastState = sig; msgs.push(`event: state\ndata: ${sig}\n\n`); }
  if (!msgs.length) msgs.push(': ping\n\n');
  for (const c of clients) for (const m of msgs) c.write(m);
}
let ticking = false;
setInterval(async () => {
  if (ticking) return;
  ticking = true;
  try { await tick(); } catch {} finally { ticking = false; }
}, 1500);

server.listen(port, host, () => {
  const shown = host === '0.0.0.0' || host === '::' ? 'localhost' : host;
  console.log(`Web UI for ${hub}`);
  console.log(`Open: http://${shown}:${port}/#t=${token}`);
  if (host === '127.0.0.1' || host === 'localhost') {
    console.log('Listening on this machine only. From another computer: ssh -L ' + port + ':localhost:' + port + ' <server>');
  }
});

