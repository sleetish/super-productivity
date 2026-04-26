## 2024-05-24 - SSRF / RCE vulnerability via arbitrary URLs
**Vulnerability:** Unvalidated URLs are passed to `shell.openExternal` which can execute arbitrary protocol handlers on the user's OS.
**Learning:** Ensure all external URLs are validated against a strict whitelist of protocols.
**Prevention:** Use a dedicated `openExternalUrl` function that checks the protocol before delegating to `shell.openExternal`.
