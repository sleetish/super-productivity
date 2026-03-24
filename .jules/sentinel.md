## 2024-05-23 - [CRITICAL] Fix arbitrary protocol execution via openExternal
**Vulnerability:** The Electron main process accepted arbitrary URLs from the renderer and passed them directly to `shell.openExternal`.
**Learning:** This is a critical risk as malicious protocols (e.g., `file://`, `smb://`, `javascript:`) can bypass web boundaries and lead to remote code execution or unauthorized access when resolved by the host OS.
**Prevention:** Always parse and validate the URL protocol against a strict allowlist (e.g., `http:`, `https:`, `mailto:`, `slack:`, `obsidian:`) before using `shell.openExternal`.
