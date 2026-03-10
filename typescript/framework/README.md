# TypeScript フレームワーク実装

## FWが肩代わりしてくれること
- ルーティング、バリデーション、DI、ORMなどを標準化
- プロジェクト構成（ディレクトリ規約）を統一
- 認証やセキュリティ対策の実装負担を軽減

## サンプル（問い合わせ管理アプリ）

### Next.js
```
// app/tickets/page.tsx
export default async function Page() {
  const res = await fetch('http://api/tickets');
  const tickets = await res.json();
  return <div>{tickets.length}件</div>;
}
```

### NestJS
```
@Controller('tickets')
export class TicketController {
  @Get() findAll() { return []; }
  @Post() create() { return { ok: true }; }
}
```


## 実務での評価
- **メリット**: 開発速度が高い、チームで保守しやすい
- **デメリット**: 学習コスト、抽象化が深くデバッグが難しいことがある
- **向いている場面**: 複数人開発、本番運用、短納期案件


## 実際に動かせるファイル
- `./src/main.ts`
