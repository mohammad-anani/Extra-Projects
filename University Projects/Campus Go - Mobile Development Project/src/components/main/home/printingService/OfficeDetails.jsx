import { ImageBackground, Text, View } from "react-native";
import { styles } from "../../cart/printingCart/styles";
import { storeLogos } from "../home/StoreCard";

export function OfficeDetails({ office, isOpen }) {
  return (
    <View style={styles.officeCard}>
      <ImageBackground
        source={storeLogos[office.logoPath]}
        style={styles.officeImage}
        imageStyle={styles.officeImageStyle}
        resizeMode="contain"
      >
        <View
          style={[
            styles.statusBadge,
            isOpen ? styles.openBadge : styles.closedBadge,
          ]}
        >
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isOpen ? "#269B62" : "#D9534F" },
            ]}
          />
          <Text
            style={[
              styles.statusText,
              { color: isOpen ? "#217B50" : "#C13F3B" },
            ]}
          >
            {isOpen ? "Open" : "Closed"}
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.officeInfo}>
        <Text style={styles.officeName}>{office.name}</Text>
        <Text style={styles.officeCategory}>{office.category}</Text>
        <Text style={styles.preparationTime}>
          Preparation time: {office.averagePreparationTime} minutes
        </Text>
      </View>
    </View>
  );
}
