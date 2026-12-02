import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, Receipt, ShoppingCart, UserRound } from "lucide-react-native";
import { useEffect } from "react";

import { colors } from "../colors";
import Profile from "../pages/main/Profile";
import { useUser } from "../util/UserContext";
import CartNavigator from "./CartNavigator";
import HomeNavigator from "./HomeNavigator";
import OrdersNavigator from "./OrdersNavigator";

const Tab = createBottomTabNavigator();

export default function MainNavigator({ navigation }) {
  const { user } = useUser();

  //Redirect to Guest if user is null
  useEffect(() => {
    if (!user) {
      navigation.navigate("Guest");
      return;
    }
  }, [user, navigation]);

  const cartCount =
    (user?.cart?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0) +
    (user?.printingCart?.items?.length ?? 0);
  if (!user) return null;

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.mainColor,
        tabBarInactiveTintColor: "#888888",
        tabBarStyle: {
          height: 62,
          paddingTop: 6,
          paddingBottom: 6,
          borderTopWidth: 1,
          borderTopColor: "#DDDDDD",
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
        tabBarIcon: ({ color, size, focused }) => {
          const icons = {
            HomeTab: Home,
            CartTab: ShoppingCart,
            OrderTab: Receipt,
            Profile: UserRound,
          };
          const Icon = icons[route.name];
          return (
            <Icon size={size} color={color} strokeWidth={focused ? 2.5 : 2} />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        options={{
          title: "Home",
          unmountOnBlur: true,
          popToTopOnBlur: true,
        }}
        component={HomeNavigator}
      />
      <Tab.Screen
        name="CartTab"
        options={{
          title: "Cart",
          popToTopOnBlur: true,
          unmountOnBlur: true,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.mainColor,
            color: "#FFFFFF",
            fontSize: 11,
            fontWeight: "700",
          },
        }}
        component={CartNavigator}
      />
      <Tab.Screen
        name="OrderTab"
        options={{
          title: "Orders",
          unmountOnBlur: true,
          popToTopOnBlur: true,
        }}
        listeners={({ navigation }) => ({
          tabPress: () => {
            navigation.navigate("OrderTab", { screen: "Orders" });
          },
        })}
        component={OrdersNavigator}
      />
      <Tab.Screen
        name="Profile"
        options={{
          popToTopOnBlur: true,
          unmountOnBlur: true,
        }}
        component={Profile}
      />
    </Tab.Navigator>
  );
}
