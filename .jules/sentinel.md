
## 2025-02-27 - Insecure shell.openExternal
**Vulnerability:** Found direct, synchronous use of `shell.openExternal(url)` in Electron main process (`electron/main-window.ts` and `electron/ipc-handlers/system.ts`) without strict protocol allowlist validation.
**Learning:** `shell.openExternal` is vulnerable to remote code execution (RCE) via arbitrary protocol handler injections (like `smb://`, `file://`, or malicious OS-level custom protocols). It must always be wrapped in strict `new URL(url).protocol` validation against an allowlist, as denylists are inherently insecure for OS-level protocol handlers. Additionally, newer Electron versions return a Promise from `shell.openExternal` which should be `.catch()`'ed to avoid unhandled rejections on failure.
**Prevention:** Never use `shell.openExternal` directly with untrusted input. Always import and use the verified wrapper (`openExternalUrl`) which enforces the `ALLOWED_PROTOCOLS` list.
