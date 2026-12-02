import { Text } from "react-native";
import { FilterForm } from "./FilterForm";
import { Header } from "./Header";
import { styles } from "./styles";

export function ListHeader({
  storeFilter,
  setStoreFilter,
  stores,
  statusFilter,
  setStatusFilter,
  filteredOrders,
}) {
  return (
    <>
      <Header />

      <FilterForm
        storeFilter={storeFilter}
        setStoreFilter={setStoreFilter}
        stores={stores}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        filteredOrders={filteredOrders}
      />

      <Text style={styles.sectionTitle}>Order History</Text>
    </>
  );
}
