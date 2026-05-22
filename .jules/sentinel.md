## 2024-05-23 - Prevent arbitrary code execution via shell.openExternal
**Vulnerability:** Arbitrary protocol execution vulnerability in Electron's `shell.openExternal`.
**Learning:** Calling `shell.openExternal` with untrusted user input without protocol validation allows attackers to execute arbitrary OS commands (e.g., via `ms-msdt:`, `file:`, etc.).
**Prevention:** Always validate external URLs against a strict allowlist of protocols (e.g., `http:`, `https:`, `mailto:`) before passing them to `shell.openExternal`. Do not rely on denylists.
