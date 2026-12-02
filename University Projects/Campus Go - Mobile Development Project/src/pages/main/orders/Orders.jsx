import { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyList } from "../../../components/main/orders/orders/EmptyList";
import { ListHeader } from "../../../components/main/orders/orders/ListHeader";
import OrderCard from "../../../components/main/orders/orders/OrderCard";
import { styles } from "../../../components/main/orders/orders/styles";
import { getAllStores } from "../../../data/jsonData/Store";
import useFetch from "../../../util/useFetch";
import { useUser } from "../../../util/UserContext";

export default function Orders({ navigation }) {
  const { user } = useUser();
  const orders = user.orders;
  const stores = useFetch(getAllStores) ?? [];

  const [storeFilter, setStoreFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = (orders ?? [])
    .filter(
      (order) =>
        (storeFilter === "All" ||
          String(order.storeId ?? order.store?.id) === storeFilter) &&
        (statusFilter === "All" || order.status === statusFilter),
    )
    .sort((a, b) => {
      if (!a.date || !b.date) return Boolean(b.date) - Boolean(a.date);
      return new Date(b.date) - new Date(a.date);
    });
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <OrderCard order={item} navigation={navigation} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <ListHeader
            storeFilter={storeFilter}
            setStoreFilter={setStoreFilter}
            stores={stores}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            filteredOrders={filteredOrders}
          />
        }
        ListEmptyComponent={<EmptyList />}
      />
    </SafeAreaView>
  );
}
