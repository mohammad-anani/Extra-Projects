import {
  getAll,
  getByID,
  getByIds,
  updateByID,
} from "../util/jsonStorageManager.js";

const tableName = "products";

export async function getProductByID(id) {
  return await getByID(tableName, id);
}

export async function getProductsByIDs(ids) {
  const data = await getByIds(tableName, ids);
  return data || [];
}

export async function getStoreProducts(
  storeId,
  filter = null,
  sortKey = null,
  isAsc = true,
) {
  const data = await getAll(
    tableName,
    [["storeId", storeId], ...(filter ?? [])],
    sortKey,
    isAsc,
  );

  return data || [];
}

export async function reduceStocks(items) {
  const products = await getProductsByIDs(items.map((item) => item.id));

  const updatedProducts = products.map((product) => {
    const item = items.find((item) => item.id === product.id);

    if (!item || product.stock < item.quantity) return null;

    return {
      ...product,
      stock: product.stock - item.quantity,
    };
  });

  const results = await Promise.all(
    updatedProducts.map((product) => updateByID(tableName, product)),
  );

  return results.every(Boolean);
}
