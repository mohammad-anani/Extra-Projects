import { Text, View } from "react-native";
import { useUser } from "../../../../util/UserContext";
import { styles } from "./styles";

export function Banner({ wallet, nextBreak }) {
  const { loading } = useUser();
  return (
    <View style={styles.dashboard}>
      <View style={styles.walletCard}>
        <Text style={styles.cardLabel}>Wallet Balance</Text>
        <Text style={styles.walletAmount}>${Number(wallet).toFixed(2)}</Text>
      </View>

      <View style={styles.breakCard}>
        <Text style={styles.cardLabel}>Next Break</Text>
        <Text style={styles.breakTime}>
          {loading ? (
            "Loading..."
          ) : nextBreak ? (
            nextBreak.start + " - " + nextBreak.end
          ) : (
            <>No Available Slots</>
          )}
        </Text>
      </View>
    </View>
  );
}
