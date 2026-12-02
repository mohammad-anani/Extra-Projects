import { Text, View } from "react-native";
import { styles } from "./styles";

export function ProductListHeader({ products }) {
  return (
    <View style={styles.productsHeader}>
      <Text style={styles.sectionTitle}>Products</Text>
      <Text style={styles.productCount}>{products?.length} items</Text>
    </View>
  );
}
