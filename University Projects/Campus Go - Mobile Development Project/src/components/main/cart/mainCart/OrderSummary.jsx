import { Text, View } from "react-native";
import { styles } from "./styles";

export function OrderSummary({ subtotal, deliveryFee, total }) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.sectionTitle}>Order Summary</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Subtotal</Text>
        <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Delivery Fee</Text>
        <Text style={styles.summaryValue}>
          {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
        </Text>
      </View>

      {subtotal < 10 && subtotal > 0 && (
        <Text style={styles.deliveryHint}>
          Add ${(10 - subtotal).toFixed(2)} more for free delivery.
        </Text>
      )}

      <View style={styles.summaryDivider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}
