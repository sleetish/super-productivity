## 2024-05-31 - DOM-based XSS in Static HTML
**Vulnerability:** A static HTML file (`src/static/break-reminder-overlay.html`) extracted a URL hash parameter and assigned it directly to `innerHTML` without sanitization.
**Learning:** Static HTML overlays intended for Electron or external usage exist outside the Angular application context and lack its automatic DOM sanitization mechanisms, creating a blind spot.
**Prevention:** Always use safe DOM sinks like `textContent` or `innerText` instead of `innerHTML` when displaying untrusted data, particularly in standalone static pages that do not benefit from framework-level protections.
