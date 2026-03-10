from http.server import BaseHTTPRequestHandler, HTTPServer
import json

orders = []

class Handler(BaseHTTPRequestHandler):
    def _json(self, status: int, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/orders":
            self._json(200, orders)
        else:
            self._json(404, {"message": "Not Found"})

    def do_POST(self):
        if self.path != "/orders":
            return self._json(404, {"message": "Not Found"})
        length = int(self.headers.get("Content-Length", "0"))
        payload = json.loads(self.rfile.read(length) or b"{}")
        if not payload.get("name"):
            return self._json(400, {"message": "name is required"})
        order = {"id": len(orders) + 1, "name": payload["name"]}
        orders.append(order)
        self._json(201, order)

if __name__ == "__main__":
    print("Python vanilla API: http://localhost:8000/orders")
    HTTPServer(("0.0.0.0", 8000), Handler).serve_forever()
