## 2024-05-11 - [XSS Fix] Using DOMParser over detached DOM node innerHTML for string sanitization
**Vulnerability:** A cross-site scripting (XSS) vulnerability existed in `_cleanHtml` function in `src/app/core/error-handler/global-error-handler.util.ts`. It used a disconnected DOM node (`document.createElement("div")`) and its `innerHTML` property to strip HTML tags.
**Learning:** Assigning an untrusted string to `innerHTML`, even on a detached DOM node, can execute event handlers if elements like `<img src=x onerror="alert(1)">` are provided.
**Prevention:** Use `new DOMParser().parseFromString(str, "text/html").body.textContent` which parses HTML string securely without executing any scripts or loading external resources.

## 2024-05-11 - [DOM XSS] Securing URL hash parameters
**Vulnerability:** A DOM-based XSS existed in `src/static/break-reminder-overlay.html`. The script extracted a `msg` parameter from `window.location.hash` and assigned it directly to `document.getElementById("msg").innerHTML`.
**Learning:** Reading untrusted data directly from `location.hash` and inserting it directly into the DOM via sinks like `innerHTML` creates an immediate XSS vulnerability when users are tricked into clicking a malicious link.
**Prevention:** Ensure user input and parameters from the URL are escaped or inserted safely. In this case, `innerText` or `textContent` should be used to assign text safely without parsing HTML tags.
