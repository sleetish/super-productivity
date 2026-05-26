## 2025-02-21 - [Fix DOM-based XSS in Global Error Handler]
**Vulnerability:** In `src/app/core/error-handler/global-error-handler.util.ts`, the `_cleanHtml` function used `div.innerHTML = str` on a detached DOM element to strip HTML tags from error messages. This allowed arbitrary HTML, such as `<img src="x" onerror="alert(1)">`, to execute malicious code simply by being assigned.
**Learning:** Even on detached DOM elements, assigning untrusted input to `innerHTML` executes side effects (e.g. image loads and their event handlers).
**Prevention:** To safely parse and extract text from HTML without executing side effects, use `new DOMParser().parseFromString(str, 'text/html').body.textContent`.
