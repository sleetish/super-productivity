## 2026-05-21 - [Prevent DOM-based XSS by avoiding innerHTML]
**Vulnerability:** Use of `innerHTML` for displaying user-controlled input and extracting text content (DOM-based XSS vulnerabilities).
**Learning:** Assigning to `innerHTML` even on temporary or disconnected nodes can trigger XSS if the string contains malicious HTML with event handlers (`<img src=x onerror=alert(1)>`). Static HTML files rendering user input from URL hashes are especially susceptible outside of typical framework protection like Angular's DOM sanitization.
**Prevention:** For safely extracting text from an HTML string, use `new DOMParser().parseFromString(str, 'text/html').body.textContent`. For rendering simple text content without HTML tags, always prefer `textContent` or `innerText` over `innerHTML`.
