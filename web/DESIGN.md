# Web UI design

The Web UI follows the details of Claude Code's desktop app, without copying its pages. `public/style.css` holds the values as CSS variables; change them there and here together.

## What makes it feel right

- **System type, regular weight.** One sans stack (San Francisco and PingFang on a Mac). Titles are 15px regular, not bold and not serif; weight 500–600 only for small emphasis.
- **No chrome around the transcript.** No avatars, no cards. A prompt is a soft grey bubble on the right; a reply is plain text. In the work group, a Router brief is a prompt to a Worker, so it is a bubble; a Worker's report is plain text.
- **Selection is a rounded grey block.** Sidebar rows, filters and toolbar toggles share one shape: 8px radius, a translucent grey fill when selected, a fainter one on hover. No accent stripes, no filled black chips.
- **Hairlines, not boxes.** One 1px line under each header and between panes. Cards (permission prompts, dialogs) have a thin border and almost no shadow.
- **The composer is the one soft object.** 18px radius, thin border, faint shadow. The send arrow is grey until there is text, then turns into a dark square.
- **Status as quiet text.** The Router's state sits next to its title; keyboard hints sit in a small grey line under the composer.
- **Actions appear on hover.** "Not right" under a message shows only when the pointer is over it (always on touch screens).

## Values

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#ffffff` | panes |
| `--side` | `#f9f9f8` | sidebar, code blocks, quoted message |
| `--bubble` | `#f2f2f0` | prompt bubbles |
| `--hover` / `--selected` | `rgba(0,0,0,.045)` / `rgba(0,0,0,.065)` | rows, filters, toggles |
| `--fg` / `--fg-2` / `--muted` / `--faint` | `#1a1a19` / `#3d3d3a` / `#6f6e69` / `#9c9b96` | text |
| `--line` / `--border` / `--border-strong` | `#ebebe8` / `#e3e3df` / `#cfcfca` | dividers, borders, focused composer |
| `--ink` | `#1a1a19` | primary button, live send button |
| `--red` | `#c4352b` | errors and a stopped Router only |

- Type: chrome 13–14px; conversation 15px with line height 1.75; work group 14.5px; meta 12–13px.
- Radius: rows, buttons, toggles 8px; inline code 5px; code blocks 10px; cards 14px; prompt bubbles 16px; dialog 16px; composer 18px.
- Icons: line icons, 1.6px stroke, 16–18px.
- Status dots, always beside text: solid dark = alive or running (pulses while working), hollow dark ring = waiting for the user, hollow grey ring = done, grey = idle, red = stopped or failed.
- Motion: colour changes 120–150ms; the dialog fades in from scale .98 in 200ms; `prefers-reduced-motion` turns pulsing and scaling off.
