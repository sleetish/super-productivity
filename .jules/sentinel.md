## 2024-04-04 - Fix XSS Vulnerability in Plugin Dialog and Icon

**Vulnerability:** Plugin Dialog and Plugin Icon Components used `innerHTML` together with manual/insecure regex replacement of `<script>`, `<iframe>` and `javascript:`, bypassing Angular's built-in `DomSanitizer.sanitize(SecurityContext.HTML, ...)` mechanism. This allowed for Cross-Site Scripting (XSS) if malicious HTML/SVG was provided by a plugin.

**Learning:** Manually trying to sanitize HTML with regex is error-prone and easy to bypass (e.g. using `onload=`, `<svg onload...>`, `<a href="jAvascript:...">`). We must rely on Angular's battle-tested `DomSanitizer` configured with `SecurityContext.HTML` for all dynamically loaded user content that is subsequently passed into `bypassSecurityTrustHtml()`.

**Prevention:** Ensure that `PluginSecurityService.sanitizeHtml` internally uses `DomSanitizer.sanitize(SecurityContext.HTML, html)` rather than custom regex logic. Verify that all components using `bypassSecurityTrustHtml` first pipe the untrusted string through `PluginSecurityService.sanitizeHtml()`.
