# Web UI design

The Web UI follows the details of Claude Code's desktop app, without copying its pages. `public/style.css` holds the values as CSS variables; change them there and here together.

## Why it reads as calm

- **One conversation in the middle.** Sidebar on the left, the Router's conversation in the centre, the work group in a side panel on the right that the header button hides or shows. Two transcripts never compete side by side at equal weight.
- **Three type sizes.** 15px for conversation text, 14px for interface and the work group, 13px for meta. System sans (San Francisco and PingFang on a Mac), regular weight; 500–600 only for small emphasis.
- **Readable greys.** Secondary text is `#6b6a66`, not a pale grey at 12px. The palest grey is kept for timestamps and placeholders.
- **Tight inside, airy between.** Line height 1.45 inside a message (Claude Code measures about 1.4), 14px between paragraphs, 36px between turns. Tool activity lines sit closer to the turn they belong to.
- **No chrome around the transcript.** No avatars, no cards. A prompt is a soft grey bubble on the right; a reply is plain text. A Router brief is a prompt to a Worker, so it is a bubble; a Worker's report is plain text.
- **Selection is a rounded grey block.** Sidebar rows, filters, toolbar toggles share one shape: 8px radius, translucent grey when selected, fainter on hover.
- **Hairlines, not boxes.** One 1px line under each 44px header and between panes. Cards have a thin border and no shadow.
- **A plain composer.** 44px tall, 12px radius, thin border. The send arrow is grey until there is text. Keyboard hints sit in a 13px line under it.
- **Nothing that is not content.** No timestamp under each prompt (it shows on hover). In the conversation a status dot appears only while the Router is working or on an error; filter chips show a dot only for running or waiting tasks. "Router is not running" is one slim row above the composer, not a card.
- **Actions on hover.** "Not right" under a message shows only when the pointer is over it.

## Values

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#ffffff` | panes |
| `--side` | `#f9f9f8` | sidebar, code blocks, quoted message |
| `--bubble` | `#f1f1ef` | prompt bubbles |
| `--hover` / `--selected` | `rgba(0,0,0,.04)` / `rgba(0,0,0,.06)` | rows, filters, toggles |
| `--fg` / `--fg-2` / `--muted` / `--faint` | `#1f1f1e` / `#3e3e3b` / `#6b6a66` / `#8e8d88` | text |
| `--line` / `--border` / `--border-strong` | `#ececea` / `#e2e2df` / `#cdcdc9` | dividers, borders, focused composer |
| `--ink` | `#1f1f1e` | primary button, live send button |
| `--red` | `#c4352b` | errors and a stopped Router only |

- Widths: sidebar 256px; work-group panel `clamp(320px, 24vw, 380px)`; conversation column 960px with 48px side padding (about 860px of text, as in Claude Code).
- Sidebar top: Tasks and Workers are a short nav list with icons, 34px rows, grey block when selected — not a segmented control.
- Expandable lines (tool steps, Worker progress) end in a small chevron that turns down when open.
- Blockquotes: 3px grey bar, grey text.
- Radius: rows, buttons, toggles, quoted message 8px; inline code 4px; code blocks, prompt bubbles, composer, cards 10–12px; dialog 14px.
- Icons: line icons, 1.5px stroke, 18px.
- Status dots, always beside text: solid dark = alive or running (pulses while working), hollow dark ring = waiting for the user, hollow grey ring = done, grey = idle, red = stopped or failed.
- Motion: colour changes 120–150ms; the dialog fades in from scale .98 in 200ms; `prefers-reduced-motion` turns pulsing and scaling off.
