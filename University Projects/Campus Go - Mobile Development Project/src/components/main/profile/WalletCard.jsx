import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./styles";

export function WalletCard({
  walletBalance,
  topUpAmount,
  setTopUpAmount,
  handleTopUp,
  topUpError,
  topUping,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Campus Wallet</Text>

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balance}>${Number(walletBalance).toFixed(2)}</Text>
      </View>

      <Text style={styles.label}>Top Up Wallet</Text>

      <View style={styles.topUpRow}>
        <TextInput
          style={styles.topUpInput}
          value={topUpAmount}
          onChangeText={setTopUpAmount}
          placeholder="Amount ($)"
          keyboardType="decimal-pad"
        />

        <Pressable style={styles.primaryButton} onPress={handleTopUp}>
          <Text style={styles.primaryButtonText}>
            {topUping ? "Saving..." : "Top Up"}
          </Text>
        </Pressable>
      </View>

      {topUpError ? <Text style={styles.error}>{topUpError}</Text> : null}

      <Text style={styles.helperText}>This is a simulated wallet top-up.</Text>
    </View>
  );
}
