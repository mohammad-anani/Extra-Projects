import { Picker } from "@react-native-picker/picker";
import { Text, View } from "react-native";
import { styles } from "./styles";

export function PaymentForm({
  paymentMethod,
  setPaymentMethod,
  setPaymentError,
  user,
  paymentError,
}) {
  return (
    <View style={styles.formCard}>
      <Text style={styles.sectionTitle}>Payment Method</Text>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={paymentMethod}
          onValueChange={(value) => {
            setPaymentMethod(value);
            setPaymentError("");
          }}
          style={styles.picker}
        >
          <Picker.Item label="Campus Wallet" value="wallet" />
          <Picker.Item label="Cash on Delivery" value="cash" />
        </Picker>
      </View>

      <View style={styles.walletInfo}>
        <Text style={styles.walletLabel}>Wallet Balance</Text>
        <Text style={styles.walletValue}>
          ${Number(user.wallet).toFixed(2)}
        </Text>
      </View>

      {paymentError !== "" && (
        <Text style={styles.errorText}>{paymentError}</Text>
      )}
    </View>
  );
}
