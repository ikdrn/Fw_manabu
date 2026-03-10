# JavaScript フレームワーク実装

## FWが肩代わりしてくれること
- ルーティング、バリデーション、DI、ORMなどを標準化
- プロジェクト構成（ディレクトリ規約）を統一
- 認証やセキュリティ対策の実装負担を軽減

## サンプル（在庫管理アプリ）

### React
```
function StockList({ items }) {
  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>;
}
```

### Express.js
```
const app = require('express')();
app.use(require('express').json());
app.get('/items', (req, res) => res.json([]));
app.post('/items', (req, res) => res.status(201).end());
```


## 実務での評価
- **メリット**: 開発速度が高い、チームで保守しやすい
- **デメリット**: 学習コスト、抽象化が深くデバッグが難しいことがある
- **向いている場面**: 複数人開発、本番運用、短納期案件


## 実際に動かせるファイル
- `./server.js`
