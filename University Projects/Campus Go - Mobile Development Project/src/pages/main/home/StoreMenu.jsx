import { useRoute } from "@react-navigation/native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../../components/main/home/storeMenu/Header";
import { ProductListHeader } from "../../../components/main/home/storeMenu/ProductListHeader";
import Products from "../../../components/main/home/storeMenu/Products";
import { StoreDetails } from "../../../components/main/home/storeMenu/StoreDetails";
import { styles } from "../../../components/main/home/storeMenu/styles";
import { getStoreProducts } from "../../../data/jsonData/Product";
import { getIsOpen } from "../../../data/jsonData/Store";
import useFetch from "../../../util/useFetch";

export default function StoreMenu({ navigation }) {
  const {
    params: { state: store },
  } = useRoute();

  const isOpen = getIsOpen(store);
  const products = useFetch(getStoreProducts, [store.id]);

  function goToHome() {
    navigation.navigate("Main", {
      screen: "HomeTab",
      params: {
        screen: "Home",
      },
      initial: true,
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <Header goToHome={goToHome} />

      <StoreDetails store={store} isOpen={isOpen} />

      <ProductListHeader products={products} />

      <Products products={products} isStoreOpen={isOpen} store={store} />
    </SafeAreaView>
  );
}
