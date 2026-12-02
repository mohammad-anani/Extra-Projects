import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../pages/main/home/Home";
import PrintingService from "../pages/main/home/PrintingService";
import StoreMenu from "../pages/main/home/StoreMenu";

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ unmountOnBlur: true }}
      />
      <Stack.Screen
        name="StoreMenu"
        component={StoreMenu}
        options={{ unmountOnBlur: true }}
      />
      <Stack.Screen
        name="PrintingService"
        component={PrintingService}
        options={{ unmountOnBlur: true }}
      />
    </Stack.Navigator>
  );
}
