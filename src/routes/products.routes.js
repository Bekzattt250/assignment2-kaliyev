import { Router } from "express";
import { validate } from "../middleware/validate.js";
import {
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  patchProduct,
  deleteProduct
} from "../controllers/products.controller.js";

const router = Router();

router
  .route("/")
  .get(listProducts)
  .post(validate({ isPatch: false }), createProduct)
  .all((req, res) => {
    res.set("Allow", "GET, POST");
    res
      .status(405)
      .json({ error: { status: 405, message: "Method not allowed" } });
  });

router
  .route("/:id")
  .get(getProduct)
  .put(validate({ isPatch: false }), replaceProduct)
  .patch(validate({ isPatch: true }), patchProduct)
  .delete(deleteProduct)
  .all((req, res) => {
    res.set("Allow", "GET, PUT, PATCH, DELETE");
    res
      .status(405)
      .json({ error: { status: 405, message: "Method not allowed" } });
  });

export default router;
