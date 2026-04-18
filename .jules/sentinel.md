## 2026-04-18 - Disconnected DOM Nodes Can Execute Scripts via innerHTML
**Vulnerability:** A DOM-based XSS was present where untrusted input was assigned to the `innerHTML` property of a disconnected `<div>` element in an attempt to strip HTML tags safely.
**Learning:** Assigning a string with malicious tags (like `<img src=x onerror=...>`) to the `innerHTML` of a disconnected element can still trigger immediate execution of event handlers in many browsers, bypassing the intended safety of not appending the node to the DOM.
**Prevention:** Avoid using `innerHTML` entirely when stripping tags from untrusted input, even on disconnected nodes. Use robust regex replacements or a sanitizer library (like `DOMPurify`) for parsing HTML strings securely.
