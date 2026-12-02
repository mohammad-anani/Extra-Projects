import { Image, Text, View } from "react-native";
import { storeLogos } from "../home/StoreCard";
import { styles } from "./styles";

export function StoreDetails({ store, isOpen }) {
  return (
    <View style={styles.storeCard}>
      <View style={styles.logoContainer}>
        <Image
          source={storeLogos[store.logoPath]}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.storeInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.storeName}>{store.name}</Text>

          <View
            style={[
              styles.statusBadge,
              isOpen ? styles.openBadge : styles.closedBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isOpen ? styles.openText : styles.closedText,
              ]}
            >
              {isOpen ? "Open" : "Closed"}
            </Text>
          </View>
        </View>

        <Text style={styles.category}>{store.category}</Text>

        <Text style={styles.preparationTime}>
          Average preparation time: {store.averagePreparationTime} min
        </Text>
      </View>
    </View>
  );
}
