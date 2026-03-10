# TypeScript: バニラ vs Next.js / NestJS

## 比較テーマ（同じアプリ）
- 題材: **問い合わせ管理アプリ**
- 共通機能: 一覧取得（GET） / 新規登録（POST）

## まず結論
- **学習・小規模検証**なら `vanilla` から始めると仕組み理解が速い
- **チーム開発・短納期・運用前提**なら `framework` が実務向き

## 読み進め方
- バニラ実装: [`vanilla/README.md`](./vanilla/README.md)
- FW実装: [`framework/README.md`](./framework/README.md)

## 見比べるポイント
1. ルーティングを誰が管理するか（自作 or FW）
2. 入力チェックやエラーハンドリングの記述量
3. DBアクセスの抽象化（SQL直書き or ORM）
4. チームで保守しやすい構成か


## 動かせるサンプルコード
- バニラ: [`vanilla` フォルダ](./vanilla)
- FW: [`framework` フォルダ](./framework)
- 実行方法: [../RUNNING_EXAMPLES.md](../RUNNING_EXAMPLES.md)
