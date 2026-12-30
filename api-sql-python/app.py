"""A small order API to practise on. It needs only Python 3.12 or newer.

Start it with:  python app.py
Start with an empty database:  python app.py --reset
"""
import json
import re
import sqlite3
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DATABASE = Path(__file__).with_name("shop.db")
PORT = 8000
USERS = {"ayse-key": "ayse", "mehmet-key": "mehmet"}
SCHEMA = """
CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user TEXT NOT NULL,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  total INTEGER NOT NULL,
  reference TEXT
);
INSERT OR IGNORE INTO products VALUES (1, 'Notebook', 50), (2, 'Mouse', 300), (3, 'Keyboard', 900);
"""


def connect():
    db = sqlite3.connect(DATABASE)
    db.row_factory = sqlite3.Row
    return db


def create_order(db, user, body):
    product_id, quantity = body.get("product_id"), body.get("quantity")
    if type(product_id) is not int or type(quantity) is not int:
        return 400, {"error": "product_id and quantity must be whole numbers"}
    if quantity == 0:
        return 400, {"error": "quantity can't be 0"}
    product = db.execute("SELECT * FROM products WHERE id = ?", (product_id,)).fetchone()
    if product is None:
        return 404, {"error": "There is no such product"}
    total = product["price"] * quantity
    cursor = db.execute(
        "INSERT INTO orders (user, product_id, quantity, total, reference) VALUES (?, ?, ?, ?, ?)",
        (user, product_id, quantity, total, body.get("reference")),
    )
    if quantity >= 10:
        total = total * 90 // 100
    return 201, {"id": cursor.lastrowid, "product_id": product_id, "quantity": quantity, "total": total}


def list_orders(db, user):
    rows = db.execute("SELECT id, product_id, quantity, total FROM orders WHERE user = ? ORDER BY id", (user,))
    return 200, [dict(row) for row in rows]


def get_order(db, order_id):
    row = db.execute("SELECT id, product_id, quantity, total FROM orders WHERE id = ?", (order_id,)).fetchone()
    return (200, dict(row)) if row else (404, {"error": "There is no such order"})


class Api(BaseHTTPRequestHandler):
    def do_GET(self):
        self.answer("GET")

    def do_POST(self):
        self.answer("POST")

    def answer(self, method):
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        db = connect()
        try:
            with db:
                status, result = self.route(db, method, body)
        finally:
            db.close()
        data = json.dumps(result).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def route(self, db, method, body):
        if (method, self.path) == ("GET", "/products"):
            return 200, [dict(row) for row in db.execute("SELECT * FROM products")]
        user = USERS.get(self.headers.get("X-Api-Key"))
        if user is None:
            return 401, {"error": "Send a valid X-Api-Key"}
        if (method, self.path) == ("GET", "/orders"):
            return list_orders(db, user)
        if (method, self.path) == ("POST", "/orders"):
            try:
                data = json.loads(body)
            except ValueError:
                data = None
            if not isinstance(data, dict):
                return 400, {"error": "The body must be a JSON object"}
            return create_order(db, user, data)
        order = re.fullmatch(r"/orders/(\d+)", self.path)
        if method == "GET" and order:
            return get_order(db, int(order[1]))
        return 404, {"error": "There is nothing at this address"}


if __name__ == "__main__":
    if "--reset" in sys.argv:
        DATABASE.unlink(missing_ok=True)
    setup = connect()
    setup.executescript(SCHEMA)
    setup.close()
    print(f"The order API is running at http://localhost:{PORT}  (Ctrl+C stops it)")
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), Api).serve_forever()
    except KeyboardInterrupt:
        print("Stopped")
