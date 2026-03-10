# Swift バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（メモ管理アプリ）
```swift
import Foundation

struct Memo: Codable { let id: Int; let title: String }
var memos: [Memo] = []

// URLSession / Codable を使って通信・保存処理を個別実装
// UI更新は UIKit で手動バインド
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./main.swift`
