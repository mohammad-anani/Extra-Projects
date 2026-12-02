import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import { Alert, Image, Pressable, Text, View } from "react-native";

import { addToCart, clearCart } from "../../../../data/util/cartManager";
import { useUser } from "../../../../util/UserContext";
import { Extra } from "./Extra";
import { Size } from "./Size";
import { styles } from "./styles";

export default function ProductCard({ product, isStoreOpen, store }) {
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useUser();

  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]?.name);
  const [added, setAdded] = useState(false);

  const isOutOfStock = !product.stock;
  const cart = user.cart;

  useEffect(() => {
    if (!added) return;

    const timeout = setTimeout(() => {
      setAdded(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [added]);

  function feedbackAndReset() {
    setLoading(false);
    setQuantity(1);
    setSelectedExtras([]);
    setSelectedSize(product.sizes?.[0]?.name ?? null);
    setAdded(true);
  }

  function createCartItem(cart) {
    return addToCart(
      cart,
      product,
      store,
      quantity,
      selectedSize ?? product.sizes?.[0]?.name ?? null,
      selectedExtras,
    );
  }

  async function addProductToCart(cart) {
    const updatedCart = createCartItem(cart);

    await setUser({
      ...user,
      cart: updatedCart,
    });
    feedbackAndReset();
  }

  function onAdd() {
    setLoading(true);

    if (
      cart.store &&
      "id" in cart.store &&
      cart.store.id !== -1 &&
      cart.store.id !== product.storeId
    ) {
      Alert.alert(
        "Confirm",
        "Your cart contains products from another store. Clear it and add this product?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Yes",
            style: "destructive",
            onPress: () => addProductToCart(clearCart()),
          },
        ],
      );

      return;
    }

    addProductToCart(cart);
  }
  const buttonText = loading
    ? "Adding..."
    : added
      ? "Added to Cart!"
      : isOutOfStock
        ? "Out of Stock"
        : !isStoreOpen
          ? "Store Closed"
          : "Add to Cart";

  return (
    <View style={styles.card}>
      <View style={styles.productHeader}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.imagePath }}
            style={styles.productImage}
            resizeMode="cover"
          />

          {isOutOfStock && (
            <View style={styles.stockOverlay}>
              <Text style={styles.stockText}>Out of Stock</Text>
            </View>
          )}
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productCategory}>{product.category}</Text>

          <Text style={styles.basePrice}>
            ${Number(product.price).toFixed(2)}
          </Text>
        </View>
      </View>

      {!!product.sizes?.length && (
        <View style={styles.section}>
          <Text style={styles.sectionsTitle}>Choose a Size</Text>
          {product.sizes.map((size) => (
            <Size
              size={size}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              price={product.price}
              key={size.name}
            />
          ))}
        </View>
      )}

      {!!product.extras?.length && (
        <View style={styles.section}>
          <Text style={styles.sectionsTitle}>Extras</Text>
          {product.extras.map((extra) => (
            <Extra
              extra={extra}
              selectedExtras={selectedExtras}
              setSelectedExtras={setSelectedExtras}
              key={extra.name}
            />
          ))}
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.quantityContainer}>
          <Text style={styles.quantityLabel}>Quantity</Text>

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={quantity}
              onValueChange={(value) => setQuantity(Number(value))}
              style={styles.picker}
              enabled={!added}
            >
              {Array.from(
                { length: product.stock < 10 ? product.stock : 10 },
                (_, i) => i + 1,
              ).map((num) => (
                <Picker.Item key={num} label={String(num)} value={num} />
              ))}
            </Picker>
          </View>
        </View>

        <Pressable
          style={[
            styles.addButton,
            added && styles.addedButton,
            (isOutOfStock || !isStoreOpen) && styles.disabledButton,
          ]}
          disabled={loading || isOutOfStock || !isStoreOpen || added}
          onPress={onAdd}
        >
          <Text style={styles.addButtonText}>{buttonText}</Text>
        </Pressable>
      </View>
    </View>
  );
}
