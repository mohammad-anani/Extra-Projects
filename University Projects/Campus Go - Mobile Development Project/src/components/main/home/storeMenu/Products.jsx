import { ActivityIndicator, SectionList, Text, View } from "react-native";

import { colors } from "../../../../colors";
import { useUser } from "../../../../util/UserContext";
import ProductCard from "./ProductCard";
import { styles } from "./styles";

export default function Products({ products, isStoreOpen, store }) {
  const categories = [...new Set(products.map((product) => product.category))];

  const sections = categories
    .map((category) => ({
      title: category,
      data: products.filter((product) => product.category === category),
    }))
    .filter((section) => section.data?.length > 0);

  const { loading } = useUser();

  if (loading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color={colors.mainColor}
          style={styles.loadingSpinner}
        />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );

  return (
    <View style={styles.container2}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} isStoreOpen={isStoreOpen} store={store} />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.categoryTitle}>{section.title}</Text>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products available.</Text>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}
