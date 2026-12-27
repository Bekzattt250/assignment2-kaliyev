# Assignment 2 — Web Application Architecture with Express

- **Full Name:** Bekzat Kaliyev
- **Group:** SE-2531
- **Variant:** 4 (`products`) — last digit of student ID: 4

## How to Install and Run

```bash
npm install
npm start
# or for development
npm run dev
```

On Windows PowerShell if `npm.ps1` is blocked, use `npm.cmd install` and `npm.cmd run dev`.

## Endpoints

- `GET /` — API info
- `GET /api/products` — list all products (optional `?category=<value>`)
- `GET /api/products/:id` — get one product by ID
- `POST /api/products` — create a product (`201` + `Location` header)
- `PUT /api/products/:id` — replace a product (`200`)
- `PATCH /api/products/:id` — partially update a product (`200`)
- `DELETE /api/products/:id` — delete a product (`204`)
- Unsupported methods on known paths return `405` with an `Allow` header.
- Unknown paths return `404` JSON.

## Architecture (MVC Flow)

Every incoming HTTP request first passes through the `requestId` middleware (attaches a UUID to `req.id` and `X-Request-Id`), then `logger` (logs timestamp, short ID, method, URL, status, and duration), and `express.json()` (parses JSON bodies). Next, Express routes the request to `src/routes/products.routes.js`, which maps the method and path to the `validate` middleware (for POST/PUT/PATCH) and the corresponding controller function. The controller in `src/controllers/products.controller.js` reads `req`, calls async data-access functions in `src/models/products.model.js`, and returns the formatted JSON response. Unmatched routes fall through to `notFound`, and any synchronous or asynchronous errors reach the centralized 4-argument `errorHandler`.

## What Express Replaced from Assignment 1

1. **Manual HTTP server and URL parsing:** `express()` replaced raw `http.createServer()` and manual `url` parsing.
2. **Manual routing:** `express.Router()` and `router.route()` replaced `if/else` method and pathname matching.
3. **Stream-based body parsing:** `express.json()` replaced reading chunks from `req.on('data')` / `req.on('end')`.
4. **Response helpers:** `res.status()`, `res.json()`, and `res.set()` replaced manually setting `res.statusCode`, `res.setHeader()`, and calling `res.end(JSON.stringify(...))`.

## AI Usage Statement

AI tools were used to help scaffold the Express 5 MVC project structure, middleware boilerplate, and Postman collection.
