import express from "express";
import { requestId } from "./middleware/requestId.js";
import { logger } from "./middleware/logger.js";
import productsRouter from "./routes/products.routes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    name: "Assignment 2 Products API",
    version: "1.0.0",
    endpoints: {
      info: "GET /",
      list: "GET /api/products",
      filter: "GET /api/products?category=Electronics",
      item: "GET /api/products/:id",
      create: "POST /api/products",
      replace: "PUT /api/products/:id",
      update: "PATCH /api/products/:id",
      remove: "DELETE /api/products/:id"
    }
  });
});

app.use("/api/products", productsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
