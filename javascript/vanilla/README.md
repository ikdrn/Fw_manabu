# JavaScript バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（在庫管理アプリ）
```javascript
const http = require('http');
const items = [];

http.createServer((req, res) => {
  if (req.url === '/items' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type':'application/json'});
    return res.end(JSON.stringify(items));
  }
  if (req.url === '/items' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body);
      items.push({ id: items.length + 1, name: data.name });
      res.writeHead(201);
      res.end();
    });
  }
}).listen(3000);
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./server.js`
