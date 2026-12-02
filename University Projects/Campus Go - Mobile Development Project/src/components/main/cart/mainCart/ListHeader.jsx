import { Text, View } from "react-native";
import { styles } from "./styles";

export function ListHeader({ cartItems, cartError }) {
  return (
    <>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <Text style={styles.headerSubtitle}>
          Review your items and complete your order.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Cart Items</Text>
        <Text style={styles.itemCount}>
          {cartItems?.length} {cartItems?.length === 1 ? "item" : "items"}
        </Text>
      </View>

      {cartError !== "" && <Text style={styles.errorText}>{cartError}</Text>}
    </>
  );
}
