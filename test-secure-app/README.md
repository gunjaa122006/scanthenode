# Secure Test Application

This is a simple, clean Node.js REST API with no security vulnerabilities.

## Features

- Simple REST endpoints
- No hardcoded credentials
- No database operations
- No file system access
- No dangerous functions (eval, exec, etc.)
- No external API calls
- No cryptographic operations
- Clean, straightforward code

## Endpoints

- `GET /` - Welcome message
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `GET /add/:a/:b` - Add two numbers
- `GET /multiply/:a/:b` - Multiply two numbers
- `GET /health` - Health check

## Dependencies

- **express** - Web framework (minimal dependencies)

This application is designed to be completely secure with no detectable vulnerabilities.
