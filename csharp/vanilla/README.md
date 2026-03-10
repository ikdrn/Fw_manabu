# C# バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（発注管理API）
```csharp
using System.Net;
using System.Text;
using System.Text.Json;

var orders = new List<object>();
var listener = new HttpListener();
listener.Prefixes.Add("http://localhost:8080/");
listener.Start();

while (true)
{
    var ctx = await listener.GetContextAsync();
    if (ctx.Request.Url?.AbsolutePath == "/orders" && ctx.Request.HttpMethod == "GET")
    {
        var json = JsonSerializer.Serialize(orders);
        var bytes = Encoding.UTF8.GetBytes(json);
        ctx.Response.StatusCode = 200;
        await ctx.Response.OutputStream.WriteAsync(bytes);
    }
    ctx.Response.Close();
}
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./Program.cs`
