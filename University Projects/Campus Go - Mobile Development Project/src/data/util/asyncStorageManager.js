import AsyncStorage from "@react-native-async-storage/async-storage";
import { filterRowCallback, sortRowsCallback } from "./util.js";

//returns list with filtering and sorting
async function getAll(
  tableName,
  kvp_filter = null,
  sortingKey = null,
  isAsc = true,
) {
  //check if null
  if (!tableName || typeof tableName !== "string") return null;

  const result = await AsyncStorage.getItem(tableName);

  //retreive all items
  let tableData = JSON.parse(result || "[]");

  //check if invalid
  if (!Array.isArray(tableData)) return null;

  //filter if kvp_filter has filters
  if (Array.isArray(kvp_filter) && kvp_filter?.length > 0) {
    tableData = tableData.filter(filterRowCallback(kvp_filter));
  }

  //sort if sortingKey exists
  if (sortingKey) {
    tableData.sort(sortRowsCallback(sortingKey, isAsc));
  }

  return tableData;
}

async function getByID(tableName, id, idKey = "id") {
  //Get all items filtered by this specific id
  const items = await getAll(tableName, [[idKey, id]]);

  //if no or many rows then error(id is unique, so only one item)
  if (!items || items?.length !== 1) return null;

  //items is array so i return first element
  return items[0];
}

//Get all items, add the new row with incremented id, and set the new list
async function add(tableName, newItem, idKey = "id") {
  const items = (await getAll(tableName)) || [];

  const nextID = await increment(tableName);

  newItem[idKey] = nextID;

  const newItems = [...items, newItem];
  await AsyncStorage.setItem(tableName, JSON.stringify(newItems));
  return nextID;
}

async function updateByID(tableName, newItem, idKey = "id") {
  const items = await getAll(tableName);
  if (!items) return false;

  //if item doesnt exist return failed operation
  if (!(await idExists(tableName, newItem[idKey], idKey))) return false;

  //search for item and update its values
  const newItems = items.map((row) =>
    row[idKey] === newItem[idKey] ? { ...row, ...newItem } : row,
  );

  await AsyncStorage.setItem(tableName, JSON.stringify(newItems));

  return true;
}

async function deleteByID(tableName, id, idKey = "id") {
  const items = await getAll(tableName);
  if (!items) return false;

  //filters out the element with the id
  const newItems = items.filter((row) => row[idKey] !== id);
  await AsyncStorage.setItem(tableName, JSON.stringify(newItems));
  return true;
}

async function idExists(tableName, id, idKey = "id") {
  //it exists if getbyid is not null
  return !!(await getByID(tableName, id, idKey));
}

const sequencesKey = "tableSequences";

//increment sequence of a table and return new value
export async function increment(tableName) {
  const sequences = JSON.parse(
    (await AsyncStorage.getItem(sequencesKey)) || "{}",
  );

  const current = sequences[tableName] ?? 0;
  const next = current + 1;

  sequences[tableName] = next;

  await AsyncStorage.setItem(sequencesKey, JSON.stringify(sequences));
  return next;
}

export { add, deleteByID, getAll, getByID, idExists, updateByID };
