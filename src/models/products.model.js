import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const DATA_PATH = path.resolve("data/products.json");
export const ALLOWED_FIELDS = ["name", "category", "price", "inStock"];

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function writeAll(items) {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(items, null, 2), "utf8");
}

export function validateProduct(payload, { isPatch = false } = {}) {
  const details = [];
  const body =
    payload && typeof payload === "object" && !Array.isArray(payload)
      ? payload
      : {};
  const checkField = (field) =>
    !isPatch || Object.prototype.hasOwnProperty.call(body, field);

  if (checkField("name")) {
    const val = body.name;
    if (val === undefined || val === null) {
      details.push("name is required");
    } else if (typeof val !== "string" || val.trim().length === 0) {
      details.push("name must be a non-empty string");
    }
  }

  if (checkField("category")) {
    const val = body.category;
    if (val === undefined || val === null) {
      details.push("category is required");
    } else if (typeof val !== "string" || val.trim().length === 0) {
      details.push("category must be a non-empty string");
    }
  }

  if (checkField("price")) {
    const val = body.price;
    if (val === undefined || val === null) {
      details.push("price is required");
    } else if (typeof val !== "number" || Number.isNaN(val) || val < 0) {
      details.push("price must be a non-negative number");
    }
  }

  if (checkField("inStock")) {
    const val = body.inStock;
    if (val === undefined || val === null) {
      details.push("inStock is required");
    } else if (typeof val !== "boolean") {
      details.push("inStock must be a boolean");
    }
  }

  return details;
}

export async function findAll({ category } = {}) {
  const items = await readAll();
  if (!category) return items;
  return items.filter(
    (item) =>
      String(item.category).toLowerCase() === String(category).toLowerCase()
  );
}

export async function findById(id) {
  const items = await readAll();
  return items.find((item) => String(item.id) === String(id)) || null;
}

export async function create(data) {
  const items = await readAll();
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    name: data.name.trim(),
    category: data.category.trim(),
    price: data.price,
    inStock: data.inStock,
    createdAt: now,
    updatedAt: now
  };
  items.push(record);
  await writeAll(items);
  return record;
}

export async function replaceById(id, data) {
  const items = await readAll();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return null;

  const current = items[index];
  const updated = {
    id: current.id,
    name: data.name.trim(),
    category: data.category.trim(),
    price: data.price,
    inStock: data.inStock,
    createdAt: current.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  items[index] = updated;
  await writeAll(items);
  return updated;
}

export async function updateById(id, patch) {
  const items = await readAll();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return null;

  const current = items[index];
  const updated = {
    ...current,
    ...(Object.prototype.hasOwnProperty.call(patch, "name")
      ? { name: patch.name.trim() }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(patch, "category")
      ? { category: patch.category.trim() }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(patch, "price")
      ? { price: patch.price }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(patch, "inStock")
      ? { inStock: patch.inStock }
      : {}),
    createdAt: current.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  items[index] = updated;
  await writeAll(items);
  return updated;
}

export async function removeById(id) {
  const items = await readAll();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return false;
  items.splice(index, 1);
  await writeAll(items);
  return true;
}
