'use strict';

// ---------- strings ----------
const STRINGS = {
  en: {
    loginTitle: 'Sign in to your hub',
    loginHelp: 'On the server, run web/start.sh and open the address it prints. Or paste the token from .webui/token here.',
    loginLabel: 'Access token',
    loginWrong: 'That token was not accepted. Copy it again from .webui/token.',
    loginButton: 'Sign in',
    close: 'Close',
    inputLabel: 'Message to the Router',
    inputPlaceholder: 'Tell the Router what you need…',
    send: 'Send',
    hint: 'Enter to send · Shift+Enter for a new line',
    tasks: 'Tasks',
    findTask: 'Find a task',
    noMatch: 'No task matches.',
    pin: 'Keep open at the side',
    unpin: 'Stop keeping it open',
    sum: { doing: (n) => `${n} in progress`, asks: (n) => `${n} waiting for you`, stuck: (n) => `${n} stuck`, held: (n) => `${n} on hold` },
    askLater: 'Later',
    details: 'Details',
    replied: 'Answered',
    noReport: 'The Worker stopped without a report',
    result: 'Result',
    request: 'What you asked for',
    process: (n) => `What happened (${n})`,
    inChat: 'Show in the conversation',
    ofTask: (t, q) => `${t}: ${q}`,
    groupEnded: 'Ended',
    noTasks: 'No tasks yet.\nNew work appears here once the Router takes it on.',
    emptyTitle: 'Talk to one agent',
    emptyBody: 'Describe the work in your own words. The Router hands it to a Worker in the right project and tells you when there is a result or a decision for you.',
    online: 'Online',
    working: 'Working…',
    asking: 'Waiting for your answer',
    down: 'Not running',
    thinking: 'The Router is working on it…',
    did: {
      dispatch: (n) => `briefed a Worker${n === 1 ? '' : ` ${n} times`}`,
      record: () => 'updated the task records',
      edit: (n) => `edited ${n} file${n === 1 ? '' : 's'}`,
      read: (n) => `read ${n} file${n === 1 ? '' : 's'}`,
      search: (n) => `searched ${n === 1 ? 'once' : `${n} times`}`,
      run: (n) => `ran ${n} command${n === 1 ? '' : 's'}`,
      web: (n) => `looked up the web ${n === 1 ? 'once' : `${n} times`}`,
      message: (n) => `sent ${n} message${n === 1 ? '' : 's'}`,
      other: (n) => `took ${n} other step${n === 1 ? '' : 's'}`,
      notice: (n) => `${n} background notice${n === 1 ? '' : 's'}`,
      denied: (n) => `you declined ${n}`,
      failed: (n) => `${n} failed`,
      unfinished: (n) => `${n} background job${n === 1 ? '' : 's'} did not finish`,
      join: ', ',
    },
    notice: 'Notice',
    failed: 'failed',
    denied: 'declined',
    askTitle: 'The Router needs your answer',
    askSkip: 'Skip',
    askPick: 'Pick an answer, or type your own…',
    askFirst: 'Answer the question above first',
    askType: 'Type an answer…',
    askChanged: 'The question changed before your answer arrived. Nothing was chosen.',
    prompt: [],
    downInput: 'The Router is not running',
    downDraft: 'Start the Router to send this.',
    startRouter: 'Start the Router',
    starting: 'Starting…',
    pause: 'Pause all work',
    resume: 'Resume work',
    pausedSince: (r) => `Paused: ${r}`,
    pauseReason: 'Why are you pausing? (optional)',
    sendFailed: 'Not delivered: the Router is not running.',
    sendError: (e) => `Not delivered: ${e}`,
    lost: 'Connection lost. Reconnecting…',
    status: { open: 'Not started', waiting: 'Waiting for you', 'on hold': 'On hold', done: 'Done', dropped: 'Dropped' },
    run: { running: 'In progress', queued: 'Queued', retrying: 'Retrying', paused: 'Paused', ok: 'Finished', failed: 'Failed' },
    keys: { enter: 'Continue', esc: 'Cancel', up: '↑', down: '↓', y: 'Yes', n: 'No' },
    ago: { now: 'now', m: (n) => `${n}m`, h: (n) => `${n}h`, d: (n) => `${n}d` },
    pending: (n) => `${n} queued`,
  },
  zh: {
    loginTitle: '登录你的 Super-agent',
    loginHelp: '在服务器上运行 web/start.sh，打开它打印出来的网址即可。也可以把 .webui/token 里的口令粘贴到这里。',
    loginLabel: '访问口令',
    loginWrong: '口令不对。请从 .webui/token 重新复制。',
    loginButton: '登录',
    close: '关闭',
    inputLabel: '发给 Router 的消息',
    inputPlaceholder: '告诉 Router 你要做什么…',
    send: '发送',
    hint: 'Enter 发送 · Shift+Enter 换行',
    tasks: '任务',
    findTask: '搜索任务',
    noMatch: '没有找到这样的任务。',
    pin: '固定在旁边',
    unpin: '取消固定',
    sum: { doing: (n) => `${n} 件在做`, asks: (n) => `${n} 件等你`, stuck: (n) => `${n} 件卡住`, held: (n) => `${n} 件叫停` },
    askLater: '先不答',
    details: '查看详情',
    replied: '已回答',
    noReport: 'Worker 停了，但没有回报',
    result: '结果',
    request: '你当时说的',
    process: (n) => `过程（${n} 条）`,
    inChat: '在对话里看',
    ofTask: (t, q) => `${t}：${q}`,
    groupEnded: '已结束',
    noTasks: '还没有任务。\nRouter 接下新活后会出现在这里。',
    emptyTitle: '只跟一个助手说话',
    emptyBody: '用你自己的话描述要做的事。Router 会交给对应项目里的 Worker 去做，有结果或需要你决定时再告诉你。',
    online: '在线',
    working: '正在处理…',
    asking: '在等你回答',
    down: '没在运行',
    thinking: 'Router 正在处理…',
    did: {
      dispatch: (n) => (n === 1 ? '把活派给了 Worker' : `给 Worker 派了 ${n} 次活`),
      record: () => '更新了任务记录',
      edit: (n) => `改了 ${n} 个文件`,
      read: (n) => `读了 ${n} 个文件`,
      search: (n) => `搜了 ${n} 次`,
      run: (n) => `跑了 ${n} 条命令`,
      web: (n) => `上网查了 ${n} 次`,
      message: (n) => `发了 ${n} 条消息`,
      other: (n) => `做了 ${n} 步其他操作`,
      notice: (n) => `收到 ${n} 条后台通知`,
      denied: (n) => `${n} 步你没同意`,
      failed: (n) => `${n} 步没成功`,
      unfinished: (n) => `${n} 个后台任务没跑完`,
      join: '，',
    },
    notice: '通知',
    failed: '没成功',
    denied: '你没同意',
    askTitle: 'Router 在等你回答',
    askSkip: '不回答',
    askPick: '选一个，或者直接打字回答…',
    askFirst: '先回答上面的问题',
    askType: '打字回答…',
    askChanged: '问题已经变了，刚才的回答没有生效。',
    // Claude Code's own wording; anything else is shown as it stands.
    prompt: [
      [/^Do you want to proceed\?$/, '允许执行吗？'],
      [/^Do you want to make this edit to (.+)\?$/, '允许修改 $1 吗？'],
      [/^Do you want to create (.+)\?$/, '允许新建 $1 吗？'],
      [/^Would you like to proceed\?$/, '按这个计划做吗？'],
      [/^Trust this folder\?$/, '信任这个文件夹吗？'],
      [/^Files here can run code without asking\. Learn more$/m, '这里的文件可以不经询问就运行代码。'],
      [/^Bash command$/m, '运行命令'],
      [/^Create file$/m, '新建文件'],
      [/^Edit file$/m, '修改文件'],
      [/^Ready to code\?\nHere is Claude's plan:\n*/, ''],
      [/^Claude requested permissions to edit (.+) which is a sensitive file\.$/m, '它要改动 $1，这是敏感文件。'],
      [/^Yes$/, '允许'],
      [/^No$/, '不允许'],
      // A permission's scope is kept word for word.
      [/^Yes, and switch to auto mode.*$/, '允许，并切换到自动模式'],
      [/^Yes, and don['’]t ask again for:? (.+)$/, '允许，以后不再问：$1'],
      [/^Yes, and allow Claude to edit files in its (.+) folder for this session$/, '允许，这次会话里改 $1 文件夹都不再问'],
      [/^Yes, and use auto mode$/, '按计划做，并切换到自动模式'],
      [/^Yes, manually approve edits$/, '按计划做，每次修改都问我'],
      [/^Yes, I trust this folder$/, '信任'],
      [/^No, exit$/, '不信任，退出'],
      [/^Submit answers$/, '提交'],
      [/^Cancel$/, '取消'],
      [/^Next$/, '下一步'],
    ],
    downInput: 'Router 没在运行',
    downDraft: '启动 Router 后才能发送',
    startRouter: '启动 Router',
    starting: '正在启动…',
    pause: '暂停所有工作',
    resume: '恢复工作',
    pausedSince: (r) => `已暂停：${r}`,
    pauseReason: '暂停的原因（可不填）',
    sendFailed: '没发出去：Router 没在运行。',
    sendError: (e) => `没发出去：${e}`,
    lost: '连接断开，正在重连…',
    status: { open: '还没开始', waiting: '等你回答', 'on hold': '已叫停', done: '已完成', dropped: '已放弃' },
    run: { running: '正在做', queued: '排队中', retrying: '重试中', paused: '已暂停', ok: '已结束', failed: '失败' },
    keys: { enter: '继续', esc: '取消', up: '↑', down: '↓', y: '是', n: '否' },
    ago: { now: '刚刚', m: (n) => `${n}分钟`, h: (n) => `${n}小时`, d: (n) => `${n}天` },
    pending: (n) => `${n} 条待处理`,
  },
};
const lang = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
const T = STRINGS[lang];
document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T[el.dataset.i18n]; });
document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = T[el.dataset.i18nPlaceholder]; });
document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', T[el.dataset.i18nLabel]); el.title = T[el.dataset.i18nLabel]; });

