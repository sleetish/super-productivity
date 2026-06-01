## 2024-05-24 - Validate shell.openExternal Protocols
**Vulnerability:** Unrestricted use of `shell.openExternal` in Electron's main process
**Learning:** `shell.openExternal` accepts arbitrary OS protocol handlers by default. Relying on denylists or implicit trust of external URLs is inherently insecure due to unpredictable ways OS handlers can be exploited to achieve Remote Code Execution (RCE).
**Prevention:** Always route external URL opening through a wrapper like `openExternalUrl` that strictly validates the URL protocol against an allowlist (e.g., `http:`, `https:`, `mailto:`, etc.).
