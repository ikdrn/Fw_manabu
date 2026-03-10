# Python バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（受注管理API）
```python
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

orders = []

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/orders':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(orders).encode())

    def do_POST(self):
        if self.path == '/orders':
            length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(length))
            orders.append({'id': len(orders)+1, 'name': body['name']})
            self.send_response(201)
            self.end_headers()

HTTPServer(('0.0.0.0', 8000), Handler).serve_forever()
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./app.py`
