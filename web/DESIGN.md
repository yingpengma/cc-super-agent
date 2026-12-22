# Web UI design

The Web UI follows the details of Claude Code's desktop app, without copying its pages. `public/style.css` holds the values as CSS variables; change them there and here together.

## Why it reads as calm

- **One conversation.** Sidebar on the left, the Router's conversation filling the rest. Clicking a task opens its file in a dialog.
- **Three type sizes.** 15px for conversation text, 14px for interface, 13px for meta. System sans (San Francisco and PingFang on a Mac), regular weight; 500–600 only for small emphasis.
- **Readable greys.** Secondary text is `#6b6a66`, not a pale grey at 12px. The palest grey is kept for timestamps and placeholders.
- **Tight inside, airy between.** Line height 1.45 inside a message (Claude Code measures about 1.4), 14px between paragraphs.
- **A turn is one block.** 16px between the parts of an answer, 28px under the prompt, 60px before the next prompt (44px on narrow screens). A background notice that wakes the Router starts a block of its own. Without this contrast the page reads as evenly spaced fragments.
- **No chrome around the transcript.** No avatars, no cards. A prompt is a soft grey bubble on the right; a reply is plain text.
- **Selection is a rounded grey block.** Sidebar rows, answers to a question and icon buttons share one shape: 8px radius, translucent grey when selected, fainter on hover.
- **Hairlines, not boxes.** One 1px line under each 44px header and between panes. Cards have a thin border and no shadow.
- **A plain composer.** 44px tall, 12px radius, thin border. The send arrow is grey until there is text. Keyboard hints sit in a 13px line under it.
- **Nothing that is not content.** No timestamp under each prompt (it shows on hover). In the conversation a status dot appears only while the Router is working or on an error.

## Values

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#ffffff` | panes |
| `--side` | `#f9f9f8` | sidebar, code blocks |
| `--bubble` | `#f1f1ef` | prompt bubbles |
| `--hover` / `--selected` | `rgba(0,0,0,.04)` / `rgba(0,0,0,.06)` | rows, toggles |
| `--fg` / `--fg-2` / `--muted` / `--faint` | `#1f1f1e` / `#3e3e3b` / `#6b6a66` / `#8e8d88` | text |
| `--line` / `--border` / `--border-strong` | `#ececea` / `#e2e2df` / `#cdcdc9` | dividers, borders, focused composer |
| `--ink` | `#1f1f1e` | primary button, live send button |
| `--red` | `#c4352b` | errors and a stopped Router only |

- Widths: sidebar 256px; conversation column 960px with 48px side padding (about 860px of text, as in Claude Code).
- Sidebar: one list, no tabs. First what waits for the user, with the question itself in full-strength text (up to three lines); then flagged, running, open and held tasks; then ended ones in grey. A label only where the ended ones begin.
- Tool steps fold into one line that says what was done ("edited 2 files, ran 3 commands, 1 failed"), never how many steps. Background notices fold in too. API errors are grey with a red dot, because the Router did not say them.
- The Router's questions: every prompt in its terminal is asked in a card above the composer, never by showing the terminal. `prompt.mjs` reads it off the screen. The question is the title, what it is about sits in a grey block, answers with explanations are rows, plain yes/no answers are buttons with one dark one. If a typed answer is possible, it goes in the composer. A prompt it cannot read is shown as text with the usual keys. A permission's scope is never shortened in translation. Answered questions stay in the conversation as question and answer.
- Router down: the composer says so in its placeholder and carries the start button; nothing else on the page repeats it. The pause button shows only while there is work to pause.
- Expandable lines (tool steps) end in a small chevron that turns down when open.
- Blockquotes: 3px grey bar, grey text.
- Radius: rows, buttons, toggles 8px; inline code 4px; code blocks, prompt bubbles, composer, cards 10–12px; dialog 14px.
- Icons: line icons, 1.5px stroke, 18px.
- Status dots, always beside text: solid dark = alive or running (pulses while working), hollow dark ring = waiting for the user, grey = idle or held, red = stopped or failed.
- Motion: colour changes 120–150ms; the dialog fades in from scale .98 in 200ms; `prefers-reduced-motion` turns pulsing and scaling off.
