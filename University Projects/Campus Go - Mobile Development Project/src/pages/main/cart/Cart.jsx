import { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  getAllBuildings,
  getAvailableDeliverySlots,
  getRandomCourier,
} from "../../../data/jsonData/StaticStrings";
import {
  clearCart,
  getItemUnitPrice,
  removeFromCart,
} from "../../../data/util/cartManager";
import useFetch from "../../../util/useFetch";

import { CartItem } from "../../../components/main/cart/mainCart/CartItem";
import { EmptyList } from "../../../components/main/cart/mainCart/EmptyList";
import { ListFooter } from "../../../components/main/cart/mainCart/ListFooter";
import { ListHeader } from "../../../components/main/cart/mainCart/ListHeader";
import { styles } from "../../../components/main/cart/mainCart/styles";
import { reduceStocks } from "../../../data/jsonData/Product";
import { increment } from "../../../data/util/asyncStorageManager";
import { useUser } from "../../../util/UserContext";

export default function Cart({ navigation }) {
  const { user, setUser } = useUser();
  const [checkingOut, setCheckingOut] = useState(false);

  const cart = user.cart;
  const cartItems = cart.items ?? [];

  const buildings = useFetch(getAllBuildings);
  const store = cart.store;

  const availableSlots = useFetch(getAvailableDeliverySlots, [
    store?.averagePreparationTime,
  ]);

  const randomCourier = useFetch(getRandomCourier);

  const subtotal = cartItems.reduce(
    (total, item) => total + getItemUnitPrice(item) * item.quantity,
    0,
  );

  const [building, setBuilding] = useState(null);
  const [room, setRoom] = useState("");
  const [deliverySlotId, setDeliverySlotId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("wallet");

  const [buildingError, setBuildingError] = useState("");
  const [roomError, setRoomError] = useState("");
  const [deliverySlotError, setDeliverySlotError] = useState("");
  const [cartError, setCartError] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [checkoutError, setCheckoutError] = useState("");

  const deliveryFee = subtotal > 10 ? 0 : 0.5;
  const total = subtotal + deliveryFee;

  async function updateQuantity(item, newQuantity) {
    if (newQuantity < 1) return;

    await setUser({
      ...user,
      cart: {
        ...user.cart,
        items: user.cart.items.map((cartItem) =>
          cartItem.configurationKey === item.configurationKey
            ? { ...cartItem, quantity: newQuantity }
            : cartItem,
        ),
      },
    });
  }

  async function removeItem(item) {
    const updatedCart = removeFromCart(
      cart,
      item.product.id,
      item.size,
      item.extras,
    );

    await setUser({ ...user, cart: updatedCart });
  }

  function validateCheckout() {
    let isValid = true;

    setCartError("");
    setBuildingError("");
    setRoomError("");
    setDeliverySlotError("");
    setPaymentError("");
    setCheckoutError("");

    if (cartItems?.length === 0) {
      setCartError("Your cart is empty.");
      isValid = false;
    }

    if (subtotal < 2) {
      setCartError("Minimum order amount is $2.");
      isValid = false;
    }

    if (!building) {
      setBuildingError("Please select a building.");
      isValid = false;
    }

    if (!room.trim()) {
      setRoomError("Please enter your room number.");
      isValid = false;
    }

    const selectedSlot = availableSlots.find(
      (slot) => String(slot.id) === String(deliverySlotId),
    );

    if (!selectedSlot) {
      setDeliverySlotError("Please select a delivery time.");
      isValid = false;
    } else if (selectedSlot.disabled) {
      setDeliverySlotError("This delivery slot is unavailable.");
      isValid = false;
    }

    if (paymentMethod === "wallet" && Number(user.wallet) < total) {
      setPaymentError("Your wallet balance is insufficient.");
      isValid = false;
    }

    return isValid;
  }

  async function handleCheckout() {
    setCheckingOut(true);
    if (!validateCheckout()) {
      setCheckingOut(false);
      return;
    }

    const selectedSlot = availableSlots.find(
      (slot) => String(slot.id) === String(deliverySlotId),
    );

    const { disabled, ...deliverySlot } = selectedSlot;

    const order = {
      id: await increment("orders"),
      store,
      date: new Date().toISOString(),
      delivery: {
        building,
        room: room.trim(),
        deliverySlot,
        courierName: randomCourier,
      },
      status: "Received",
      items: cartItems,
      payment: {
        total,
        paymentMethod,
      },
    };

    await reduceStocks(
      cartItems.map((c) => ({ id: c.id, quantity: c.quantity })),
    );

    await setUser({
      ...user,
      orders: [...user.orders, order],
      wallet: paymentMethod === "wallet" ? user.wallet - total : user.wallet,
      cart: clearCart(cart),
    });
    setCheckingOut(false);

    navigation.navigate("Main", {
      screen: "OrderTab",
      params: {
        screen: "OrderDetails",
        params: { state: order },
        initial: false,
      },
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.configurationKey}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <ListHeader cartItems={cartItems} cartError={cartError} />
        }
        ListEmptyComponent={<EmptyList />}
        ListFooterComponent={
          cartItems?.length > 0 && (
            <ListFooter
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              total={total}
              building={building}
              setBuilding={setBuilding}
              setBuildingError={setBuildingError}
              buildings={buildings}
              buildingError={buildingError}
              room={room}
              setRoom={setRoom}
              setRoomError={setRoomError}
              roomError={roomError}
              deliverySlotId={deliverySlotId}
              setDeliverySlotId={setDeliverySlotId}
              setDeliverySlotError={setDeliverySlotError}
              availableSlots={availableSlots}
              deliverySlotError={deliverySlotError}
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              setPaymentError={setPaymentError}
              user={user}
              paymentError={paymentError}
              checkoutError={checkoutError}
              cartItems={cartItems}
              handleCheckout={handleCheckout}
              checkingOut={checkingOut}
            />
          )
        }
      />
    </SafeAreaView>
  );
}
