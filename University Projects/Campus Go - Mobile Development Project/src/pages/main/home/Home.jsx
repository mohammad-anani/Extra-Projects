import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Banner } from "../../../components/main/home/home/Banner";
import { Header } from "../../../components/main/home/home/Header";
import Stores from "../../../components/main/home/home/Stores";
import { StoresListHeader } from "../../../components/main/home/home/StoresListHeader";
import { styles } from "../../../components/main/home/home/styles";
import {
  getAllStoreCategories,
  getNextDeliverySlot,
} from "../../../data/jsonData/StaticStrings";
import { getAllStores } from "../../../data/jsonData/Store";
import useFetch from "../../../util/useFetch";
import { useUser } from "../../../util/UserContext";

export default function Home({ navigation }) {
  const { user } = useUser();

  const stores = useFetch(getAllStores);
  const nextBreak = useFetch(getNextDeliverySlot);
  const categories = ["All", ...useFetch(getAllStoreCategories)];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredStores = stores.filter((store) => {
    const matchesName = store.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || store.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  function onStoreClick(store) {
    if (store.id === 5) {
      navigation.navigate("PrintingService", { state: store });
    } else {
      navigation.navigate("StoreMenu", { state: store });
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <Header name={user.name} />
      <Banner wallet={user.wallet} nextBreak={nextBreak} />
      <StoresListHeader
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
      />
      <Stores stores={filteredStores} onStoreClick={onStoreClick} />
    </SafeAreaView>
  );
}
