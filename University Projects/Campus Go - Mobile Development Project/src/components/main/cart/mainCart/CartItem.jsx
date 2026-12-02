import { View } from "react-native";
import { getItemUnitPrice } from "../../../../data/util/cartManager";
import { ItemActions } from "./ItemActions";
import { ItemDetails } from "./ItemDetails";
import { styles } from "./styles";

export function CartItem({ item, updateQuantity, removeItem }) {
  const unitPrice = getItemUnitPrice(item);

  return (
    <View style={styles.itemCard}>
      <ItemDetails item={item} unitPrice={unitPrice} />

      <ItemActions
        updateQuantity={updateQuantity}
        item={item}
        removeItem={removeItem}
      />
    </View>
  );
}
