import json, urllib.request, urllib.error

def test_url(url, data):
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            print('OK', url, r.status, r.read().decode())
    except urllib.error.HTTPError as e:
        print('HTTP', url, e.code, e.read().decode())
    except Exception as e:
        print('ERR', url, e)

if __name__ == '__main__':
    payload = {'features': [45, 120000, 6500, 0, 120, 12]}
    test_url('http://localhost:3000/api/claims/analyze', payload)
    test_url('http://127.0.0.1:5000/predict', payload)
