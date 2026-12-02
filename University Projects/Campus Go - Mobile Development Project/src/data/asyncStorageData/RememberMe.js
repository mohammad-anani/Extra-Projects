import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getRememberMe() {
  const data = await AsyncStorage.getItem("rememberMe");

  if (data) return JSON.parse(data);

  return null;
}

export async function setRememberMe(email, password) {
  await AsyncStorage.setItem("rememberMe", JSON.stringify({ email, password }));
}

export async function removeRememberMe() {
  await AsyncStorage.removeItem("rememberMe");
}
