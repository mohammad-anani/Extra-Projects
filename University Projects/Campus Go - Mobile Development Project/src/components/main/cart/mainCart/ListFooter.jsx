import { Pressable, Text } from "react-native";
import { DeliveryForm } from "./DeliveryForm";
import { OrderSummary } from "./OrderSummary";
import { PaymentForm } from "./PaymentForm";
import { styles } from "./styles";

export function ListFooter({
  subtotal,
  deliveryFee,
  total,
  building,
  setBuilding,
  setBuildingError,
  buildings,
  buildingError,
  room,
  setRoom,
  setRoomError,
  roomError,
  deliverySlotId,
  setDeliverySlotId,
  setDeliverySlotError,
  availableSlots,
  deliverySlotError,
  paymentMethod,
  setPaymentMethod,
  setPaymentError,
  user,
  paymentError,
  checkoutError,
  cartItems,
  checkingOut,
  handleCheckout,
}) {
  return (
    <>
      <OrderSummary
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
      />

      <DeliveryForm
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
      />

      <PaymentForm
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        setPaymentError={setPaymentError}
        user={user}
        paymentError={paymentError}
      />

      {checkoutError !== "" && (
        <Text style={styles.errorText}>{checkoutError}</Text>
      )}

      <Pressable
        style={[
          styles.checkoutButton,
          cartItems?.length === 0 && styles.disabledButton,
        ]}
        onPress={handleCheckout}
        disabled={cartItems?.length === 0}
      >
        <Text style={styles.checkoutButtonText}>
          {checkingOut ? "Ordering..." : "Confirm Order"}
        </Text>
      </Pressable>

      <Text style={styles.footerNote}>
        Please review your order details before confirming.
      </Text>
    </>
  );
}
