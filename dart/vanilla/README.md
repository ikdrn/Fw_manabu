# Dart バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（日報アプリ）
```dart
import 'dart:io';

final reports = <Map<String, dynamic>>[];

void main() async {
  final server = await HttpServer.bind(InternetAddress.anyIPv4, 8080);
  await for (final req in server) {
    if (req.uri.path == '/reports' && req.method == 'GET') {
      req.response.write(reports);
      await req.response.close();
    }
  }
}
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./main.dart`