// ---------- tiny helpers ----------
const $ = (id) => document.getElementById(id);
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) el.append(k instanceof Node ? k : String(k));
  return el;
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}
const dot = (cls = '') => h('span', { class: `dot ${cls}` });
function ago(iso) {
  const t = Date.parse(iso);
  if (!t) return '';
  const s = (Date.now() - t) / 1000;
  if (s < 60) return T.ago.now;
  if (s < 3600) return T.ago.m(Math.floor(s / 60));
  if (s < 86400) return T.ago.h(Math.floor(s / 3600));
  return T.ago.d(Math.floor(s / 86400));
}
function clock(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  const today = new Date().toDateString() === d.toDateString();
  return today ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ---------- markdown (escape first, then a small safe subset) ----------
function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`\n]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`);
  s = s.replace(/\[([^\]]+)\]\((?!https?:)[^\s)]+\)/g, '$1');
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (_, p, u) => `${p}<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  return s;
}
function markdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isTableSep = (l) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(l);
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => inline(c.trim()));
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
    } else if (/^\s*$/.test(l)) { i++; }
    else if (/^#{1,6}\s/.test(l)) { out.push(`<h3>${inline(l.replace(/^#+\s*/, ''))}</h3>`); i++; }
    else if (/^\s*>/.test(l)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ''));
      out.push(`<blockquote>${markdown(buf.join('\n'))}</blockquote>`);
    } else if (/\|/.test(l) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = cells(l);
      i += 2;
      const rows = [];
      while (i < lines.length && /\|/.test(lines[i]) && lines[i].trim()) rows.push(cells(lines[i++]));
      out.push(`<table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    } else if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) {
      const ordered = /^\s*\d/.test(l);
      const items = [];
      while (i < lines.length && (/^\s*([-*+]|\d+[.)])\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        if (/^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) items.push(lines[i].replace(/^\s*([-*+]|\d+[.)])\s+/, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</${tag}>`);
    } else {
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(```|#{1,6}\s|\s*>|\s*([-*+]|\d+[.)])\s+)/.test(lines[i])) buf.push(inline(lines[i++]));
      out.push(`<p>${buf.join('<br>')}</p>`);
    }
  }
  return out.join('');
}

// ---------- API ----------
let token = '';
const fromHash = new URLSearchParams(location.hash.slice(1)).get('t');
if (fromHash) {
  localStorage.setItem('ccsa-token', fromHash);
  history.replaceState(null, '', location.pathname);
}
token = localStorage.getItem('ccsa-token') || '';

async function api(path, opts = {}) {
  const res = await fetch(path, {
    ...opts,
    headers: { Authorization: `Bearer ${token}`, ...(opts.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (res.status === 401) { showLogin(true); throw new Error('unauthorized'); }
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) { const e = new Error(data.error || res.statusText); e.data = data; throw e; }
  return data;
}
const post = (path, data = {}) => api(path, { method: 'POST', body: JSON.stringify(data) });

// ---------- login ----------
function showLogin(wrong) {
  $('app').hidden = true;
  $('login').hidden = false;
  $('login-error').hidden = !wrong;
  $('login-token').focus();
}
$('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  token = $('login-token').value.trim();
  localStorage.setItem('ccsa-token', token);
  start();
});

// ---------- chat rendering ----------
const messages = $('messages');
const scroller = $('chat-scroll');
let lastSeq = 0;
let group = null; // current run of tool steps and background notices
let pendingEls = [];
let turn = null; // what opened the current turn: a prompt, or a notice that woke the Router

function nearBottom() { return scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 120; }
function toBottom() { scroller.scrollTop = scroller.scrollHeight; }

// "edited 2 files, ran 3 commands, 1 failed": what the steps amount to.
function describeSteps(steps) {
  const seen = {};
  let failed = 0, unfinished = 0, denied = 0;
  for (const li of steps) {
    (seen[li.dataset.kind] ||= new Set()).add(li.dataset.key);
    if (li.classList.contains('denied')) { denied++; continue; }
    if (!li.classList.contains('failed')) continue;
    if (li.dataset.kind === 'notice') unfinished++; else failed++;
  }
  // Bookkeeping is worth a mention only when nothing else was done.
  if (Object.keys(seen).some((k) => k !== 'record' && k !== 'notice')) delete seen.record;
  const parts = Object.keys(T.did).filter((k) => seen[k] && k !== 'notice').map((k) => T.did[k](seen[k].size));
  if (denied) parts.push(T.did.denied(denied));
  if (failed) parts.push(T.did.failed(failed));
  if (unfinished) parts.push(T.did.unfinished(unfinished));
  if (!parts.length && seen.notice) parts.push(T.did.notice(seen.notice.size));
  const text = parts.join(T.did.join);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function relabel(g) {
  const steps = [...g.querySelectorAll('li')];
  g.querySelector('summary span').textContent = describeSteps(steps);
  // Record keeping alone is not news: the task's line already shows it.
  g.hidden = steps.every((li) => li.dataset.kind === 'record' && !li.matches('.failed, .denied'));
}

function addStep({ kind, key, name, text, tool, failed }) {
  if (!group) {
    // A notice with no prompt before it wakes the Router: a turn of its own.
    const prev = messages.lastElementChild;
    const wakes = kind === 'notice' && prev && !prev.matches('.msg.user');
    group = h('details', { class: `activity${wakes ? ' wakes' : ''}` }, h('summary', { class: 'line' }, h('span')), h('ol'));
    messages.append(group);
    if (wakes) turn = group;
  }
  group.querySelector('ol').append(h('li', { class: failed ? 'failed' : '', 'data-kind': kind, 'data-key': key, 'data-tool': tool },
    h('b', {}, name), h('span', { title: text }, text), h('i', {}, T.failed)));
  relabel(group);
}

// A message, with what it answers named above it. Answers to a Worker's
// question carry the task in their first line, so the Router knows too.
const RE_LINE = /^\[Re: task (\d+) ([^\n]*)\]\n([\s\S]+)$/;
function bubble(text) {
  const m = text.match(RE_LINE);
  return h('div', { class: 'bubble' }, m ? [h('span', { class: 're' }, m[2]), m[3]] : text);
}

// A task is one line under the prompt it came from. It stays there and changes
// in place; a follow-up moves it to the turn that followed up.
function placeTask(id) {
  let el = messages.querySelector(`.task-line[data-task="${CSS.escape(id)}"]`);
  if (!el) el = h('button', { class: 'task-line', 'data-task': id, onclick: () => openLine(id) });
  let after = turn && turn.isConnected ? turn : null;
  while (after && after.nextElementSibling?.matches('.task-line') && after.nextElementSibling !== el) after = after.nextElementSibling;
  if (after) after.after(el); else { messages.append(el); group = null; }
  drawLine(el);
}

function renderItem(it) {
  if (it.role === 'tool') return addStep(it);
  if (it.role === 'task') return placeTask(it.task);
  if (it.role === 'event') {
    return addStep({ kind: 'notice', key: it.id, name: T.notice, text: it.text, failed: it.status && it.status !== 'completed' });
  }
  if (it.role === 'answers') {
    // The step that asked is told in full here, so its line goes.
    const li = messages.querySelector(`li[data-tool="${CSS.escape(it.tool)}"]`);
    const g = li && li.closest('.activity');
    if (li) li.remove();
    if (g && g.querySelector('li')) relabel(g); else if (g) g.remove();
    group = null;
    for (const { q, a } of it.answers) {
      messages.append(h('div', { class: 'msg prose' }, h('p', {}, q)), h('div', { class: 'msg user reply', title: new Date(it.ts).toLocaleString() }, h('div', { class: 'bubble' }, a)));
    }
    return;
  }
  if (it.role === 'failure') {
    const li = messages.querySelector(`li[data-tool="${CSS.escape(it.tool)}"]`);
    if (li) {
      li.classList.add(it.denied ? 'denied' : 'failed');
      if (it.denied) li.querySelector('i').textContent = T.denied;
      relabel(li.closest('.activity'));
    }
    return;
  }
  group = null;
  if (it.role === 'user') {
    const i = pendingEls.findIndex((p) => p.dataset.text === it.text.trim());
    if (i >= 0) { pendingEls[i].remove(); pendingEls.splice(i, 1); }
    // No visible timestamp under each prompt; the time shows on hover.
    turn = h('div', { class: 'msg user', title: new Date(it.ts).toLocaleString() }, bubble(it.text));
    messages.append(turn);
  } else if (it.role === 'assistant') {
    const el = h('div', { class: 'msg prose' });
    el.innerHTML = markdown(it.text);
    messages.append(el);
  } else if (it.role === 'error') {
    messages.append(h('div', { class: 'line error-line' }, dot('stop'), h('div', { class: 'prose' })));
    messages.lastElementChild.lastElementChild.innerHTML = markdown(it.text);
  }
}

function notice(text) {
  messages.append(h('div', { class: 'line' }, dot('stop'), h('span', {}, text)));
  toBottom();
}

function emptyState() {
  return h('div', { class: 'empty' }, h('h2', {}, T.emptyTitle), h('p', {}, T.emptyBody));
}

function addItems(items, { initial } = {}) {
  const stick = initial || nearBottom();
  thinkingEl?.remove();
  for (const it of items) {
    if (it.seq <= lastSeq) continue;
    messages.querySelector('.empty')?.remove();
    renderItem(it);
    lastSeq = it.seq;
  }
  if (!messages.querySelector('.msg, .line, .activity, .task-line')) messages.replaceChildren(emptyState());
  placeThinking();
  if (stick) toBottom();
}

let thinkingEl = null;
let routerState = 'idle';
function placeThinking() {
  thinkingEl?.remove();
  thinkingEl = null;
  if (routerState === 'working') {
    thinkingEl = h('div', { class: 'line' }, dot('go pulse'), h('span', {}, T.thinking));
    messages.append(thinkingEl);
  }
}

// ---------- state rendering ----------
let current = null;

function taskStatusText(t) {
  const s = (t.status || '').toLowerCase();
  const key = Object.keys(T.status).find((k) => s.startsWith(k));
  return key ? T.status[key] : t.status;
}
function runInfo(r) {
  const s = r.status;
  if (s.startsWith('running')) return { dot: 'go pulse', text: T.run.running, active: true };
  if (s.startsWith('queued')) return { dot: 'wait', text: T.run.queued, active: true };
  if (s.startsWith('retrying')) return { dot: 'wait pulse', text: T.run.retrying, active: true };
  if (s.startsWith('paused')) return { dot: '', text: T.run.paused, active: true };
  if (s === 'exited 0') return { dot: '', text: T.run.ok, active: false };
  return { dot: 'stop', text: T.run.failed, active: false };
}

// ---------- the Router's questions ----------
// Whatever the Router asks in its terminal is asked here. The server reads the
// question off the screen; one it cannot read arrives as plain text and gets
// the usual keys, so the user never has to open the terminal.
const say = (text) => T.prompt.reduce((s, [re, to]) => s.replace(re, to), text).replace(/\s{2,}/g, ' · ');
const sayAll = (text) => T.prompt.reduce((s, [re, to]) => s.replace(re, to), text).trim();
let shownPrompt = '';

const openPrompt = () => (current && current.router.prompt) || null;
const typedAnswer = (p) => !!p && p.kind === 'menu' && p.options.some((o) => o.input);

async function reply(data) {
  const p = openPrompt();
  if (!p) return false;
  $('banner').querySelectorAll('button').forEach((b) => { b.disabled = true; });
  let ok = true;
  try { await post('/api/answer', { id: p.id, ...data }); } catch (e) {
    ok = false;
    if (e.data && e.data.error === 'changed') notice(T.askChanged);
  }
  shownPrompt = ''; // draw again, with live buttons, whatever comes back
  setTimeout(refreshState, 350);
  setTimeout(refreshState, 1500);
  return ok;
}

function renderPrompt(p) {
  const key = JSON.stringify(p) || '';
  if (key === shownPrompt) return;
  shownPrompt = key;
  const banner = $('banner');
  if (!p) return;
  banner.hidden = false;
  const scrolled = banner.querySelector('.ask-detail')?.scrollTop || 0;

  const pick = (i) => () => reply({ option: i });
  const options = p.options.map((o, i) => ({ ...o, i })).filter((o) => !o.input);
  const isNo = (o) => /^(No\b|Cancel)/.test(o.label);
  const button = (o, primary) => h('button', { class: `btn${primary ? ' primary' : ''}`, title: o.label, onclick: pick(o.i) }, h('span', {}, say(o.label)));
  const boxes = options.some((o) => o.checked !== null);
  const asRows = boxes || options.length > 4 || options.some((o) => o.about) || typedAnswer(p) && !options.some((o) => /^Yes/.test(o.label));

  const rows = asRows ? options.filter((o) => !boxes || o.checked !== null) : [];
  const buttons = asRows ? options.filter((o) => !rows.includes(o)) : options;
  const first = buttons.find((o) => !isNo(o));
  const actions = [];
  if (p.kind === 'screen') {
    const yn = /\(y\/n\)|\[y\/n\]/i.test(p.detail);
    for (const k of yn ? ['esc', 'n', 'y'] : ['esc', 'up', 'down', 'enter']) {
      actions.push(h('button', { class: `btn${k === 'enter' || k === 'y' ? ' primary' : ''}`, onclick: () => reply({ key: k }) }, T.keys[k]));
    }
  } else {
    if (!options.some(isNo)) actions.push(h('button', { class: 'btn quiet', onclick: () => reply({ key: 'esc' }) }, T.askSkip));
    actions.push(...buttons.slice().reverse().map((o) => button(o, o === first)));
  }
  const detail = sayAll(p.detail);
  banner.className = 'card ask';
  banner.replaceChildren(...[
    h('p', { class: 'ask-title' }, p.title ? say(p.title) : T.askTitle),
    detail && h('pre', { class: `ask-detail${/^Do you want/.test(p.title) || p.kind === 'screen' ? ' mono' : ''}` }, detail),
    rows.length ? h('div', { class: 'ask-rows' }, rows.map((o) => h('button', { class: 'ask-row', role: boxes ? 'checkbox' : null, 'aria-checked': boxes ? String(o.checked) : null, onclick: pick(o.i) },
      boxes ? h('span', { class: 'box' }, o.checked ? icon('check') : null) : null,
      h('span', {}, h('span', { class: 'ask-label' }, say(o.label)), o.about ? h('span', { class: 'ask-about' }, o.about) : null)))) : null,
    h('div', { class: 'actions' }, actions),
  ].filter(Boolean));
  const d = banner.querySelector('.ask-detail');
  if (d) d.scrollTop = scrolled;
}

// A Worker's question, asked in the same place. One at a time, oldest first;
// `marks` remembers which ones the user has answered or put off.
let marks = {};
let front = ''; // the task whose question the user asked to see first
try { marks = JSON.parse(sessionStorage.getItem('ccsa-marks')) || {}; } catch {}
function mark(id, how) {
  const t = findTask(id);
  if (how && t) marks[id] = { how, q: questionOf(t) }; else delete marks[id];
  sessionStorage.setItem('ccsa-marks', JSON.stringify(marks));
  if (current) renderState(current);
}
const questionOf = (t) => (t.note || '').match(/^waiting for user:\s*(.+)$/i)?.[1] || '';
const markOf = (t) => (marks[t.id] && marks[t.id].q === questionOf(t) ? marks[t.id].how : '');
// "Which font? [Song / Hei]": a question may end with its answers.
function splitQuestion(q) {
  const m = q.match(/^(.*?)\s*\[([^[\]]+\s\/\s[^[\]]+)\]\s*$/);
  return m ? { text: m[1], options: m[2].split(/\s+\/\s+/).map((x) => x.trim()).filter(Boolean) } : { text: q, options: [] };
}
function askedTask() {
  if (!current || current.router.prompt || current.router.state === 'down') return null;
  return current.index.tasks.filter((t) => questionOf(t) && !markOf(t))
    .sort((a, b) => (b.id === front) - (a.id === front) || (a.updated || '').localeCompare(b.updated || '') || a.id.localeCompare(b.id, undefined, { numeric: true }))[0] || null;
}
async function answerTask(t, text) {
  mark(t.id, 'answered');
  if (!await deliver(`[Re: task ${t.id} ${t.title}: ${splitQuestion(questionOf(t)).text}]\n${text.trim()}`)) { mark(t.id, ''); return false; }
  return true;
}
let shownTask = '';
function renderTaskQuestion(t) {
  const key = t ? `${t.id} ${t.note}` : '';
  if (key === shownTask) return;
  shownTask = key;
  if (!t) return;
  const { text, options } = splitQuestion(questionOf(t));
  const banner = $('banner');
  banner.className = 'card ask';
  banner.hidden = false;
  banner.replaceChildren(
    h('p', { class: 'ask-title' }, T.ofTask(t.title, text)),
    h('div', { class: 'actions' },
      h('button', { class: 'btn quiet', onclick: () => openTask(t) }, T.details),
      h('button', { class: 'btn quiet', onclick: () => mark(t.id, 'later') }, T.askLater),
      options.map((o) => h('button', { class: 'btn', title: o, onclick: () => answerTask(t, o) }, h('span', {}, o)))),
  );
}

function renderState(s) {
  current = s;
  // A question that is gone may be asked again: forget what was done with it.
  for (const id of Object.keys(marks)) {
    const t = findTask(id);
    if (!t || questionOf(t) !== marks[id].q) delete marks[id];
  }
  const stick = nearBottom();
  const r = s.router;
  routerState = r.state;

  // header
  const label = { idle: T.online, working: T.working, asking: T.asking, down: T.down }[r.state];
  const d = { idle: 'go', working: 'go pulse', asking: 'wait pulse', down: 'stop' }[r.state];
  $('router-status').replaceChildren(dot(d), h('span', {}, label));
  const down = r.state === 'down';
  $('app').classList.toggle('router-down', down);
  $('send').disabled = down || (r.prompt?.kind === 'menu' && !typedAnswer(r.prompt));
  $('send').hidden = down;
  const sb = $('start-router');
  if (!down) startingUntil = 0;
  sb.hidden = !down;
  sb.disabled = Date.now() < startingUntil;
  sb.textContent = sb.disabled ? T.starting : T.startRouter;
  input.placeholder = down ? T.downInput : !r.prompt ? T.inputPlaceholder
    : r.prompt.kind === 'screen' ? T.askType : typedAnswer(r.prompt) ? T.askPick : T.askFirst;
  const asked = askedTask();
  if (asked) input.placeholder = splitQuestion(questionOf(asked)).options.length ? T.askPick : T.askType;
  updateHint();

  renderPrompt(r.prompt);
  renderTaskQuestion(asked);
  if (!r.prompt && !asked) { $('banner').hidden = true; $('banner').replaceChildren(); }

  // alerts
  $('alerts').replaceChildren(...s.index.alerts.map((a) => h('p', { class: 'alert' }, icon('alert'), h('span', {}, a))));

  // pause
  const pa = $('pause-area');
  // Offered only while there is work to pause.
  const busy = r.state === 'working' || s.runs.some((x) => runInfo(x).active)
    || s.index.tasks.some((t) => /^open/i.test(t.status || ''));
  if (s.paused) {
    pa.replaceChildren(h('button', { class: 'pause-btn on', title: T.pausedSince(s.paused.replace(/^\S+\s*/, '') || s.paused), onclick: resumeHub }, icon('play'), h('span', {}, T.resume)));
  } else if (busy) {
    pa.replaceChildren(h('button', { class: 'pause-btn', onclick: pauseHub }, icon('pause'), h('span', {}, T.pause)));
  } else {
    pa.replaceChildren();
  }

  renderTasks();
  placeThinking();
  if (stick) toBottom();
}

// ---------- tasks ----------
// A task shows as a line in the conversation, as a question above the composer
// when it needs the user, and as a count in the header. The panel behind the
// count lists them all.
const allTasks = () => (current ? [...current.index.tasks, ...(current.past || [])] : []);
const findTask = (id) => allTasks().find((t) => t.id === id);
const isPast = (t) => /^(done|dropped)/i.test(t.status || '');

// What a task is doing, in a few words. `rank` orders the panel; `sum` is the
// count in the header it belongs to.
function taskState(t) {
  const s = (t.status || '').toLowerCase();
  if (isPast(t)) return { rank: 9, done: s.startsWith('done'), sub: t.outcome || taskStatusText(t) };
  const run = current.runs.find((r) => r.id === t.id);
  const r = run && runInfo(run);
  if (questionOf(t)) {
    if (markOf(t) === 'answered') return { rank: 2, sum: 'doing', dot: 'go', sub: T.replied };
    return { rank: 0, sum: 'asks', dot: 'wait', sub: T.status.waiting, question: splitQuestion(questionOf(t)).text };
  }
  if (t.flag || t.warn) return { rank: 1, sum: 'stuck', dot: 'stop', sub: t.flag || t.note, warn: true };
  if (r && r.active) {
    return { rank: 2, sum: 'doing', dot: r.dot, sub: [r.text, run.started && ago(run.started), run.pending && T.pending(run.pending)].filter(Boolean).join(' · ') };
  }
  if (s.startsWith('on hold')) return { rank: 4, sum: 'held', dot: '', sub: T.status['on hold'] };
  if (s.startsWith('waiting')) return { rank: 1, sum: 'stuck', dot: 'stop', sub: /without a report/.test(t.note) ? T.noReport : t.note.replace(/^(blocked|failed):\s*/, ''), warn: true };
  return { rank: 3, sum: 'doing', dot: 'go', sub: taskStatusText(t) };
}

function drawLine(el) {
  const t = findTask(el.dataset.task);
  el.hidden = !t;
  if (!t) return;
  const st = taskState(t);
  el.title = `${t.id} · ${t.project}`;
  el.replaceChildren(st.done ? icon('check') : dot(st.dot || ''),
    h('span', { class: `task-text${st.warn ? ' warn' : ''}` }, h('b', {}, t.title), h('span', {}, st.sub)), icon('chev'));
}

// A line that waits for an answer brings its question back; others show details.
function openLine(id) {
  const t = findTask(id);
  if (!t) return;
  if (questionOf(t) && !isPast(t)) { ask(t); return; }
  openTask(t);
}
function ask(t) {
  front = t.id;
  mark(t.id, '');
  if (askedTask()?.id !== t.id) { openTask(t); return; }
  input.focus();
}

function showInChat(id) {
  const el = messages.querySelector(`.task-line[data-task="${CSS.escape(id)}"]`);
  if (!el) return false;
  el.scrollIntoView({ block: 'center' });
  el.classList.remove('flash');
  void el.offsetWidth; // restart the animation
  el.classList.add('flash');
  return true;
}

function renderTasks() {
  messages.querySelectorAll('.task-line').forEach(drawLine);
  const open = current.index.tasks.map((t) => ({ ...t, st: taskState(t) })).sort((a, b) => a.st.rank - b.st.rank);
  const past = current.past || [];

  // header: "2 in progress · 1 waiting for you"; nothing when nothing is open
  const count = (k) => open.filter((t) => t.st.sum === k).length;
  const sums = ['asks', 'stuck', 'doing', 'held'].filter(count);
  $('tasks-sum').replaceChildren(...sums.map((k) => h('span', { class: k }, T.sum[k](count(k)))));
  $('tasks-btn').title = T.tasks;
  $('tasks-btn').setAttribute('aria-label', [T.tasks, ...sums.map((k) => T.sum[k](count(k)))].join(' · '));
  // The tab says when something waits, for a user who is elsewhere.
  const waits = count('asks') + (current.router.prompt ? 1 : 0);
  document.title = (waits ? `(${waits}) ` : '') + pageTitle;

  if ($('tasks-panel').hidden) return;
  const find = $('tasks-find').value.trim().toLowerCase();
  const hit = (t) => !find || [t.id, t.title, t.project, t.note, t.outcome].some((x) => (x || '').toLowerCase().includes(find));
  const row = (t, st, cls, go) => h('li', { class: cls }, h('button', { class: 'row', title: `${t.id} · ${t.project}`, onclick: go },
    h('span', { class: 'name' }, st.dot === undefined ? null : dot(st.dot), h('span', {}, t.title)),
    cls === 'past' ? h('span', { class: 'meta' }, ago(t.updated)) : null,
    h('span', { class: `sub${st.question ? ' asks' : ''}${st.warn ? ' warn' : ''}` }, st.question || st.sub)));
  const jump = (t) => () => {
    if (!pinned()) togglePanel(false);
    if (t.st.question) return ask(t);
    if (!showInChat(t.id)) openTask(t);
  };
  const openRows = open.filter(hit).map((t) => row(t, t.st, 'open', jump(t)));
  const pastRows = past.filter(hit).map((t) => row(t, taskState(t), 'past', () => openTask(t)));
  $('tasks').replaceChildren(...openRows,
    ...(openRows.length && pastRows.length ? [h('li', { class: 'group' }, T.groupEnded)] : []),
    ...pastRows,
    ...(openRows.length || pastRows.length ? [] : [h('li', { class: 'none' }, find ? T.noMatch : T.noTasks)]));
}

const pageTitle = document.title;
const pinned = () => $('app').classList.contains('pinned');
function togglePanel(on) {
  $('tasks-panel').hidden = !on;
  $('tasks-btn').setAttribute('aria-expanded', String(on));
  if (!on) { $('tasks-find').value = ''; return; }
  if (current) renderTasks();
}
function setPinned(on) {
  $('app').classList.toggle('pinned', on);
  const b = $('tasks-pin');
  b.setAttribute('aria-pressed', String(on));
  b.title = on ? T.unpin : T.pin;
  b.setAttribute('aria-label', b.title);
  localStorage.setItem('ccsa-pinned', on ? '1' : '');
}
$('tasks-btn').addEventListener('click', () => {
  const on = $('tasks-panel').hidden;
  if (!on) setPinned(false);
  togglePanel(on);
  if (on && matchMedia('(hover: hover)').matches) $('tasks-find').focus();
});
$('tasks-pin').addEventListener('click', () => setPinned(!pinned()));
$('tasks-find').addEventListener('input', () => renderTasks());
document.addEventListener('pointerdown', (e) => {
  if (!$('tasks-panel').hidden && !pinned() && !e.target.closest('#tasks-panel, #tasks-btn, dialog')) togglePanel(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('tasks-panel').hidden && !pinned() && !$('task-dialog').open) { togglePanel(false); $('tasks-btn').focus(); }
});
setPinned(!!localStorage.getItem('ccsa-pinned') && window.innerWidth > 1000);
if (pinned()) togglePanel(true);

// ---------- actions ----------
let startingUntil = 0;
async function startRouter() {
  startingUntil = Date.now() + 10000;
  if (current) renderState(current);
  try { await post('/api/router/start'); } catch { startingUntil = 0; }
  setTimeout(refreshState, 1500);
  setTimeout(refreshState, 10500);
}
$('start-router').addEventListener('click', startRouter);
async function pauseHub() {
  const reason = prompt(T.pauseReason, '');
  if (reason === null) return;
  try { await post('/api/pause', { reason }); } catch {}
  refreshState();
}
async function resumeHub() {
  try { await post('/api/resume'); } catch {}
  refreshState();
}
// The result first, then what was asked for; what happened stays folded.
async function openTask(t) {
  const d = $('task-dialog');
  const box = $('task-dialog-body');
  $('task-dialog-title').textContent = t.title;
  box.textContent = '…';
  if (!d.open) d.showModal();
  let text;
  try { text = (await api(`/api/task?file=${encodeURIComponent(t.file)}`)).text; } catch (e) { box.textContent = e.message; return; }
  const part = {};
  for (const p of text.split(/^## /m).slice(1)) part[p.split('\n', 1)[0].trim()] = p.slice(p.indexOf('\n') + 1).trim();
  const prose = (md) => { const el = h('div', { class: 'prose' }); el.innerHTML = markdown(md); return el; };
  const st = taskState(t);
  const log = (part.Log || '').split('\n').filter((l) => l.startsWith('- '));
  box.replaceChildren(...[
    h('p', { class: `task-now${st.warn ? ' warn' : ''}` }, [taskStatusText(t), isPast(t) ? ago(t.updated) : '', t.project].filter(Boolean).join(' · ')),
    part.Outcome ? h('section', {}, h('h3', {}, T.result), prose(part.Outcome)) : st.question || st.warn ? h('section', {}, prose(st.question || st.sub)) : null,
    part.Request ? h('section', {}, h('h3', {}, T.request), prose(part.Request.replace(/^> ?/gm, '').replace(/^\(\d{4}-\d\d-\d\d\)$/m, '').trim())) : null,
    log.length ? h('details', {}, h('summary', {}, T.process(log.length)), prose(log.join('\n'))) : null,
    messages.querySelector(`.task-line[data-task="${CSS.escape(t.id)}"]`) ? h('div', { class: 'actions' }, h('button', { class: 'btn', onclick: () => { d.close(); if (!pinned()) togglePanel(false); showInChat(t.id); } }, T.inChat)) : null,
  ].filter(Boolean));
}
document.querySelectorAll('dialog [data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));

// composer
const input = $('input');
// Grow with the text; the send arrow stays faint until there is something to send.
function grow() {
  input.style.height = 'auto'; input.style.height = `${input.scrollHeight}px`;
  $('composer').classList.toggle('has-text', input.value.trim() !== '');
  updateHint();
}
// While the Router is down its placeholder says so; a draft hides the
// placeholder, so then the line below says it.
function updateHint() {
  const down = $('app').classList.contains('router-down');
  const blocked = !down && $('send').disabled;
  $('hint').textContent = down ? (input.value ? T.downDraft : '') : blocked ? (input.value ? T.askFirst : '') : T.hint;
}
input.addEventListener('input', grow);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
    e.preventDefault();
    $('composer').requestSubmit();
  }
});
$('composer').addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value;
  if (!text.trim() || $('send').disabled) return;
  if (typedAnswer(openPrompt())) {
    input.value = ''; grow();
    if (!await reply({ text })) { input.value = text; grow(); }
    return;
  }
  input.value = ''; grow();
  const asked = askedTask();
  if (!await (asked ? answerTask(asked, text) : deliver(text))) { input.value = text; grow(); }
});

// Send a message to the Router; show it at once, faint until it has arrived.
async function deliver(text) {
  const el = h('div', { class: 'msg user pending', 'data-text': text.trim() }, bubble(text));
  messages.querySelector('.empty')?.remove();
  messages.append(el);
  pendingEls.push(el);
  toBottom();
  try {
    await post('/api/send', { text });
    return true;
  } catch (err) {
    el.remove(); pendingEls = pendingEls.filter((p) => p !== el);
    const why = err.data && err.data.error;
    notice(why === 'router-down' ? T.sendFailed : why === 'asking' ? T.askFirst : T.sendError(err.message));
    refreshState();
    return false;
  }
}

// ---------- live updates ----------
async function refreshState() {
  try { renderState(await api('/api/state')); } catch {}
}
let source = null;
let lostEl = null;
function connect() {
  source?.close();
  source = new EventSource(`/api/events?t=${encodeURIComponent(token)}`);
  source.addEventListener('chat', (e) => addItems(JSON.parse(e.data).items));
  source.addEventListener('state', (e) => renderState(JSON.parse(e.data)));
  source.addEventListener('open', () => { lostEl?.remove(); lostEl = null; resync(); });
  source.addEventListener('error', () => {
    if (lostEl) return;
    const stick = nearBottom();
    lostEl = h('div', { class: 'line' }, dot('wait pulse'), h('span', {}, T.lost));
    messages.append(lostEl);
    if (stick) toBottom();
  });
}
async function resync() {
  try {
    const c = await api('/api/chat');
    if (c.seq < lastSeq) { messages.replaceChildren(); lastSeq = 0; group = null; turn = null; }
    addItems(c.items, { initial: lastSeq === 0 });
  } catch {}
}

async function start() {
  try {
    const s = await api('/api/state');
    $('login').hidden = true;
    $('app').hidden = false;
    renderState(s);
    const c = await api('/api/chat');
    addItems(c.items, { initial: true });
    connect();
    grow();
    input.focus();
  } catch (e) {
    if (e.message !== 'unauthorized') showLogin(false);
  }
}
if (token) start(); else showLogin(false);
setInterval(() => { if (current) renderState(current); }, 60000);
