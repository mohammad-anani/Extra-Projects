import { useRoute } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { Alert, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Actions } from "../../../components/main/orders/orderDetails/Actions";
import { DeliveryInformation } from "../../../components/main/orders/orderDetails/DeliveryInformation";
import { Feedback } from "../../../components/main/orders/orderDetails/Feedback";
import { GiveFeedback } from "../../../components/main/orders/orderDetails/GiveFeedback";
import { Header } from "../../../components/main/orders/orderDetails/Header";
import { OrderItems } from "../../../components/main/orders/orderDetails/OrderItems";
import { OrderStatus } from "../../../components/main/orders/orderDetails/OrderStatus";
import { PaymentInfo } from "../../../components/main/orders/orderDetails/PaymentInfo";
import { styles } from "../../../components/main/orders/orderDetails/styles";
import { useUser } from "../../../util/UserContext";

const STATUSES = [
  "Received",
  "Preparing",
  "On the way",
  "Delivered",
  "Cancelled",
];

const STEPS = STATUSES.filter((s) => s !== "Cancelled");
const STEP_MS = 6000;
const PRINTING_STORE_ID = 5;

export default function OrderDetails({ navigation }) {
  const { user, setUser } = useUser();

  const {
    params: { state: initialOrder },
  } = useRoute();

  const order = user.orders.find((o) => o.id === initialOrder.id);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingRating, setSubmittingRating] = useState(false);

  const statusRef = useRef(order?.status);
  // eslint-disable-next-line react-hooks/refs
  statusRef.current = order?.status;

  // Simulate order progress.
  useEffect(() => {
    const index = STEPS.indexOf(order?.status);

    // Stop when cancelled or delivered.
    if (index === -1 || index === STEPS?.length - 1) return;

    const next = STEPS[index + 1];

    const timer = setTimeout(async () => {
      if (statusRef.current !== STEPS[index]) return;

      await setUser({
        ...user,
        orders: user.orders.map((o) =>
          o.id === order.id ? { ...o, status: next } : o,
        ),
      });
    }, STEP_MS);

    return () => clearTimeout(timer);
  }, [order.id, order?.status, setUser, user]);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>Order not found.</Text>
      </SafeAreaView>
    );
  }

  const { delivery, payment, feedback } = order;
  const isPrintingOrder = order.store?.id === PRINTING_STORE_ID;
  const currentIndex = STEPS.indexOf(order.status);
  const isCancelled = order.status === "Cancelled";
  const isDelivered = order.status === "Delivered";
  const canCancel = order.status === "Received";
  const canRate = isDelivered && (feedback?.rating ?? 0) === 0;
  const canReorder = isDelivered || isCancelled;

  // Always return to the Orders page.
  function goToOrders() {
    navigation.navigate("Main", {
      screen: "OrderTab",
      params: {
        screen: "Orders",
      },
      initial: true,
    });
  }

  async function onCancel() {
    if (statusRef.current !== "Received") {
      Alert.alert("Too late", "The order is already being prepared.");
      return;
    }

    Alert.alert("Cancel Order", "Are you sure you want to cancel this order?", [
      {
        text: "Keep Order",
        style: "cancel",
      },
      {
        text: "Cancel Order",
        style: "destructive",
        onPress: async () => {
          if (statusRef.current !== "Received") {
            Alert.alert("Too late", "The order is already being prepared.");
            return;
          }

          await setUser({
            ...user,
            wallet:
              order.payment?.paymentMethod === "wallet"
                ? user.wallet + order.payment.total
                : user.wallet,
            orders: user.orders.map((o) =>
              o.id === order.id ? { ...o, status: "Cancelled" } : o,
            ),
          });
        },
      },
    ]);
  }

  async function onRate() {
    if (submittingRating) return;

    setSubmittingRating(true);

    await setUser({
      ...user,
      orders: user.orders.map((o) =>
        o.id === order.id
          ? { ...o, feedback: { rating, comment: comment.trim() } }
          : o,
      ),
    });
  }

  async function onReorder() {
    if (isPrintingOrder) {
      await setUser({
        ...user,
        printingCart: { items: order.items },
      });

      navigation.navigate("Main", {
        screen: "CartTab",
        params: {
          screen: "PrintingCart",
        },
        initial: false,
      });
    } else {
      await setUser({
        ...user,
        cart: { store: order.store, items: order.items },
      });

      navigation.navigate("Main", {
        screen: "CartTab",
        params: {
          screen: "Cart",
        },
        initial: true,
      });
    }
  }

  function stepLabel(step) {
    if (step === "Delivered") {
      return `Delivered to ${delivery.building}, Room ${delivery.room}`;
    }

    return step;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header goToOrders={goToOrders} order={order} />

        <OrderStatus
          isCancelled={isCancelled}
          isDelivered={isDelivered}
          delivery={delivery}
          currentIndex={currentIndex}
          stepLabel={stepLabel}
        />

        <DeliveryInformation delivery={delivery} />

        <OrderItems isPrintingOrder={isPrintingOrder} order={order} />

        <PaymentInfo payment={payment} />

        {(feedback?.rating ?? 0) > 0 && <Feedback feedback={feedback} />}

        {canRate && (
          <GiveFeedback
            setRating={setRating}
            rating={rating}
            comment={comment}
            setComment={setComment}
            submittingRating={submittingRating}
            onRate={onRate}
          />
        )}

        {(canCancel || canReorder) && (
          <Actions
            canCancel={canCancel}
            onCancel={onCancel}
            canReorder={canReorder}
            onReorder={onReorder}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
