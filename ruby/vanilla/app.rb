require 'webrick'
require 'json'

projects = []

server = WEBrick::HTTPServer.new Port: 3000
server.mount_proc '/projects' do |req, res|
  if req.request_method == 'GET'
    res['Content-Type'] = 'application/json'
    res.body = projects.to_json
  else
    res.status = 404
    res.body = { message: 'Not Found' }.to_json
  end
end

trap('INT') { server.shutdown }
server.start
