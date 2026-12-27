import { validateProduct } from "../models/products.model.js";

export function validate(options = {}) {
  return (req, res, next) => {
    const details = validateProduct(req.body, options);
    if (details.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: "Validation failed",
          details
        }
      });
    }
    next();
  };
}
