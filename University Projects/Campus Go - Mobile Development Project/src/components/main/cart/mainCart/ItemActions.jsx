import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function ItemActions({ updateQuantity, item, removeItem }) {
  const [updating, setUpdating] = useState(false);

  return (
    <View style={styles.itemActions}>
      <View style={styles.quantityControls}>
        <Pressable
          style={styles.quantityButton}
          onPress={async () => {
            setUpdating(true);
            await updateQuantity(item, item.quantity - 1);
            setUpdating(false);
          }}
          disabled={item.quantity <= 1}
        >
          <Text style={styles.quantityButtonText}>−</Text>
        </Pressable>

        <Text style={styles.quantityText}>
          {updating ? ".." : item.quantity}
        </Text>

        <Pressable
          style={styles.quantityButton}
          onPress={async () => {
            setUpdating(true);
            await updateQuantity(item, item.quantity + 1);
            setUpdating(false);
          }}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={async () => {
          setUpdating(true);
          await removeItem(item);
          setUpdating(false);
        }}
      >
        <Text style={styles.removeButton}>Remove</Text>
      </Pressable>
    </View>
  );
}
