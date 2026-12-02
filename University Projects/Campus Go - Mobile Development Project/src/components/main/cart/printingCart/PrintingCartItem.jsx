import { Pressable, Text, View } from "react-native";

import { getPrintingItemPrice } from "../../../../data/util/cartManager";
import { ItemDetails } from "./ItemDetails";
import { styles } from "./styles";

export function PrintingCartItem({ item, removeItem, removing }) {
  const itemTotal = getPrintingItemPrice(item);

  return (
    <View style={styles.itemCard}>
      <ItemDetails item={item} itemTotal={itemTotal} />

      <Pressable style={styles.removeButton} onPress={() => removeItem(item)}>
        <Text style={styles.removeButtonText}>
          {removing ? "Removing" : "Remove"}
        </Text>
      </Pressable>
    </View>
  );
}
