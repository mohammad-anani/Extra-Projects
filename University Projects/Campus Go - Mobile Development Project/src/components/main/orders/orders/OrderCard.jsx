import { ChevronRight } from "lucide-react-native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { storeLogos } from "../../home/home/StoreCard";

const STATUS_COLORS = {
  Received: {
    background: "#E8F1FC",
    text: "#125EAA",
  },
  Preparing: {
    background: "#FFF4DF",
    text: "#A66A00",
  },
  "On the way": {
    background: "#EDE9FE",
    text: "#6D45B5",
  },
  Delivered: {
    background: "#E5F5EB",
    text: "#27834B",
  },
  Cancelled: {
    background: "#FCE8E8",
    text: "#C03939",
  },
};

export default function OrderCard({ order, navigation }) {
  const statusStyle = STATUS_COLORS[order.status] ?? {
    background: "#EEEEEE",
    text: "#666666",
  };

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => navigation.navigate("OrderDetails", { state: order })}
    >
      <View style={styles.topRow}>
        <View style={styles.storeInfo}>
          <View style={styles.storeIcon}>
            <Image
              source={storeLogos[order.store?.logoPath]}
              style={styles.storeImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.storeDetails}>
            <Text style={styles.storeName} numberOfLines={1}>
              {order.store?.name ?? "Unknown Store"}
            </Text>
            <Text style={styles.date}>
              {order.date
                ? new Date(order.date).toLocaleDateString()
                : "Date unavailable"}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: statusStyle.background },
          ]}
        >
          <Text style={[styles.statusText, { color: statusStyle.text }]}>
            {order.status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.totalLabel}>Order Total</Text>
          <Text style={styles.total}>
            ${Number(order.payment?.total ?? 0).toFixed(2)}
          </Text>
        </View>

        <View style={styles.detailsLink}>
          <Text style={styles.detailsText}>View Details</Text>
          <ChevronRight size={17} color="#125EAA" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    padding: 14,
    marginBottom: 11,
  },
  pressed: {
    opacity: 0.8,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  storeImage: {
    width: 30,
    height: 30,
  },
  storeInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },
  storeIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    backgroundColor: "#EAF2FC",
    alignItems: "center",
    justifyContent: "center",
  },
  storeDetails: {
    flex: 1,
  },
  storeName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222222",
  },
  date: {
    fontSize: 11,
    color: "#888888",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 12,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 11,
    color: "#888888",
  },
  total: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
    marginTop: 3,
  },
  detailsLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  detailsText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#125EAA",
  },
});
