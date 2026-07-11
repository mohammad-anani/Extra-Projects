import { filterRowCallback, sortRowsCallback } from "./util.js";

//returns list with filtering and sorting
function getAll(tableName, kvp_filter = null, sortingKey = null, isAsc = true) {
  //check if null
  if (!tableName || typeof tableName !== "string") return null;

  //retreive all items
  let tableData = JSON.parse(localStorage.getItem(tableName) || "[]");

  //check if invalid
  if (!Array.isArray(tableData)) return null;

  //filter if kvp_filter has filters
  if (Array.isArray(kvp_filter) && kvp_filter.length > 0) {
    tableData = tableData.filter(filterRowCallback(kvp_filter));
  }

  //sort if sortingKey exists
  if (sortingKey) {
    tableData.sort(sortRowsCallback(sortingKey, isAsc));
  }

  return tableData;
}

function getByID(tableName, id, idKey = "id") {
  //Get all items filtered by this specific id
  const items = getAll(tableName, [[idKey, id]]);

  //if no or many rows then error(id is unique, so only one item)
  if (!items || items.length !== 1) return null;

  //items is array so i return first element
  return items[0];
}

//Get all items, add the new row with incremented id, and set the new list
function add(tableName, newItem, idKey = "id") {
  const items = getAll(tableName) || [];

  const nextID = increment(tableName);

  newItem[idKey] = nextID;

  const newItems = [...items, newItem];
  localStorage.setItem(tableName, JSON.stringify(newItems));
  return nextID;
}

function updateByID(tableName, newItem, idKey = "id") {
  const items = getAll(tableName);
  if (!items) return false;

  //if item doesnt exist return failed operation
  if (!idExists(tableName, newItem[idKey], idKey)) return false;

  //search for item and update its values
  const newItems = items.map((row) =>
    row[idKey] === newItem[idKey] ? { ...row, ...newItem } : row,
  );
  localStorage.setItem(tableName, JSON.stringify(newItems));
  return true;
}

function deleteByID(tableName, id, idKey = "id") {
  const items = getAll(tableName);
  if (!items) return false;

  //filters out the element with the id
  const newItems = items.filter((row) => row[idKey] !== id);
  localStorage.setItem(tableName, JSON.stringify(newItems));
  return true;
}

function idExists(tableName, id, idKey = "id") {
  //it exists if getbyid is not null
  return !!getByID(tableName, id, idKey);
}

const sequencesKey = "tableSequences";

//increment sequence of a table and return new value
function increment(tableName) {
  const sequences = JSON.parse(localStorage.getItem(sequencesKey) || "{}");
  const current = sequences[tableName] ?? 0;
  const next = current + 1;
  sequences[tableName] = next;
  localStorage.setItem(sequencesKey, JSON.stringify(sequences));
  return next;
}

export { add, deleteByID, getAll, getByID, idExists, updateByID };
