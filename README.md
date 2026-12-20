# Student Portal — HTML + CSS only (no JavaScript)
## Run locally
Double-click `index.html`, or run `python -m http.server 8000` here and open http://localhost:8000
**Demo login:** Student ID `240303220`, password `demo123`.
## How it works without JavaScript
- Login: HTML `pattern` validation. Wrong values show a red message + browser tooltip and block the form; correct values show a green message and Login opens the dashboard.
- Logout: goes to the login page with a "logged out" message. (Pages are not truly protected without a backend/JS.)
- Dropdowns = `<details>`; popups (profile, announcements, assignment details) = CSS `:target`; assignment filters = radio buttons + CSS; show/hide password = checkbox + CSS.
- Downloads in `materials/` are placeholder files.
## Microsoft Clarity
Clarity is a JavaScript tracker, so it cannot run in a JS-free site. Each page `<head>` has a commented spot where the Clarity snippet goes if your instructor allows that one script.

## Accessibility included
Skip link, `<nav>` + `aria-current`, labelled search, table `scope`, text alternatives for the chart/progress bars/ring, visible keyboard focus, darker helper text, dialog roles on popups, and a mobile layout (under 800px).
Not possible without JavaScript: Esc-to-close and focus trapping in popups.
