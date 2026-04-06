
## 2024-05-24 - Arbitrary OS command execution via shell.openExternal
**Vulnerability:** Calling `shell.openExternal` without validating protocols allows attackers to use registered OS protocol handlers (e.g., `file:`, `javascript:`, or specific app handlers) to execute arbitrary commands.
**Learning:** Using an explicit allowlist and URL constructor to parse the URL correctly is the only secure way to use `shell.openExternal`.
**Prevention:** Never use `shell.openExternal` without a strict protocol allowlist check, and do not use a denylist approach as OS protocol handlers are unpredictable.
