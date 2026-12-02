import { Picker } from "@react-native-picker/picker";
import { Text, TextInput, View } from "react-native";
import { styles } from "./styles";

export function StoresListHeader({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  categories,
}) {
  return (
    <>
      <View style={styles.storesHeader}>
        <Text style={styles.sectionTitle}>Explore Stores</Text>
      </View>
      <View style={styles.filters}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search stores..."
          placeholderTextColor="#888888"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          clearButtonMode="while-editing"
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCategory}
            onValueChange={setSelectedCategory}
            style={styles.picker}
          >
            {categories.map((category) => (
              <Picker.Item
                key={category}
                label={category === "All" ? "All" : category}
                value={category}
              />
            ))}
          </Picker>
        </View>
      </View>
    </>
  );
}
