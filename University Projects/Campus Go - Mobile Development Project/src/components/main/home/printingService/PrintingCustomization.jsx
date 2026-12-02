import { Picker } from "@react-native-picker/picker";
import { Text, TextInput, View } from "react-native";
import { styles } from "./styles";

export function PrintingCustomization({
  pages,
  setPages,
  setPagesError,
  pagesError,
  copies,
  setCopies,
  setCopiesError,
  copiesError,
  printColor,
  setPrintColor,
  sides,
  setSides,
  binding,
  setBinding,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Printing Details</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Number of Pages</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={pages}
          onChangeText={(value) => {
            setPages(value.replace(/[^0-9]/g, ""));
            setPagesError("");
          }}
          placeholder="Number of pages"
        />
        {pagesError ? <Text style={styles.error}>{pagesError}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Number of Copies</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={copies}
          onChangeText={(value) => {
            setCopies(value.replace(/[^0-9]/g, ""));
            setCopiesError("");
          }}
          placeholder="Number of copies"
        />
        {copiesError ? <Text style={styles.error}>{copiesError}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Print Color</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={printColor} onValueChange={setPrintColor}>
            <Picker.Item label="Black & White ($0.05/page)" value="bw" />
            <Picker.Item label="Color ($0.25/page)" value="color" />
          </Picker>
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Printing Sides</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={sides} onValueChange={setSides}>
            <Picker.Item label="Single-sided" value="single" />
            <Picker.Item label="Double-sided" value="double" />
          </Picker>
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Binding</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={binding} onValueChange={setBinding}>
            <Picker.Item label="None" value="none" />
            <Picker.Item label="Staple" value="staple" />
            <Picker.Item label="Spiral (+$1.50 per copy)" value="spiral" />
          </Picker>
        </View>
      </View>
    </View>
  );
}
