## 2026-04-16 - [DOM-based XSS in Electron Static Assets]
**Vulnerability:** A static HTML overlay file used outside the Angular context directly mapped user input from `window.location.hash` to the DOM via `innerHTML`.
**Learning:** Static assets operating outside the primary UI framework's security context (like Angular's DomSanitizer) are prone to bypasses if they perform direct DOM manipulation with unvalidated input.
**Prevention:** Strictly enforce `textContent` or `innerText` instead of `innerHTML` when handling user-controllable input in raw HTML assets without a dedicated sanitization library.
