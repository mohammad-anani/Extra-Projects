import { Text, View } from "react-native";
import { styles } from "./styles";

export function Header({ name }) {
  return (
    <View style={styles.header}>
      <Text style={styles.greeting}>Welcome back,</Text>
      <Text style={styles.username}>{name}</Text>
    </View>
  );
}
