import { Text } from "react-native";
import { styles } from "./styles";

export function PrintingItem({ item }) {
  return (
    <>
      <Text style={styles.itemName}>{item.documentName}</Text>

      <Text style={styles.itemDetail}>
        {item.pages} pages · {item.copies} copies
      </Text>

      <Text style={styles.itemDetail}>
        {item.printColor === "bw" ? "Black & White" : "Color"} · {item.sides} ·{" "}
        {item.binding}
      </Text>
    </>
  );
}
