## 2024-03-15 - [CRITICAL] Fix path traversal and RCE in shell.openExternal
**Vulnerability:** Electron's `shell.openExternal` was called directly with unsanitized URLs. If a malicious user or plugin provides a `file://` or `javascript:` URL, it can lead to path traversal, local file execution, or Cross-Site Scripting (XSS).
**Learning:** Even though `shell.openExternal` is designed for opening web links, it happily processes potentially dangerous protocols. Electron main process inputs cannot be trusted blindly, and the default behavior is unsafe.
**Prevention:** Always validate external URLs before passing them to `shell.openExternal`. Create a strict whitelist of safe protocols (e.g., `http:`, `https:`, `mailto:`) using the `URL` constructor to parse the string safely.
