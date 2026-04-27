## 2025-04-27 - [DOM-based XSS in Temporary Elements and Overlays]
**Vulnerability:** DOM-based XSS found in `src/static/break-reminder-overlay.html` rendering URL hashes using `innerHTML`, and in `src/app/core/error-handler/global-error-handler.util.ts` using `div.innerHTML` on a temporary element for HTML stripping.
**Learning:** Using `innerHTML` even on disconnected, temporary DOM elements (like `document.createElement('div')`) can execute malicious scripts like `onerror` event handlers on embedded tags (e.g. `<img src="x" onerror="alert(1)">`).
**Prevention:** Avoid `innerHTML` entirely when handling untrusted strings. Use `innerText` or `textContent` for rendering text. For HTML stripping, use `new DOMParser().parseFromString(str, 'text/html').body.textContent`.
