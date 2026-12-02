import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Login from "./Login";
import Signup from "./Signup";
import { styles } from "./styles";

export function Authentication({ onLogin }) {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <>
      <View style={styles.authCard}>
        <View style={styles.authHeader}>
          <Text style={styles.authTitle}>
            {showLogin ? "Welcome Back!" : "Create Account"}
          </Text>

          <Text style={styles.authSubtitle}>
            {showLogin
              ? "Login to continue to CampusGo."
              : "Join the UA community today."}
          </Text>
        </View>

        {showLogin ? <Login onLogin={onLogin} /> : <Signup onLogin={onLogin} />}

        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>
            {showLogin ? "Don't have an account?" : "Already have an account?"}
          </Text>

          <Pressable onPress={() => setShowLogin(!showLogin)} hitSlop={8}>
            <Text style={styles.switchAction}>
              {showLogin ? " Sign up" : " Login"}
            </Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}
