import { Text } from "react-native";
import { styles } from "./styles";

export function FormHeader() {
  return (
    <>
      <Text style={styles.screenTitle}>Printing Service</Text>
      <Text style={styles.subtitle}>
        Upload your document and customize your printing preferences.
      </Text>
    </>
  );
}
