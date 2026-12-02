import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { colors } from "../../../../colors";
import { useUser } from "../../../../util/UserContext";
import StoreCard from "./StoreCard";
import { styles } from "./styles";

export default function Stores({ stores, onStoreClick }) {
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
      <FlatList
        data={stores}
        key="two-columns"
        style={styles.list}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <StoreCard store={item} onStoreClick={onStoreClick} />
          </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No stores found.</Text>
        }
      />
    </View>
  );
}
