## 2024-04-17 - [DOM-based XSS in Static Overlay HTML]
**Vulnerability:** DOM-based XSS was present in `src/static/break-reminder-overlay.html` because the script directly assigned URL hash parameters to `element.innerHTML` (`document.getElementById('msg').innerHTML = decodeURI(msg);`).
**Learning:** Static HTML files used as overlays (e.g. in Electron) execute outside of Angular's DomSanitizer context. As a result, standard Angular sanitization protections are completely bypassed. User inputs or URL parameters in these files are extremely dangerous if injected via `innerHTML`.
**Prevention:** Always use `innerText` or `textContent` instead of `innerHTML` when rendering user-provided content in static HTML scripts that lack a dedicated sanitization library.
