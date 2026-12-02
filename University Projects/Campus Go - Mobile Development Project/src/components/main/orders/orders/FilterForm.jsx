import { Picker } from "@react-native-picker/picker";
import { Text, View } from "react-native";

import { styles } from "./styles";

const STATUSES = [
  "Received",
  "Preparing",
  "On the way",
  "Delivered",
  "Cancelled",
];

export function FilterForm({
  storeFilter,
  setStoreFilter,
  stores,
  statusFilter,
  setStatusFilter,
  filteredOrders,
}) {
  return (
    <View style={styles.filterCard}>
      <Text style={styles.filterTitle}>Filter Orders</Text>

      <Text style={styles.inputLabel}>Store</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={storeFilter}
          onValueChange={setStoreFilter}
          style={styles.picker}
        >
          <Picker.Item label="All stores" value="All" />

          {stores.map((store) => (
            <Picker.Item
              key={store.id}
              label={store.name}
              value={String(store.id)}
            />
          ))}
        </Picker>
      </View>

      <Text style={styles.inputLabel}>Status</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={statusFilter}
          onValueChange={setStatusFilter}
          style={styles.picker}
        >
          <Picker.Item label="All statuses" value="All" />

          {STATUSES.map((status) => (
            <Picker.Item key={status} label={status} value={status} />
          ))}
        </Picker>
      </View>

      <Text style={styles.resultsText}>
        {filteredOrders?.length}{" "}
        {filteredOrders?.length === 1 ? "order" : "orders"} found
      </Text>
    </View>
  );
}
