# Prototype pollution
# CWE-1321 | Severity: HIGH
# File: packages/socket.io/client-dist/socket.io.msgpack.min.js line 6

**Risk:** Prototype mutation through user input affects all objects in the process.

**Fix:** Use Object.create(null) for maps. Validate keys reject __proto__ and constructor.
