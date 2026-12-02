import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function Extra({ extra, selectedExtras, setSelectedExtras }) {
  const isSelected = selectedExtras.includes(extra.name);

  return (
    <Pressable
      key={extra.name}
      onPress={() => {
        setSelectedExtras((prev) =>
          isSelected
            ? prev.filter((name) => name !== extra.name)
            : [...prev, extra.name],
        );
      }}
      style={[styles.option, isSelected && styles.selectedOption]}
    >
      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
        {isSelected && <Text style={styles.checkmark}>✓</Text>}
      </View>

      <Text style={styles.optionText}>{extra.name}</Text>

      <Text style={styles.optionPrice}>+${Number(extra.price).toFixed(2)}</Text>
    </Pressable>
  );
}
