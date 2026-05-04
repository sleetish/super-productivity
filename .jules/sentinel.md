## 2024-05-04 - DOM-based XSS in Static HTML Overlays
**Vulnerability:** A static HTML file (`src/static/break-reminder-overlay.html`) used for Electron overlays was directly assigning `window.location.hash` values to an element using `innerHTML`, allowing DOM-based XSS.
**Learning:** Static HTML files existing outside of Angular's context bypass the framework's built-in DOM sanitization mechanisms. Relying on simple string replacement without proper sanitization opens a critical RCE vector when these files are loaded in Electron.
**Prevention:** For static HTML files outside of modern frameworks, always use `innerText` or `textContent` instead of `innerHTML` when rendering user-supplied data, such as URL fragments.
