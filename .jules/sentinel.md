## 2024-05-10 - Secure External URLs
**Vulnerability:** Calling `shell.openExternal()` directly with unvalidated user input.
**Learning:** `shell.openExternal()` can execute arbitrary operating system level protocol handlers. If an application supports a protocol handler that contains a vulnerability (e.g. executing code), a malicious link could exploit it. Denylists don't work well due to the huge attack surface of OS handlers.
**Prevention:** Always parse and validate external URL protocols using an allow-list before calling `shell.openExternal()`. Never execute it on protocols not explicitly trusted (like `http:`, `https:`, `mailto:`, etc.).
