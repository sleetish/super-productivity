## 2024-05-24 - DOM-based XSS in break-reminder-overlay.html
**Vulnerability:** DOM-based XSS vulnerability due to unsafe usage of `innerHTML` with unsanitized URL hash data (`msg` parameter).
**Learning:** Static HTML files outside Angular's context bypass built-in DOM sanitization. Any user input, even from URL hashes, must be safely rendered using `textContent` or `innerText` to prevent malicious scripts from executing.
**Prevention:** Always use `textContent` or `innerText` for rendering dynamic text in vanilla JavaScript/HTML pages unless explicit sanitization is performed.
