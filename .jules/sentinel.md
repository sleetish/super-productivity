# Sentinel Journal
## 2024-05-15 - Arbitrary URL Execution via shell.openExternal in Electron
**Vulnerability:** Directly calling `shell.openExternal(url)` with unsanitized/unvalidated input in an Electron app. If the url points to a custom protocol (e.g. `file://` or `app://`) or executes a program, an attacker could achieve arbitrary code execution or disclose local files.
**Learning:** `shell.openExternal` is dangerous if the URL protocol isn't verified. Denylisting is not enough because attackers can register arbitrary custom protocols.
**Prevention:** Always parse the URL using `new URL()` to avoid bypasses, check that its protocol is explicitly included in a strict allowlist (e.g., `http:`, `https:`, `mailto:`), and only then pass it to `shell.openExternal`. Use a separate central utility for this so all calls can be funneled through the secure check.
