import * as Product from "../models/products.model.js";

export async function listProducts(req, res, next) {
  try {
    const data = await Product.findAll({ category: req.query.category });
    res.status(200).json({ count: data.length, data });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req, res, next) {
  try {
    const item = await Product.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ error: { status: 404, message: "Product not found" } });
    }
    res.status(200).json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const created = await Product.create(req.body);
    res
      .status(201)
      .set("Location", `/api/products/${created.id}`)
      .json({ data: created });
  } catch (err) {
    next(err);
  }
}

export async function replaceProduct(req, res, next) {
  try {
    const updated = await Product.replaceById(req.params.id, req.body);
    if (!updated) {
      return res
        .status(404)
        .json({ error: { status: 404, message: "Product not found" } });
    }
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function patchProduct(req, res, next) {
  try {
    const updated = await Product.updateById(req.params.id, req.body);
    if (!updated) {
      return res
        .status(404)
        .json({ error: { status: 404, message: "Product not found" } });
    }
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const deleted = await Product.removeById(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ error: { status: 404, message: "Product not found" } });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
