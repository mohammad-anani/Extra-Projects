import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";

import { colors } from "../colors";
import { initTablesInAsyncStorage } from "../data/util/init";
import Guest from "../pages/Guest";
import { UserProvider } from "../util/UserContext";
import MainNavigator from "./MainNavigator";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [initialized, setInitialized] = useState(false);

  //Add tables in AsyncStorage
  useEffect(() => {
    async function init() {
      await initTablesInAsyncStorage();
      setInitialized(true);
    }

    init();
  }, []);

  if (!initialized) return null;

  return (
    <UserProvider>
      <Stack.Navigator
        initialRouteName="Guest"
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.backgroundColor,
          },
        }}
      >
        <Stack.Screen
          name="Guest"
          component={Guest}
          options={{ unmountOnBlur: true }}
        />
        <Stack.Screen
          name="Main"
          component={MainNavigator}
          options={{ unmountOnBlur: true }}
        />
      </Stack.Navigator>
    </UserProvider>
  );
}
