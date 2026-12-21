# Web UI design

The values the Web UI actually uses. `public/style.css` holds them as CSS variables; change them there and here together.

## Direction

Quiet and precise, light only. Black, white and greys, with one accent: ink black, used only where the user is needed (primary buttons, the selected filter, a paused hub, a task waiting on the user). Hierarchy comes from type, weight and space. Surfaces lift with soft shadows; borders are hairlines or absent.

- The conversation pane is white; the side panes sit on a pale grey page, so the Router's conversation reads as the main surface.
- A Worker's report is a raised white card; a brief to a Worker lies flat with only a hairline frame, so direction of travel is visible without colour.
- The composer is the one element that floats in the conversation.

## Type

Self-hosted in `public/fonts/` (`public/fonts.css`), no CDN.

| Use | Font | Size / weight |
| --- | --- | --- |
| Pane titles, dialog and card titles, headings in replies | Noto Serif SC | 15–16px / 700; login and empty state 22px |
| Everything else | Noto Sans SC (variable, 400–700) | UI 14px; conversation 16px, line height 1.75; user bubble and composer 15px |
| Secondary text, labels | Noto Sans SC | 12–13px |
| Code, terminal | system monospace | 12–12.5px |

Numbers use tabular figures.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--surface` | `#ffffff` | conversation, cards, headers |
| `--page` | `#f6f6f7` | sidebar and work-group panes, code blocks |
| `--sunken` | `#f2f2f2` | user bubble, inline code |
| `--current` | `#ececec` | selected row, tags |
| `--fg` / `--muted` / `--faint` | `#0a0a0a` / `#666` / `#888` | text |
| `--line` / `--line-soft` / `--frame` | `#ebebeb` / `#f2f2f2` / `#e3e3e3` | dividers, table rows, flat cards |
| `--accent` | `#111111` (hover `#333`) | the one accent |
| `--red` | `#c62828` | errors and a stopped Router only |

Status dots carry meaning by shape as well as tone, and always sit next to text: solid black = alive or running (pulses while working), hollow black ring = waiting for the user, hollow grey ring = done, solid grey = idle, red = stopped or failed.

## Shape and depth

- Radius: cards, dialog, composer, rows 6px; buttons and inputs 4px; tags 3px. No pills.
- Card shadow: `0 0 0 1px rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.05), 0 3px 8px rgba(0,0,0,.06)`.
- Dialog shadow: `0 0 0 1px rgba(0,0,0,.05), 0 8px 28px rgba(0,0,0,.18)`; backdrop `rgba(0,0,0,.10)` with `blur(4px)`.
- Headers: solid white with a 1px bottom line.

## Spacing

Pane padding 20px (12px on phones); feed gap 16px; conversation column 760px wide with 20px between messages; card padding 12–16px.

## Components

- Buttons: primary black with white bold text; secondary white with a `#dcdcdc` border. `padding: 7px 14px`. Hover changes colour only; press scales to .97.
- Login field: 1px `#c9c9c9` border, label in a notch on the top border, 2px black border on focus.
- Icons: 2px line icons at 16px, from the inline sprite in `index.html`.

## Motion

No entrance animation. Colour and shadow changes 150–180ms `cubic-bezier(0.23, 1, 0.32, 1)`. The dialog opens with a slight overshoot (`cubic-bezier(0.34, 1.25, 0.64, 1)`, 360ms, from scale .96). `prefers-reduced-motion` removes scaling and pulsing.
