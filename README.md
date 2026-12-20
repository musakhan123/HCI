# Student Portal (HTML/CSS/JS)
## Run locally
Double-click `index.html`, or in this folder run `python -m http.server 8000` and open http://localhost:8000
**Demo login:** Student ID `240303220`, password `demo123` (anything else shows an error). Login is simulated in the browser only.
## Microsoft Clarity
1. Create a project at clarity.microsoft.com and copy its Project ID.
2. Open `script.js` and paste it into `const CLARITY_ID = "";` (loads on every page).
3. Host the site (GitHub Pages/Netlify) or use localhost, browse the pages, then check heatmaps and recordings in Clarity (data can take a few minutes).
Buttons, links and forms have descriptive `id`s so heatmaps are easy to read.
## Files
index.html (login), dashboard, courses, course-detail, timetable, assignments, results, attendance .html + style.css + script.js
Note: sidebar and top bar are injected by script.js so they stay identical on every page.
