import { Text, View } from "react-native";
import { OrderStatusProgress } from "./OrderStatusProgress";
import { styles } from "./styles";

export function OrderStatus({
  isCancelled,
  isDelivered,
  delivery,
  currentIndex,
  stepLabel,
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Order Status</Text>

      {isCancelled ? (
        <View style={styles.cancelledBox}>
          <Text style={styles.cancelledText}>Order Cancelled</Text>
        </View>
      ) : isDelivered ? (
        <View style={styles.deliveredBox}>
          <Text style={styles.deliveredText}>Order Delivered Successfully</Text>
          <Text style={styles.deliveredSubtitle}>
            Delivered to {delivery.building}, Room {delivery.room}
          </Text>
        </View>
      ) : (
        <OrderStatusProgress
          currentIndex={currentIndex}
          stepLabel={stepLabel}
        />
      )}
    </View>
  );
}
