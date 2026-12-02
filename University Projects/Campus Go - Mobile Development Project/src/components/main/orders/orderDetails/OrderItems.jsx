import { Text, View } from "react-native";
import { Item } from "./Item";
import { styles } from "./styles";

export function OrderItems({ isPrintingOrder, order }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {isPrintingOrder ? "Printing Jobs" : "Ordered Items"}
      </Text>

      {order.items?.map((item, index) => (
        <Item
          key={item.documentName ?? item.id ?? index}
          isPrintingOrder={isPrintingOrder}
          item={item}
        />
      ))}
    </View>
  );
}
