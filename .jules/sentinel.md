## 2024-04-07 - Mitigate arbitrary OS protocol handler exploitation

**Vulnerability:** The application was using `shell.openExternal` to open URLs in the Electron main process directly. Since an OS can register arbitrary custom protocol handlers, an attacker could potentially execute local programs or scripts by crafting malicious URLs (e.g. `calculator://` or `smb://`). This could bypass security mechanisms and lead to remote code execution (RCE).
**Learning:** Denylisting protocols for `shell.openExternal` is inherently insecure because it's impossible to account for all default and custom protocol handlers across different operating systems.
**Prevention:** All external URLs must be opened via a strictly validated allowlist mechanism. We created `openExternalUrl` and `isAllowedUrl` to restrict opened URLs only to known, safe protocols (`http:`, `https:`, `mailto:`, etc.).
