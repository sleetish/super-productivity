## 2026-03-27 - Arbitrary OS Command Execution via shell.openExternal
**Vulnerability:** Directly passing user-provided or unvalidated URLs to Electron's `shell.openExternal` allows arbitrary OS command execution via custom protocols (like `smb://`, `ms-msdt://`).
**Learning:** Denylists are completely ineffective for protocol handlers because attackers can use any arbitrary OS-specific protocol. We must use a strict allowlist.
**Prevention:** Parse the URL using the built-in `URL` class to avoid bypasses, then strictly validate the `protocol` property against an explicit allowlist (e.g., `['http:', 'https:', 'mailto:']`) before passing it to `shell.openExternal`.
