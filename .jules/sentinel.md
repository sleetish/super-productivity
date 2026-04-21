## 2024-05-24 - Detached DOM Nodes Vulnerable to XSS via innerHTML
**Vulnerability:** DOM-based XSS when stripping HTML tags using `div.innerHTML = str` on an unattached DOM element in `_cleanHtml` utility.
**Learning:** Even if a DOM element (`div = document.createElement('div')`) is not appended to the document body, assigning an untrusted string to its `innerHTML` property can still execute malicious inline event handlers (like `<img src=x onerror=... >`) or trigger unexpected HTTP requests (e.g., `<img src="...">`).
**Prevention:** Always use `new DOMParser().parseFromString(str, 'text/html').body.textContent` (or `innerText`) for safe text extraction from untrusted HTML strings, which avoids executing active content entirely.
