import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { colors } from "../../colors";
import {
  addUser,
  userExistsByUniversityId,
} from "../../data/asyncStorageData/User.js";
import { getAllFaculties } from "../../data/jsonData/StaticStrings.js";
import { validatePasswordWithMessage } from "../../data/util/passwordManager.js";
import { useUser } from "../../util/UserContext";
import useFetch from "../../util/useFetch";

export default function Signup({ onLogin }) {
  const { loading, setLoading } = useUser();
  const faculties = useFetch(getAllFaculties);

  // Input States
  const [name, setName] = useState("");
  const [faculty, setFaculty] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // Error Messages
  const [nameError, setNameError] = useState("");
  const [facultyError, setFacultyError] = useState("");
  const [universityIdError, setUniversityIdError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  async function handleSubmit() {
    setLoading(true);
    // Validate all fields
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    let valid = true;

    // Name
    if (!trimmedName || trimmedName.split(/\s+/)?.length < 2) {
      setNameError("Enter your first and last name");
      valid = false;
    } else {
      setNameError("");
    }

    // University ID validation through regex
    if (!/^\d{9}$/.test(universityId)) {
      setUniversityIdError(
        !/^\d+$/.test(universityId)
          ? "University ID must have numbers only"
          : "University ID must contain exactly 9 digits",
      );
      valid = false;
    } else if (await userExistsByUniversityId(universityId)) {
      setUniversityIdError("University ID already exists");
      valid = false;
    } else {
      setUniversityIdError("");
    }

    // Faculty
    if (!faculty) {
      setFacultyError("Select your faculty");
      valid = false;
    } else {
      setFacultyError("");
    }

    // Phone
    if (!trimmedPhone) {
      setPhoneError("Phone number is required");
      valid = false;
    } else {
      setPhoneError("");
    }

    // Password
    const passwordValid = validatePasswordWithMessage(password);

    if (passwordValid !== "Valid") {
      setPasswordError(passwordValid);
      valid = false;
    } else {
      setPasswordError("");
    }

    if (!valid) {
      setLoading(false);
      return;
    }

    // Build user object and add user
    const data = {
      password,
      name: trimmedName,
      universityId,
      faculty,
      phone: trimmedPhone,
      wallet: 0,
    };

    const user = await addUser(data);
    setLoading(false);
    onLogin(user);
  }

  return (
    <View style={styles.container}>
      {/* Full Name */}
      <View style={styles.field}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          enablesReturnKeyAutomatically
          autoCapitalize="words"
          placeholder="John Doe"
          placeholderTextColor="#AAAAAA"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setNameError("");
          }}
        />
        {!!nameError && <Text style={styles.error}>{nameError}</Text>}
      </View>

      {/* University ID */}
      <View style={styles.field}>
        <Text style={styles.label}>University ID</Text>
        <TextInput
          style={styles.input}
          enablesReturnKeyAutomatically
          keyboardType="number-pad"
          maxLength={9}
          placeholder="202313444"
          placeholderTextColor="#AAAAAA"
          value={universityId}
          onChangeText={(text) => {
            setUniversityId(text);
            setUniversityIdError("");
          }}
        />
        {!!universityIdError && (
          <Text style={styles.error}>{universityIdError}</Text>
        )}
      </View>

      {/* Faculty */}
      <View style={styles.field}>
        <Text style={styles.label}>Faculty</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={faculty}
            onValueChange={(value) => {
              setFaculty(value);
              setFacultyError("");
            }}
            style={styles.picker}
          >
            <Picker.Item label="Select your faculty" value="" />

            {faculties.map((item, index) => (
              <Picker.Item key={index} label={item} value={item} />
            ))}
          </Picker>
        </View>
        {!!facultyError && <Text style={styles.error}>{facultyError}</Text>}
      </View>

      {/* Phone */}
      <View style={styles.field}>
        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          enablesReturnKeyAutomatically
          keyboardType="phone-pad"
          placeholder="+961..."
          placeholderTextColor="#AAAAAA"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setPhoneError("");
          }}
        />
        {!!phoneError && <Text style={styles.error}>{phoneError}</Text>}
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
          passwordRules="minlength: 8; required: upper; required: lower; required: digit; required: special;"
          placeholder="myPassword123"
          placeholderTextColor="#AAAAAA"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError("");
          }}
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />
        {!!passwordError && <Text style={styles.error}>{passwordError}</Text>}
      </View>

      {/* Submit */}
      <Pressable
        style={({ pressed }) => [
          styles.signupButton,
          pressed && styles.signupButtonPressed,
        ]}
        onPress={handleSubmit}
      >
        <Text style={styles.signupButtonText}>
          {loading ? "Signing up..." : "Sign Up"}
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
  pickerContainer: {
    height: 48,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 9,
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    height: 60,
    marginHorizontal: 5,
  },
  error: {
    fontSize: 12,
    color: "#D32F2F",
  },
  signupButton: {
    height: 48,
    backgroundColor: colors.mainColor,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  signupButtonPressed: {
    backgroundColor: colors.lightMainColor,
    opacity: 0.9,
  },
  signupButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
