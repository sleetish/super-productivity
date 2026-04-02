## 2024-05-18 - Prevent Arbitrary OS Protocol Execution via `shell.openExternal`
**Vulnerability:** Unrestricted use of `shell.openExternal` in the Electron main process allowed any protocol (e.g., `file://`, `javascript:`, custom app handlers) to be executed by the OS if a malicious link was clicked or navigated to by the renderer.
**Learning:** `shell.openExternal` relies on the underlying OS for protocol routing. A denylist approach is insufficient as new protocols can be registered by other software.
**Prevention:** Always validate URLs against a strict allowlist of protocols using the built-in `URL` class before calling `shell.openExternal`. Do not use denylists.
