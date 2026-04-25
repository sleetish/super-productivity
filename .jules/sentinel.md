## 2024-04-25 - DOM-based XSS via Temporary innerHTML Parsing
**Vulnerability:** In `global-error-handler.util.ts`, a `_cleanHtml` utility created a temporary unattached `div` and assigned untrusted strings to `div.innerHTML` to extract `div.textContent`. Although the element was never appended to the document, the browser parses the HTML immediately upon assignment, which executes `<img src="x" onerror="alert(1)">` payloads.
**Learning:** Using temporary elements with `innerHTML` to clean or extract text from strings is an inherent XSS risk because image and object payloads execute even on disconnected DOM nodes.
**Prevention:** Use `new DOMParser().parseFromString(str, 'text/html').body.textContent` instead, as `DOMParser` parses the content but does not trigger execution of event handlers or resource loads.

## 2024-04-25 - DOM-based XSS in Electron Overlays
**Vulnerability:** Unsanitized URL hash fragment (`window.location.hash`) was directly assigned to an element using `.innerHTML` in `src/static/break-reminder-overlay.html`.
**Learning:** Static files meant as overlays or indicators (e.g. for Electron) exist outside of modern framework contexts (like Angular) and built-in protections, making them prime targets for classic DOM-based XSS if vanilla JS is used improperly.
**Prevention:** Always use `.textContent` or `.innerText` when inserting user-controllable data into vanilla DOM APIs, particularly in plain HTML files.
