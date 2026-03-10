# Kotlin フレームワーク実装

## FWが肩代わりしてくれること
- ルーティング、バリデーション、DI、ORMなどを標準化
- プロジェクト構成（ディレクトリ規約）を統一
- 認証やセキュリティ対策の実装負担を軽減

## サンプル（予約管理API）

### Spring Boot
```
@RestController
@RequestMapping('/requests')
public class RequestController {
  @GetMapping
  public List<Request> list(){ return List.of(); }
}
```

### Ktor
```
routing {
  get('/reservations') { call.respond(listOf<String>()) }
}
```


## 実務での評価
- **メリット**: 開発速度が高い、チームで保守しやすい
- **デメリット**: 学習コスト、抽象化が深くデバッグが難しいことがある
- **向いている場面**: 複数人開発、本番運用、短納期案件


## 実際に動かせるファイル
- `./Application.kt`
