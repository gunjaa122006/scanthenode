# Vulnerable Test Application

This is a **intentionally vulnerable** Node.js application created for testing nodejsscan.

## Vulnerabilities Included:

1. **Hardcoded Credentials** - Passwords, API keys, AWS keys
2. **SQL Injection** - Unsanitized user input in SQL queries
3. **Command Injection** - User input passed to exec()
4. **Path Traversal** - Unsafe file path handling
5. **Cross-Site Scripting (XSS)** - Unescaped user input in HTML
6. **Weak Cryptography** - MD5 hashing, insecure random
7. **Dangerous Functions** - Use of eval()
8. **Insecure JWT** - Weak secret, no expiration
9. **Debug Mode** - Debug enabled in production config

**WARNING:** This code is intentionally insecure. DO NOT use in production!
