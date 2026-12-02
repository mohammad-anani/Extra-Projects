import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function Header({ goToHome }) {
  return (
    <View style={styles.header}>
      <Pressable style={styles.backButton} onPress={goToHome} hitSlop={8}>
        <Text style={styles.backButtonText}>‹ Back to Home</Text>
      </Pressable>

      <Text style={styles.headerTitle}>Store Menu</Text>
      <Text style={styles.headerSubtitle}>Browse the available products</Text>
    </View>
  );
}
