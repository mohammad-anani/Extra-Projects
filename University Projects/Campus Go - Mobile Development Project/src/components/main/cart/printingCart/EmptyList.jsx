import { Text, View } from "react-native";
import { styles } from "./styles";

export function EmptyList() {
  return (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>Your printing cart is empty</Text>
      <Text style={styles.emptySubtitle}>
        Add documents from the printing service.
      </Text>
    </View>
  );
}
