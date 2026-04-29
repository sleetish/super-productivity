## 2024-04-29 - [Fix DOM-based XSS in Static Electron Overlays]
**Vulnerability:** DOM-based XSS via URL hashes (`innerHTML` assignment) in `src/static/break-reminder-overlay.html`.
**Learning:** Static HTML files used as overlays in Electron exist outside Angular's built-in DOM sanitization context. Using `.innerHTML` to render user input from `window.location.hash` opens the application to arbitrary script execution within the Electron context.
**Prevention:** Always use `.innerText` or `.textContent` instead of `.innerHTML` when handling user inputs (e.g. from URL parameters/hashes) in raw HTML files or non-Angular contexts.
