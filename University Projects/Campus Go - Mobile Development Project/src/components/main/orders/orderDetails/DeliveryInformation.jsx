import { Text, View } from "react-native";
import { styles } from "./styles";

export function DeliveryInformation({ delivery }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Delivery Information</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Building</Text>
        <Text style={styles.infoValue}>{delivery.building}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Room</Text>
        <Text style={styles.infoValue}>{delivery.room}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Courier</Text>
        <Text style={styles.infoValue}>
          {delivery.courierName || "Not assigned yet"}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Delivery Slot</Text>
        <Text style={styles.infoValue}>
          {delivery.deliverySlot.start} - {delivery.deliverySlot.end}
        </Text>
      </View>
    </View>
  );
}
