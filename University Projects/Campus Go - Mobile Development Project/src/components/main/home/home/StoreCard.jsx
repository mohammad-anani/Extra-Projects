import { Image, Pressable, Text, View } from "react-native";

import { getIsOpen } from "../../../../data/jsonData/Store";
import { styles } from "./styles";

export const storeLogos = {
  "cafeteria.png": require("../../../../../assets/stores/cafeteria.png"),
  "coffee-corner.png": require("../../../../../assets/stores/coffee-corner.png"),
  "bookstore.png": require("../../../../../assets/stores/bookstore.png"),
  "stationery.png": require("../../../../../assets/stores/stationery.png"),
  "printing-office.png": require("../../../../../assets/stores/printing-office.png"),
};

export default function StoreCard({ store, onStoreClick }) {
  const isOpen = getIsOpen(store);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onStoreClick(store)}
    >
      <View style={styles.imageContainer}>
        <Image
          source={storeLogos[store.logoPath]}
          style={styles.logo}
          resizeMode="contain"
        />

        <View
          style={[
            styles.statusBadge,
            isOpen ? styles.openBadge : styles.closedBadge,
          ]}
        >
          <Text style={styles.statusText}>{isOpen ? "Open" : "Closed"}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {store.name}
        </Text>

        <Text style={styles.category} numberOfLines={1}>
          {store.category}
        </Text>

        <Text style={styles.preparationTime}>
          {store.averagePreparationTime} min preparation
        </Text>
      </View>
    </Pressable>
  );
}
