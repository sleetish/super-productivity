## 2026-03-06 - [XSS Fix in Break Reminder Overlay]
**Vulnerability:** DOM-based XSS in `src/static/break-reminder-overlay.html`.
**Learning:** Static HTML pages outside of Angular's normal sanitization process can be vulnerable to DOM-based XSS when user input (like URL hashes) is directly rendered into `innerHTML`.
**Prevention:** Always use `textContent` instead of `innerHTML` when rendering potentially untrusted text in static HTML pages outside of standard sanitization pipelines.
