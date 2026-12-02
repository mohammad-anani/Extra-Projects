import AsyncStorage from "@react-native-async-storage/async-storage";

const tables = ["users"];

export async function initTablesInAsyncStorage() {
  for (const tableName of tables) {
    const data = await AsyncStorage.getItem(tableName);

    if (data === null) {
      await AsyncStorage.setItem(tableName, JSON.stringify([]));
    }
  }

  const sequencesData = await AsyncStorage.getItem("tableSequences");

  if (sequencesData === null) {
    const sequences = {};

    tables.forEach((tableName) => {
      sequences[tableName] = 0;
    });
    await AsyncStorage.setItem("tableSequences", JSON.stringify(sequences));
  }
}
