# TypeScript バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（問い合わせ管理アプリ）
```typescript
import { createServer } from 'http';

type Ticket = { id: number; title: string };
const tickets: Ticket[] = [];

createServer((req, res) => {
  if (req.url === '/tickets' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    return res.end(JSON.stringify(tickets));
  }
  // POST処理・バリデーションは自前実装
}).listen(3000);
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./server.ts`
