## 2024-05-18 - Prevent Arbitrary Protocol Execution in Electron
**Vulnerability:** Calls to `shell.openExternal` were lacking URL validation and could open arbitrary protocols (like `file://`, `smb://`), leading to potential remote code execution or file disclosure risks if an attacker could control the URL.
**Learning:** `shell.openExternal` passes URLs directly to the OS to determine the handler. Arbitrary schemes are dangerous.
**Prevention:** Implement an allowlist of valid protocols (`http:`, `https:`, etc.) and ensure all calls to `shell.openExternal` are mediated through a function that validates the URL via `new URL(url).protocol`.
