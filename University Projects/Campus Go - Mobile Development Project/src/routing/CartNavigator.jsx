import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Printer, ShoppingCart } from "lucide-react-native";

import { colors } from "../colors";
import Cart from "../pages/main/cart/Cart";
import PrintingCart from "../pages/main/cart/PrintingCart";
import { useUser } from "../util/UserContext";

const Tab = createBottomTabNavigator();

const badgeStyle = {
  backgroundColor: colors.mainColor,
  color: "#FFFFFF",
  fontSize: 11,
  fontWeight: "700",
};

export default function CartNavigator() {
  const { user } = useUser();

  const cartCount = user?.cart?.items?.length ?? 0;
  const printingCount = user?.printingCart?.items?.length ?? 0;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.mainColor,
        tabBarInactiveTintColor: "#888888",
        tabBarStyle: {
          height: 62,
          paddingBottom: 6,
          paddingTop: 6,
          borderTopColor: "#E2E2E2",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
        tabBarBadgeStyle: badgeStyle,
      }}
    >
      <Tab.Screen
        name="Cart"
        options={{
          unmountOnBlur: true,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <ShoppingCart color={color} size={size} />
          ),
        }}
        component={Cart}
      />

      <Tab.Screen
        name="PrintingCart"
        options={{
          title: "Printing Cart",
          unmountOnBlur: true,
          tabBarBadge: printingCount > 0 ? printingCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <Printer color={color} size={size} />
          ),
        }}
        component={PrintingCart}
      />
    </Tab.Navigator>
  );
}
