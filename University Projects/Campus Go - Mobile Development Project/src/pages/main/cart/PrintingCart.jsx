import { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ListFooter } from "../../../components/main/cart/mainCart/ListFooter";
import { EmptyList } from "../../../components/main/cart/printingCart/EmptyList";
import { ListHeader } from "../../../components/main/cart/printingCart/ListHeader";
import { PrintingCartItem } from "../../../components/main/cart/printingCart/PrintingCartItem";
import { styles } from "../../../components/main/cart/printingCart/styles";
import {
  getAllBuildings,
  getAvailableDeliverySlots,
  getRandomCourier,
} from "../../../data/jsonData/StaticStrings";
import { getStoreByID } from "../../../data/jsonData/Store";
import { increment } from "../../../data/util/asyncStorageManager";
import {
  clearPrintingCart,
  getPrintingItemPrice,
  removeFromPrintingCart,
} from "../../../data/util/cartManager";
import useFetch from "../../../util/useFetch";
import { useUser } from "../../../util/UserContext";

export default function PrintingCart({ navigation }) {
  const [checkingOut, setCheckingOut] = useState(false);
  const [removing, setRemoving] = useState(false);

  const { user, setUser } = useUser();
  const cart = user.printingCart;
  const printingItems = cart.items ?? [];

  const buildings = useFetch(getAllBuildings) ?? [];
  const printingOffice = useFetch(getStoreByID, [5]);

  const availableSlots =
    useFetch(getAvailableDeliverySlots, [
      printingOffice?.averagePreparationTime,
    ]) ?? [];

  const randomCourier = useFetch(getRandomCourier);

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

  const subtotal = printingItems.reduce(
    (total, item) => total + getPrintingItemPrice(item),
    0,
  );

  const deliveryFee = subtotal > 10 ? 0 : 0.5;
  const total = subtotal + deliveryFee;

  async function removeItem(item) {
    setRemoving(true);
    const updatedCart = removeFromPrintingCart(cart, item.documentName);

    await setUser({ ...user, printingCart: updatedCart });
    setRemoving(false);
  }

  function validateCheckout() {
    let isValid = true;

    setCartError("");
    setBuildingError("");
    setRoomError("");
    setDeliverySlotError("");
    setPaymentError("");
    setCheckoutError("");

    if ((printingItems?.length ?? 0) === 0) {
      setCartError("Your printing cart is empty.");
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

    const foundSlot = availableSlots.find(
      (slot) => String(slot.id) === String(deliverySlotId),
    );

    const { disabled, ...selectedSlot } = foundSlot;

    const order = {
      id: await increment("orders"),
      date: new Date().toISOString(),
      store: printingOffice,
      status: "Received",
      delivery: {
        building,
        room: room.trim(),
        deliverySlot: selectedSlot,
        courierName: randomCourier,
      },
      items: printingItems,
      payment: {
        total,
        paymentMethod,
      },
    };

    await setUser({
      ...user,
      orders: [...user.orders, order],
      wallet: paymentMethod === "wallet" ? user.wallet - total : user.wallet,
      printingCart: clearPrintingCart(cart),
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
        data={printingItems}
        keyExtractor={(item) => item.documentName}
        renderItem={({ item }) => (
          <PrintingCartItem
            item={item}
            removeItem={removeItem}
            removing={removing}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <ListHeader printingItems={printingItems} cartError={cartError} />
        }
        ListEmptyComponent={<EmptyList />}
        ListFooterComponent={
          (printingItems?.length ?? 0) > 0 && (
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
              printingItems={printingItems}
              handleCheckout={handleCheckout}
              checkingOut={checkingOut}
            />
          )
        }
      />
    </SafeAreaView>
  );
}
