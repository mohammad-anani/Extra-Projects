import { Text, View } from "react-native";
import { styles } from "./styles";

export function TransactionsHeader() {
  return (
    <View style={styles.transactionsHeader}>
      <Text style={styles.cardTitle}>Wallet Transactions</Text>

      <Text style={styles.transactionsSubtitle}>
        Wallet top-ups and orders paid using your Campus Wallet
      </Text>
    </View>
  );
}
