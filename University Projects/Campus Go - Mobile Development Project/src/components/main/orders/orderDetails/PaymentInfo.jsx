import { Text, View } from "react-native";
import { styles } from "./styles";

export function PaymentInfo({ payment }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Payment Summary</Text>

      <View style={styles.paymentRow}>
        <Text style={styles.infoLabel}>Payment Method</Text>
        <Text style={styles.infoValue}>{payment.paymentMethod}</Text>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>
          ${Number(payment.total).toFixed(2)}
        </Text>
      </View>
    </View>
  );
}
