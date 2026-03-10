# 実行方法（環境が整っていれば動作）

各言語で `vanilla` と `framework` の最小サンプルを配置しました。

- Python: `python python/vanilla/app.py` / `python python/framework/app.py`
- JavaScript: `node javascript/vanilla/server.js` / `node javascript/framework/server.js`
- TypeScript: `npx ts-node typescript/vanilla/server.ts` / `npx ts-node typescript/framework/src/main.ts`
- Java: `javac java/vanilla/Main.java && java -cp java/vanilla Main`
- PHP: `php -S localhost:8090 php/vanilla/index.php`（Laravel側は既存Laravelプロジェクトへ `php/framework/routes_api.php` を移植）
- Ruby: `ruby ruby/vanilla/app.rb`（Rails側は `ruby/framework/routes.rb` を既存Railsへ適用）
- C#: `dotnet run --project csharp/vanilla` / `dotnet run --project csharp/framework`
- Go: `go run go/vanilla/main.go` / `go run go/framework/main.go`
- Swift: `swift swift/vanilla/main.swift`（SwiftUI側はXcodeプロジェクトに `swift/framework/ContentView.swift` を適用）
- Kotlin: `kotlinc kotlin/vanilla/Main.kt -include-runtime -d app.jar && java -jar app.jar` / KtorはGradleで `kotlin/framework/Application.kt` を起動
- Rust: `rustc rust/vanilla/main.rs && ./main` / ActixはCargoプロジェクトに `rust/framework/main.rs` を配置
- Dart: `dart run dart/vanilla/main.dart` / Flutterは `flutter run` で `dart/framework/main.dart`
