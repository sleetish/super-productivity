## 2024-05-24 - DOM-based XSS in Static Overlay
**Vulnerability:** `innerHTML` used in `src/static/break-reminder-overlay.html` to display a message extracted from the URL hash.
**Learning:** Static HTML files used outside of Angular's context are vulnerable to DOM-based XSS if user input is not safely rendered, as they bypass Angular's built-in DomSanitizer and security context.
**Prevention:** Always use `.textContent` or `.innerText` instead of `.innerHTML` when displaying unstrusted or external data, especially outside of a framework's sanitization context.
