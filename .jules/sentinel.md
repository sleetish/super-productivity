## 2024-05-31 - [Detached DOM Element innerHTML XSS]
**Vulnerability:** Assigning user-controlled HTML strings to `innerHTML` of detached DOM elements (e.g., `const div = document.createElement('div'); div.innerHTML = str;`) can execute malicious payloads like `<img src=x onerror=alert(1)>` immediately upon assignment, even before the element is added to the document.
**Learning:** Extracting text by creating a temporary DOM element and using `innerHTML` is inherently unsafe if the input is untrusted because the browser parses and executes resources (like images with onerror handlers) as soon as `innerHTML` is set.
**Prevention:** Use `new DOMParser().parseFromString(str, 'text/html').body.textContent` to safely extract text from HTML strings without executing payloads.
