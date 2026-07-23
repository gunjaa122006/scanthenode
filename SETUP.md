# NodeJS Security Scanner - Setup Guide

A static security code scanner for Node.js applications that detects vulnerabilities like SQL injection, XSS, hardcoded credentials, and more.

## Quick Start (Windows)

### Prerequisites
- Python 3.7 or higher
- Git (optional)

### Installation Steps

1. **Set up Python virtual environment:**
```bash
python -m venv venv
venv\Scripts\activate
```

2. **Install dependencies:**
```bash
pip install -r requirements-windows.txt
pip install semgrep waitress
```

3. **Set up database:**
```bash
python manage.py recreate-db
```

4. **Start the server:**
```bash
python start_server.py
```

The application will be available at `http://127.0.0.1:9090`

## How to Use

1. **Open your browser** and go to `http://127.0.0.1:9090`

2. **Upload a Node.js project:**
   - Create a ZIP file of your Node.js project
   - Drag and drop the ZIP file or click to upload
   - Wait for the scan to complete (typically 10-30 seconds)

3. **View Results:**
   - See a dashboard with vulnerability statistics
   - Review detailed findings with severity ratings
   - Check code snippets showing exact vulnerability locations
   - Get recommendations for fixing issues

## What It Detects

- **Hardcoded Credentials** - Passwords, API keys, secrets in code
- **SQL Injection** - Unsafe database queries
- **Command Injection** - Unsafe system command execution  
- **Path Traversal** - Insecure file path handling
- **Cross-Site Scripting (XSS)** - Unescaped user input in HTML
- **Weak Cryptography** - Insecure hashing algorithms
- **Dangerous Functions** - Use of eval(), exec(), etc.
- **Insecure Dependencies** - Known vulnerable packages

## Test Example

A test vulnerable application is included at `test-vulnerable-app.zip` - upload this to see the scanner in action.

## Troubleshooting

**Server won't start?**
- Make sure Python 3.7+ is installed
- Check that port 9090 is not in use
- Try recreating the database: `python manage.py recreate-db`

**Upload fails?**
- Ensure the file is a valid ZIP archive
- Check that the ZIP contains Node.js files (.js, .jsx, etc.)
- File size should be reasonable (under 100MB)

## Project Structure

- `nodejsscan/` - Core scanning engine
- `web/` - Web interface and upload handling  
- `templates/` - HTML templates
- `static/` - CSS, JavaScript, images
- `manage.py` - Database and server management
- `start_server.py` - Simple server startup script

## Features

✅ Static code analysis  
✅ Multiple vulnerability detection  
✅ Web-based interface  
✅ Detailed security reports  
✅ Code highlighting  
✅ Scan history tracking  
✅ Easy to use
