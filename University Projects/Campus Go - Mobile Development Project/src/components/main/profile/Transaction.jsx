import { Text, View } from "react-native";
import { styles } from "./styles";

export function Transaction({ item }) {
  const isDeposit = item.amount > 0;

  return (
    <View style={styles.transaction}>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>{item.title}</Text>

        <Text style={styles.transactionDate}>
          {item.date
            ? new Date(item.date).toLocaleDateString()
            : "Date unavailable"}
        </Text>
      </View>

      <View style={styles.transactionAmountContainer}>
        <Text
          style={[
            styles.transactionAmount,
            { color: isDeposit ? "#269B62" : "#D9534F" },
          ]}
        >
          {isDeposit ? "+" : "-"}${Math.abs(item.amount).toFixed(2)}
        </Text>

        <Text style={styles.transactionStatus}>{item.status}</Text>
      </View>
    </View>
  );
}
