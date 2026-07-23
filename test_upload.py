import requests
import sys

url = "http://127.0.0.1:9090/upload/"
files = {'file': open('test-vulnerable-app.zip', 'rb')}

try:
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print(f"Response Text: {response.text}")
    print(f"Response Headers: {response.headers}")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
