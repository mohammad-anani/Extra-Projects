import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Authentication } from "../components/guest/Authentication";
import { Footer } from "../components/guest/Footer";
import { Intro } from "../components/guest/Intro";
import { styles } from "../components/guest/styles";
import { useUser } from "../util/UserContext";

export default function Guest({ navigation }) {
  const { setUser } = useUser();

  function onLogin(user) {
    setUser(user, false); //Do not update storage when logging in from guest page
    if (user) {
      navigation.navigate("Main", {
        screen: "HomeTab",
        params: {
          screen: "Home",
        },
      });
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Intro />
        <Authentication onLogin={onLogin} />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}
