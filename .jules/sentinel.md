
## 2024-05-19 - Unrestricted shell.openExternal Risk Mitigation
**Vulnerability:** The Electron application was calling `shell.openExternal(url)` directly using user-supplied or external URLs without validating the protocol.
**Learning:** `shell.openExternal` is dangerous because it delegates URL opening to the OS shell. If the URL uses an unexpected or custom protocol handler (e.g. `smb://`, `file://`, or proprietary handlers), it can lead to arbitrary code execution, local file disclosure, or remote server interaction. Denylists are insufficient because standard desktop operating systems support thousands of custom protocols, many of which can be abused.
**Prevention:** Always wrap `shell.openExternal` calls in a secure validation function that parses the URL and explicitly checks the `.protocol` property against a strict allowlist of known-safe protocols (`http:`, `https:`, `mailto:`, etc.).
