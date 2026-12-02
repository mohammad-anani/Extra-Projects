import { Text, View } from "react-native";
import { styles } from "./styles";

export function Summary({
  pricePerPage,
  totalPages,
  bindingPrice,
  copies,
  totalPrice,
}) {
  return (
    <View style={styles.priceCard}>
      <Text style={styles.sectionTitle}>Price Summary</Text>

      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Price per page</Text>
        <Text style={styles.priceValue}>${pricePerPage.toFixed(2)}</Text>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Total pages</Text>
        <Text style={styles.priceValue}>{totalPages}</Text>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Binding</Text>
        <Text style={styles.priceValue}>
          ${(bindingPrice * (Number(copies) || 0)).toFixed(2)}
        </Text>
      </View>

      <View style={styles.priceDivider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalPrice}>${totalPrice.toFixed(2)}</Text>
      </View>
    </View>
  );
}
