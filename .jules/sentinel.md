## 2024-06-25 - [Arbitrary OS Protocol Handler Vulnerability via `shell.openExternal`]
**Vulnerability:** Calling `shell.openExternal` directly on untrusted input can lead to arbitrary code execution due to arbitrary OS protocol handlers. Using an asynchronous wrapper directly inside the IPC handler blocks this path.
**Learning:** `shell.openExternal` does not have an inherent allowlist and must be protected. Electron requires strict URL protocol validation before opening arbitrary URLs via external OS handlers. Blacklisting (denylists) are inherently insecure for `shell.openExternal` due to OS specifics.
**Prevention:** Always validate URLs against a strict allowlist of protocols (`http:`, `https:`, etc) before passing them to `shell.openExternal`.
