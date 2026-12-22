// Reads a question off the Router's terminal screen, so the page can ask it in
// the chat. Claude Code keeps an open question only on screen: it reaches the
// transcript once it has been answered.
//
// parsePrompt(screen) returns null when nothing is being asked, else:
//   id        changes with the question, its details or its options; an answer
//             carries it, so it can never land on a different question
//   kind      'menu' (pick an option) or 'screen' (anything not understood:
//             the page shows the text and offers the usual keys)
//   title     the question itself
//   detail    what stands above it: the command, the plan, the answers so far
//   options   [{ label, about, checked (true | false | null), input }]
//             `input` marks the option that takes typed text
//   cursor    index of the highlighted option

import crypto from 'node:crypto';

const RULE = /^[─▔]{20,}/; // Claude Code draws one above its input box and above a question
const INPUT = /^(Type something|Tell Claude what|Other$)/i;
const HINT = /\b(esc to (cancel|exit|close|go back)|enter to (confirm|select|submit|save|continue)|to navigate|ctrl\+\w to)\b/i;

const indent = (s) => s.search(/\S/);
const digest = (x) => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);

// The input box is open when the last two rules enclose a "❯" line and no
// menu stands below them.
function inputBoxOpen(lines) {
  const rules = lines.map((l, i) => (RULE.test(l) ? i : -1)).filter((i) => i >= 0).slice(-2);
  if (rules.length < 2) return false;
  const inside = lines.slice(rules[0] + 1, rules[1]).find((l) => l.trim());
  return /^[❯!#>]/.test(inside || '') && !lines.slice(rules[1] + 1).some((l) => /^\s*❯\s/.test(l));
}

function readOption(line) {
  const m = line.match(/^(\s*)(❯)?(\s*)(?:(\d+)\.\s+)?(?:\[(.)\]\s+)?(\S.*)$/);
  if (!m) return null;
  const bare = line.replace('❯', ' ');
  return { col: indent(bare), here: !!m[2], num: m[4] ? Number(m[4]) : null, checked: m[5] === undefined ? null : m[5] !== ' ', label: m[6].trim() };
}

function readMenu(panel) {
  const at = panel.findLastIndex((l) => /^\s*❯\s+\S/.test(l));
  if (at < 0) return null;
  const cur = readOption(panel[at]);
  const numbered = panel.map(readOption).map((o, i) => (o && o.num !== null ? { ...o, i } : null)).filter(Boolean);
  let rows;
  // The numbered run 1, 2, 3… that ends the panel; a plan above may hold a numbered list too.
  const first = numbered.findLastIndex((o) => o.num === 1);
  if (first >= 0) {
    rows = [numbered[first]];
    for (const o of numbered.slice(first + 1)) if (o.num === rows.length + 1 && o.col === rows[0].col) rows.push(o);
  }
  if (rows && (cur.num !== null ? rows.some((o) => o.i === at) : at > rows.at(-1).i)) {
    // Rows without a number: "Next" under a checkbox list, "More models" under a long one.
    const boxes = rows.some((o) => o.checked !== null);
    for (let i = rows.at(-1).i + 1; i < panel.length && panel[i].trim(); i++) {
      const o = readOption(panel[i]);
      if (o.here || o.col === rows[0].col || (boxes && o.col === rows[0].col + 3)) rows.push({ ...o, i });
    }
  } else {
    // No numbers: the lines around the cursor that line up with it.
    rows = [{ ...cur, i: at }];
    for (const step of [-1, 1]) {
      for (let i = at + step; panel[i] && panel[i].trim(); i += step) {
        const o = readOption(panel[i]);
        if (o.col === cur.col) rows.push({ ...o, i });
      }
    }
    rows.sort((a, b) => a.i - b.i);
  }
  return rows.map((o, k) => {
    const about = [];
    for (let i = o.i + 1; i < (rows[k + 1] ? rows[k + 1].i : panel.length) && panel[i].trim(); i++) about.push(panel[i].trim());
    return { ...o, label: o.label.replace(/^▸\s*/, ''), about: about.join(' ') };
  });
}

// Text above the options, without the frame Claude Code draws around it.
function clean(lines) {
  const out = lines
    .map((l) => l.replace(/\s+$/, '').replace(/^(\s*)│ ?/, '$1'))
    .filter((l) => !/^\s*[─▔╌]{10,}/.test(l) && !/^\s*Ask\b.*\bSubmit$/.test(l) && !/^\s*Ask · /.test(l));
  while (out.length && !out[0].trim()) out.shift();
  while (out.length && !out.at(-1).trim()) out.pop();
  const pad = Math.min(...out.filter((l) => l.trim()).map(indent));
  return out.map((l) => l.slice(pad)).join('\n').replace(/\n{3,}/g, '\n\n');
}

export function parsePrompt(screen) {
  const lines = screen.replace(/\s+$/, '').split('\n').map((l) => l.replace(/\s+$/, '').replace(/\u00a0/g, ' '));
  if (!lines.some((l) => l.trim()) || inputBoxOpen(lines)) return null;
  while (!lines.at(-1).trim() || RULE.test(lines.at(-1))) { lines.pop(); if (!lines.length) return null; } // a rule may close the question too
  const panel = lines.slice(lines.findLastIndex((l) => RULE.test(l)) + 1);
  const rows = readMenu(panel);
  if (!rows) {
    const detail = clean(panel.slice(-40));
    return { id: digest([detail]), kind: 'screen', title: '', detail, options: [], cursor: -1 };
  }
  const above = clean(panel.slice(0, rows[0].i)).split('\n');
  // The question is the last line above the options, if it reads like one; a
  // lone line is the question whatever it looks like.
  let title = '';
  if (/[?？]$/.test(above.at(-1)) || above.filter((l) => l.trim()).length === 1) title = above.pop().trim();
  // Or the first line: "Trust this folder?"
  else if (/[?？]$/.test(above[0])) title = above.shift().trim();
  const detail = clean(above);
  const options = rows.map((o) => ({ label: o.label, about: HINT.test(o.about) ? '' : o.about, checked: o.checked, input: INPUT.test(o.label) }));
  const labels = options.map((o) => (o.input ? 'input' : o.label));
  return { id: digest([title, detail, labels]), kind: 'menu', title, detail, options, cursor: rows.findIndex((o) => o.here) };
}
