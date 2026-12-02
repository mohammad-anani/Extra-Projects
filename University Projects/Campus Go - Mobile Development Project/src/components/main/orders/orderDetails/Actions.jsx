import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function Actions({ canCancel, onCancel, canReorder, onReorder }) {
  return (
    <View style={styles.actions}>
      {canCancel && (
        <Pressable style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>Cancel Order</Text>
        </Pressable>
      )}

      {canReorder && (
        <Pressable style={styles.primaryButton} onPress={onReorder}>
          <Text style={styles.primaryButtonText}>Reorder</Text>
        </Pressable>
      )}
    </View>
  );
}
