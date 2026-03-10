# Java バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（申請管理API）
```java
HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
List<String> requests = new ArrayList<>();

server.createContext("/requests", exchange -> {
    if ("GET".equals(exchange.getRequestMethod())) {
        byte[] res = requests.toString().getBytes();
        exchange.sendResponseHeaders(200, res.length);
        exchange.getResponseBody().write(res);
    }
});
server.start();
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./Main.java`
