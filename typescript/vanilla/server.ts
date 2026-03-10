import { createServer } from 'http';

type Ticket = { id: number; title: string };
const tickets: Ticket[] = [];

createServer((req, res) => {
  if (req.url === '/tickets' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(tickets));
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Not Found' }));
}).listen(3100, () => console.log('TS vanilla API: http://localhost:3100/tickets'));
