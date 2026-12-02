import { Text, View } from "react-native";
import { styles } from "./styles";

export function ItemDetails({ item, unitPrice }) {
  return (
    <View style={styles.itemDetails}>
      <Text style={styles.itemName}>{item.product.name}</Text>

      {item.size && <Text style={styles.itemOption}>Size: {item.size}</Text>}

      {item.extras?.length > 0 && (
        <Text style={styles.itemOption}>
          Extras:{" "}
          {item.extras
            .map((extra) => (typeof extra === "object" ? extra.name : extra))
            .join(", ")}
        </Text>
      )}

      <Text style={styles.itemPrice}>${unitPrice.toFixed(2)} each</Text>

      <Text style={styles.itemTotal}>
        ${(unitPrice * item.quantity).toFixed(2)}
      </Text>
    </View>
  );
}
