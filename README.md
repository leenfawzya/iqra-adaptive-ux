# Iqra اقرأ — Context-Aware & Adaptive UX Demo

Plain HTML, CSS and JavaScript (no frameworks, no builders). Built with Claude as an AI coding assistant.

## Pages
| File | Screen |
|---|---|
| signup.html | Sign up form (name, email, password, date of birth, terms) |
| preferences.html | Role + up to 3 genres |
| home.html | Home: Book Club poster + recommendations |
| bookclub.html | Mobile Book Club page (search, next discussion, my club) |
| discussion.html | Club discussion composer |
| index.html | Tab shell that opens each page |

## Adaptive logic (in the `<script>` of each page)
- Error sensing: invalid input, no-result searches, limit violations, dead clicks, rapid repeated taps
- Hesitation: 6 s dwell timer (`CFG.dwellMs`) highlights the next step
- Simplification: after 3 errors (`CFG.simplifyAt`) the UI hides non-essential options
- Auto high contrast: after 5 signals (`CFG.contrastAt`) plus a manual toggle
- Real-time friction log on screen

## Run locally
Open index.html in a browser, or use the VS Code "Live Server" extension.
