## 2026-03-21 - [Electron `shell.openExternal` RCE Vulnerability]
**Vulnerability:** Calling `shell.openExternal` with untrusted URLs allows Remote Code Execution (RCE) via custom local protocols (e.g., `file:`, `smb:`, `ms-msdt:`).
**Learning:** `shell.openExternal` passes URLs directly to the OS shell, bypassing browser security models. Using a denylist for protocols is insecure because arbitrary applications can register OS-level handlers.
**Prevention:** All external URLs in the Electron main process must be opened via a secure wrapper (`openExternalUrl` in `electron/open-external.ts`) that validates the URL protocol against a strict allowlist (`http:`, `https:`, `mailto:`, `slack:`, `obsidian:`) using the `URL` class constructor.
