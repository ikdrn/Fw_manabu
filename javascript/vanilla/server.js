const http = require('http');

const items = [];

const server = http.createServer((req, res) => {
  if (req.url === '/items' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(items));
  }

  if (req.url === '/items' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body || '{}');
      if (!data.name) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'name is required' }));
      }
      const item = { id: items.length + 1, name: data.name };
      items.push(item);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(item));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Not Found' }));
});

server.listen(3000, () => console.log('JS vanilla API: http://localhost:3000/items'));
