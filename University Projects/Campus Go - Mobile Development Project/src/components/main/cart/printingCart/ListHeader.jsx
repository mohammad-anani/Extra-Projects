import { Text, View } from "react-native";
import { styles } from "./styles";

export function ListHeader({ printingItems, cartError }) {
  return (
    <>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Printing Cart</Text>
        <Text style={styles.headerSubtitle}>
          Review your documents and complete your order.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Documents</Text>
        <Text style={styles.itemCount}>
          {printingItems?.length}{" "}
          {printingItems?.length === 1 ? "document" : "documents"}
        </Text>
      </View>

      {cartError !== "" && <Text style={styles.errorText}>{cartError}</Text>}
    </>
  );
}
