import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function Size({ size, selectedSize, setSelectedSize, price }) {
  const isSelected = selectedSize === size.name;

  return (
    <Pressable
      key={size.name}
      onPress={() => setSelectedSize(size.name)}
      style={[styles.option, isSelected && styles.selectedOption]}
    >
      <View style={[styles.radio, isSelected && styles.radioSelected]}>
        {isSelected && <View style={styles.radioInner} />}
      </View>

      <Text style={styles.optionText}>{size.name}</Text>

      <Text style={styles.optionPrice}>
        ${(Number(price) + Number(size.price ?? 0)).toFixed(2)}
      </Text>
    </Pressable>
  );
}
