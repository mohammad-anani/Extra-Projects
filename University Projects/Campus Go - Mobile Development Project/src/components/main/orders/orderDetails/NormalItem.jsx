import { Text } from "react-native";
import { styles } from "./styles";

export function NormalItem({ item }) {
  return (
    <>
      <Text style={styles.itemName}>
        {item.quantity}x {item.product.name}
      </Text>

      {!!item.size && <Text style={styles.itemDetail}>Size: {item.size}</Text>}

      {!!item.extras?.length && (
        <Text style={styles.itemDetail}>
          Extras:{" "}
          {item.extras
            .map((extra) => (typeof extra === "string" ? extra : extra.name))
            .join(", ")}
        </Text>
      )}
    </>
  );
}
