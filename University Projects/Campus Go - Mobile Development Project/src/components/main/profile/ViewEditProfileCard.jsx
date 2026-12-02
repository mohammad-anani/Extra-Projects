import { Picker } from "@react-native-picker/picker";
import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./styles";

// ==================== Profile Card ====================
export function ViewEditProfileCard({
  editing,
  setEditing,
  user,
  name,
  setName,
  nameError,
  faculty,
  setFaculty,
  facultyError,
  phone,
  setPhone,
  phoneError,
  faculties,
  handleSaveProfile,
  cancelEditing,
  submittingEdit,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Personal Information</Text>

      <View style={styles.fields}>
        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>

          {editing ? (
            <>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="John Doe"
              />

              {nameError ? <Text style={styles.error}>{nameError}</Text> : null}
            </>
          ) : (
            <Text style={styles.value}>{user.name}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>University ID</Text>
          <Text style={styles.value}>{user.universityId}</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Faculty</Text>

          {editing ? (
            <>
              <View style={styles.pickerContainer}>
                <Picker selectedValue={faculty} onValueChange={setFaculty}>
                  <Picker.Item label="Select your faculty" value="" />

                  {faculties.map((item, index) => (
                    <Picker.Item key={index} label={item} value={item} />
                  ))}
                </Picker>
              </View>

              {facultyError ? (
                <Text style={styles.error}>{facultyError}</Text>
              ) : null}
            </>
          ) : (
            <Text style={styles.value}>{user.faculty}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone Number</Text>

          {editing ? (
            <>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="+961..."
                keyboardType="phone-pad"
              />

              {phoneError ? (
                <Text style={styles.error}>{phoneError}</Text>
              ) : null}
            </>
          ) : (
            <Text style={styles.value}>{user.phone}</Text>
          )}
        </View>
      </View>

      <View style={styles.cardActions}>
        {editing ? (
          <>
            <Pressable style={styles.cancelButton} onPress={cancelEditing}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <Pressable style={styles.primaryButton} onPress={handleSaveProfile}>
              <Text style={styles.primaryButtonText}>
                {submittingEdit ? "Saving..." : "Save Changes"}
              </Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            style={styles.primaryButton}
            onPress={() => setEditing(true)}
          >
            <Text style={styles.primaryButtonText}>Edit Profile</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
