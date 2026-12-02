import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function Header({ goToOrders, order }) {
  return (
    <View style={styles.header}>
      <Pressable style={styles.backButton} onPress={goToOrders} hitSlop={8}>
        <Text style={styles.backButtonText}>‹ Back to Orders</Text>
      </Pressable>

      <Text style={styles.title}>Order Details</Text>
      <Text style={styles.orderNumber}>Order #{order.id}</Text>
      <Text style={styles.storeName}>{order.store?.name}</Text>
    </View>
  );
}
