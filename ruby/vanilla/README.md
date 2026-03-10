# Ruby バニラ実装（フレームワークなし）

## 何を自分で書く？
- ルーティング判定（URLとHTTPメソッド）
- 入力チェックとエラー整形
- DB接続、認証、ログ設計

## サンプル（案件管理Web）
```ruby
require 'webrick'

projects = []
server = WEBrick::HTTPServer.new(Port: 3000)

server.mount_proc '/projects' do |req, res|
  if req.request_method == 'GET'
    res.body = projects.to_json
  elsif req.request_method == 'POST'
    projects << { id: projects.size + 1, name: JSON.parse(req.body)['name'] }
    res.status = 201
  end
end
server.start
```

## 実務での評価
- **メリット**: 挙動が見えやすい、軽量、小さなツール向き
- **デメリット**: 機能追加時に重複コードが増えやすい
- **向いている場面**: 学習、PoC、単機能バッチ


## 実際に動かせるファイル
- `./app.rb`
