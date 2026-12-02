import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { colors } from "../../colors";
import {
  getRememberMe,
  removeRememberMe,
  setRememberMe,
} from "../../data/asyncStorageData/RememberMe";
import { findUserByEmailAndPassword } from "../../data/asyncStorageData/User";
import { validateEmailWithMessage } from "../../data/util/emailManager";
import { validatePasswordWithMessage } from "../../data/util/passwordManager";
import { useUser } from "../../util/UserContext";

export default function Login({ onLogin }) {
  const { loading, setLoading } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMeState] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    async function loadRememberMe() {
      const savedCredentials = await getRememberMe();

      if (savedCredentials) {
        setEmail(savedCredentials.email);
        setPassword(savedCredentials.password);
        setRememberMeState(true);
      }
    }

    loadRememberMe();
  }, []);

  async function handleSubmit() {
    setLoading(true);

    const emailValid = validateEmailWithMessage(email);
    const passwordValid = validatePasswordWithMessage(password);

    setEmailError(emailValid === "Valid" ? "" : emailValid);
    setPasswordError(passwordValid === "Valid" ? "" : passwordValid);
    setLoginError("");

    if (emailValid !== "Valid" || passwordValid !== "Valid") {
      setLoading(false);
      return;
    }

    const user = await findUserByEmailAndPassword(email, password);

    if (!user) {
      setLoginError("Incorrect Email and/or Password");
      setLoading(false);
      return;
    }

    if (rememberMe) {
      await setRememberMe(email, password);
    } else {
      await removeRememberMe();
    }

    setLoading(false);
    onLogin(user);
  }

  return (
    <View style={styles.container}>
      {/* Email */}
      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>

        <TextInput
          style={styles.input}
          enablesReturnKeyAutomatically
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          returnKeyType="next"
          placeholder="202313444@ua.edu.lb"
          placeholderTextColor="#AAAAAA"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailError("");
            setLoginError("");
          }}
        />

        {!!emailError && <Text style={styles.error}>{emailError}</Text>}
      </View>

      {/* Password */}
      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          enablesReturnKeyAutomatically
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          placeholder="Enter your password"
          placeholderTextColor="#AAAAAA"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError("");
            setLoginError("");
          }}
        />

        {!!passwordError && <Text style={styles.error}>{passwordError}</Text>}
      </View>

      {/* Remember Me */}
      <Pressable
        style={styles.rememberMe}
        onPress={() => setRememberMeState((prev) => !prev)}
      >
        <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
          {rememberMe && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <Text style={styles.rememberMeText}>Remember Me</Text>
      </Pressable>

      {/* Login Error */}
      {!!loginError && <Text style={styles.loginError}>{loginError}</Text>}

      {/* Submit */}
      <Pressable
        style={({ pressed }) => [
          styles.loginButton,
          pressed && styles.loginButtonPressed,
        ]}
        onPress={handleSubmit}
      >
        <Text style={styles.loginButtonText}>
          {loading ? "Logging in..." : "Login"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 18,
  },

  field: {
    gap: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 14,
    color: "#222222",
    backgroundColor: "#FFFFFF",
  },

  rememberMe: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  checkbox: {
    width: 19,
    height: 19,
    borderWidth: 1.5,
    borderColor: "#AAAAAA",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxChecked: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  rememberMeText: {
    fontSize: 13,
    color: "#444444",
  },

  error: {
    fontSize: 12,
    color: "#D32F2F",
  },

  loginError: {
    fontSize: 13,
    color: "#D32F2F",
    textAlign: "center",
  },

  loginButton: {
    height: 48,
    backgroundColor: colors.mainColor,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  loginButtonPressed: {
    backgroundColor: colors.lightMainColor,
    opacity: 0.9,
  },

  loginButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
