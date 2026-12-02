import { getAll, getByID } from "../util/jsonStorageManager.js";

const tableName = "stores";

export async function getAllStores(
  filter = null,
  sortKey = null,
  isAsc = false,
) {
  const data = await getAll(tableName, filter, sortKey, isAsc);

  return data || [];
}

export async function getStoreByID(id) {
  return await getByID(tableName, id);
}

export function getIsOpen(store) {
  if (!store || !store.openFrom || !store.openTo) return false;

  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const [fromHours, fromMinutes] = store.openFrom.split(":").map(Number);
  const [toHours, toMinutes] = store.openTo.split(":").map(Number);

  const openTime = fromHours * 60 + fromMinutes;
  const closeTime = toHours * 60 + toMinutes;

  // Handles stores that close after midnight
  if (closeTime < openTime) {
    return currentTime >= openTime || currentTime < closeTime;
  }

  return currentTime >= openTime && currentTime < closeTime;
}
