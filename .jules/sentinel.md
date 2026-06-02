## 2026-02-06 - [Fix DOM-based XSS in overlay and error handler]
**Vulnerability:** DOM-based XSS in `src/static/break-reminder-overlay.html` from `window.location.hash` to `innerHTML`, and unsafe `innerHTML` usage for HTML sanitization in `src/app/core/error-handler/global-error-handler.util.ts`.
**Learning:** Legacy static HTML files outside Angular contexts are susceptible to DOM XSS via unvalidated inputs like `location.hash` and using disconnected `div`s with `innerHTML` for stripping tags can still trigger `onerror` handlers.
**Prevention:** Always use `textContent` instead of `innerHTML` when displaying unvalidated user input, and use `new DOMParser().parseFromString(str, 'text/html').body.textContent` for safely stripping HTML tags from strings.
