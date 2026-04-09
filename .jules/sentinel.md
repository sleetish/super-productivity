## 2024-05-24 - DOM-based XSS in Electron static overlays
**Vulnerability:** Static HTML files used as overlays in Electron (e.g., `src/static/break-reminder-overlay.html`) exist outside Angular's context and built-in DOM sanitization. User input from the URL hash was rendered using `innerHTML`. This allowed DOM-based Cross-Site Scripting (XSS) if the `msg` parameter contained malicious HTML/JavaScript.
**Learning:** Static HTML files used within Electron require manual input sanitization or safe DOM manipulation. They lack the automatic protections provided by frameworks like Angular.
**Prevention:** Always use safe properties like `textContent` or `innerText` instead of `innerHTML` when rendering user input in static HTML files.
