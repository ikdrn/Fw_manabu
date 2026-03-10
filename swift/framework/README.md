# Swift フレームワーク実装

## FWが肩代わりしてくれること
- ルーティング、バリデーション、DI、ORMなどを標準化
- プロジェクト構成（ディレクトリ規約）を統一
- 認証やセキュリティ対策の実装負担を軽減

## サンプル（メモ管理アプリ）

### SwiftUI
```
struct MemoListView: View {
  @State var memos: [Memo] = []
  var body: some View {
    List(memos, id: \.id) { Text($0.title) }
  }
}
```

### Vapor
```
app.get('memos') { req async throws -> [Memo] in
  return []
}
```


## 実務での評価
- **メリット**: 開発速度が高い、チームで保守しやすい
- **デメリット**: 学習コスト、抽象化が深くデバッグが難しいことがある
- **向いている場面**: 複数人開発、本番運用、短納期案件


## 実際に動かせるファイル
- `./ContentView.swift`
