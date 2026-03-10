# Kotlin バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（予約管理API）
```kotlin
import com.sun.net.httpserver.HttpServer
import java.net.InetSocketAddress

fun main() {
    val reservations = mutableListOf<String>()
    val server = HttpServer.create(InetSocketAddress(8080), 0)

    server.createContext("/reservations") { exchange ->
        if (exchange.requestMethod == "GET") {
            val body = reservations.joinToString(prefix = "[", postfix = "]")
            exchange.sendResponseHeaders(200, body.toByteArray().size.toLong())
            exchange.responseBody.use { it.write(body.toByteArray()) }
        }
    }
    server.start()
}
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./Main.kt`
