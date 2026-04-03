## 2024-05-24 - Protocol allowlists for `shell.openExternal`
**Vulnerability:** Arbitrary OS protocol handler injection
**Learning:** `shell.openExternal` is vulnerable to arbitrary OS protocol handler injection if denylists are used or no validation is performed.
**Prevention:** Always use an explicit allowlist of safe protocols (`http:`, `https:`, etc.) when calling `shell.openExternal`. Use the built-in `URL` class to safely parse and extract the protocol.