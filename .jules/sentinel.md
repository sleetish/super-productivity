
## 2024-04-24 - [HIGH] Fix XSS vulnerability in plugin HTML sanitization
**Vulnerability:** XSS vulnerability in plugin HTML sanitization due to a naive custom regex-based `sanitizeHtml` function.
**Learning:** `PluginSecurityService` implemented a regex for HTML sanitization (stripping `<script>`, `<iframe>` and `javascript:`) but this can be easily bypassed by injecting attributes with javascript executing functions, like `onerror` on an image (e.g. `<img src=x onerror=alert(1)>`) or within links (`<a href="jAvascript:alert(1)">`). This was used with Angular's `bypassSecurityTrustHtml()`, disabling native Angular XSS protection.
**Prevention:** Always use the framework's built in tools for sanitization, such as Angular's `DomSanitizer.sanitize(SecurityContext.HTML, html)`. Avoid manually using regex to attempt to parse or clean HTML as the permutations are almost endless.
