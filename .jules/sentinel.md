## 2024-05-24 - DOM-based XSS in break-reminder-overlay.html
**Vulnerability:** Static HTML file `src/static/break-reminder-overlay.html` reads from `window.location.hash` and writes directly to `innerHTML` without any sanitization.
**Learning:** Static HTML files used as overlays in Electron exist outside Angular's context and built-in DOM sanitization. User input from URL hashes or query params injected directly into `innerHTML` leads to DOM-based XSS.
**Prevention:** To prevent DOM-based XSS, user input must be safely rendered using `innerText` or `textContent` instead of `innerHTML` when there's no framework handling sanitization.
