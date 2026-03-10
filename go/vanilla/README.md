# Go バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（配送状況API）
```go
package main

import (
  "encoding/json"
  "net/http"
)

var deliveries []map[string]any

func handler(w http.ResponseWriter, r *http.Request) {
  if r.URL.Path == "/deliveries" && r.Method == "GET" {
    json.NewEncoder(w).Encode(deliveries)
  }
}

func main() {
  http.HandleFunc("/deliveries", handler)
  http.ListenAndServe(":8080", nil)
}
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./main.go`
