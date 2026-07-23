import requests
import mimetypes

# Check MIME type
mime_type = mimetypes.guess_type('test-vulnerable-app.zip')[0]
print(f"Detected MIME type: {mime_type}")

url = "http://127.0.0.1:9090/upload/"

with open('test-vulnerable-app.zip', 'rb') as f:
    files = {'file': ('test-vulnerable-app.zip', f, 'application/zip')}
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
