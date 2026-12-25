# Postman API checks

Three requests to JSONPlaceholder, a free practice API:

| Request | Expected |
|---|---|
| `GET /posts/1` | 200, with the right ids and a title and body that aren't empty |
| `POST /posts` | 201, and the response repeats what was sent |
| `GET /posts/999999` | 404, because the post doesn't exist |

JSONPlaceholder doesn't save new posts, so the POST check looks only at the response.

## Run

Import the collection into Postman, or run it from the repo root with Newman:

```bash
npm install --global newman@6
newman run postman/QA-API-Checks.postman_collection.json
```

GitHub Actions runs it when something in `postman/` changes and keeps the JUnit report.
