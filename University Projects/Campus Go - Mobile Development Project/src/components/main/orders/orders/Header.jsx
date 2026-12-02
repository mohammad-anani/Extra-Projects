import { Text, View } from "react-native";
import { styles } from "./styles";

export function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Orders</Text>
      <Text style={styles.subtitle}>Track and manage your orders.</Text>
    </View>
  );
}
