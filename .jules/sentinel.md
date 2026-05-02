## 2024-05-02 - Disconnected Node XSS Vulnerability
**Vulnerability:** A Cross-Site Scripting (XSS) vector existed in `_cleanHtml` where arbitrary error strings were assigned to `document.createElement('div').innerHTML` to strip HTML tags.
**Learning:** Even though the newly created `div` was never attached to the DOM, certain event handlers (like `<img src="x" onerror="...">`) execute synchronously during the `innerHTML` assignment itself, making it an RCE/XSS vector when handling untrusted strings.
**Prevention:** Always use `new DOMParser().parseFromString(str, 'text/html').body.textContent` instead of temporary `innerHTML` assignments when extracting text content from potentially unsafe strings.
