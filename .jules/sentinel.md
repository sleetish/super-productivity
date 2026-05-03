## 2024-07-26 - DOM-based XSS in Static HTML Overlays
**Vulnerability:** A DOM-based Cross-Site Scripting (XSS) vulnerability was found in `src/static/break-reminder-overlay.html`, where un-sanitized input from the URL hash (`window.location.hash`) was directly assigned to `innerHTML`.
**Learning:** Static HTML files used as overlays exist outside Angular's context and its built-in DOM sanitization, making them highly susceptible to XSS if they handle user input or URL parameters manually.
**Prevention:** Always use `textContent` or `innerText` instead of `innerHTML` when rendering data extracted from the URL or any user input in plain HTML files, to ensure the input is treated as text rather than executable code.
