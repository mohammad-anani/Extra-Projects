import { View } from "react-native";
import { NormalItem } from "./NormalItem";
import { PrintingItem } from "./PrintingItem";
import { styles } from "./styles";

export function Item({ isPrintingOrder, item }) {
  return (
    <View style={styles.itemCard}>
      {isPrintingOrder ? (
        <PrintingItem item={item} />
      ) : (
        <NormalItem item={item} />
      )}
    </View>
  );
}
