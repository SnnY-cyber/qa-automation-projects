# API and SQL tests with Python

Work in progress. I'm testing a small order API and checking its database with SQL. The API was made for practice and has bugs in it on purpose.

## Start the API

Requires Python 3.12 or newer, nothing to install.

```bash
cd api-sql-python
python app.py --reset
```

| Request | What it should do |
|---|---|
| `GET /products` | List the products. No key needed. |
| `POST /orders` | Create an order and return `201` |
| `GET /orders` | List your own orders |
| `GET /orders/{id}` | Show one of your own orders |

## Rules

- Everything except `/products` needs an `X-Api-Key` header. The test users are `ayse-key` and `mehmet-key`.
- An order has a `product_id`, a `quantity` of at least 1 and, if you like, a `reference`.
- 10 or more of a product gets a 10% discount.
- Sending the same `reference` again must not create a second order.
- Users can see only their own orders.
