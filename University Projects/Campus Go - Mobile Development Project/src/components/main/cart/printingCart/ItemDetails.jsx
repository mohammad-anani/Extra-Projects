import { Text, View } from "react-native";
import { styles } from "./styles";

export function ItemDetails({ item, itemTotal }) {
  return (
    <View style={styles.itemDetails}>
      <Text style={styles.itemName} numberOfLines={2}>
        {item.documentName}
      </Text>

      <Text style={styles.itemOption}>Pages: {item.pages}</Text>

      <Text style={styles.itemOption}>
        Color: {item.printColor === "bw" ? "Black & White" : "Color"}
      </Text>

      <Text style={styles.itemOption}>Sides: {item.sides}</Text>

      <Text style={styles.itemOption}>Binding: {item.binding}</Text>

      <Text style={styles.itemOption}>Copies: {item.copies}</Text>

      <Text style={styles.itemTotal}>${itemTotal.toFixed(2)}</Text>
    </View>
  );
}
