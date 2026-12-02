import { createNativeStackNavigator } from "@react-navigation/native-stack";

import OrderDetails from "../pages/main/orders/OrderDetails";
import Orders from "../pages/main/orders/Orders";

const Stack = createNativeStackNavigator();

export default function OrdersNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Orders"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Orders"
        options={{ unmountOnBlur: true }}
        component={Orders}
      />

      <Stack.Screen
        name="OrderDetails"
        options={{ unmountOnBlur: true }}
        component={OrderDetails}
      />
    </Stack.Navigator>
  );
}
