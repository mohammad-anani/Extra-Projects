import { Picker } from "@react-native-picker/picker";
import { Text, TextInput, View } from "react-native";
import { styles } from "./styles";

export function DeliveryForm({
  building,
  setBuilding,
  setBuildingError,
  buildings,
  buildingError,
  room,
  setRoom,
  setRoomError,
  roomError,
  deliverySlotId,
  setDeliverySlotId,
  setDeliverySlotError,
  availableSlots,
  deliverySlotError,
}) {
  return (
    <View style={styles.formCard}>
      <Text style={styles.sectionTitle}>Delivery Details</Text>

      <Text style={styles.inputLabel}>Building</Text>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={building}
          onValueChange={(value) => {
            setBuilding(value);
            setBuildingError("");
          }}
          style={styles.picker}
        >
          <Picker.Item label="Select Building" value={null} />

          {buildings.map((item) => (
            <Picker.Item key={item} label={item} value={item} />
          ))}
        </Picker>
      </View>

      {buildingError !== "" && (
        <Text style={styles.errorText}>{buildingError}</Text>
      )}

      <Text style={styles.inputLabel}>Room Number</Text>

      <TextInput
        style={styles.textInput}
        placeholder="Enter your room number"
        placeholderTextColor="#999999"
        value={room}
        onChangeText={(value) => {
          setRoom(value);
          setRoomError("");
        }}
      />

      {roomError !== "" && <Text style={styles.errorText}>{roomError}</Text>}

      <Text style={styles.inputLabel}>Delivery Time</Text>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={deliverySlotId}
          onValueChange={(value) => {
            setDeliverySlotId(value);
            setDeliverySlotError("");
          }}
          style={styles.picker}
        >
          <Picker.Item label="Select Delivery Slot" value={null} />

          {availableSlots.map((slot) => (
            <Picker.Item
              key={slot.id}
              label={`${slot.start} - ${slot.end}${slot.disabled ? " (Unavailable)" : ""}`}
              value={slot.id}
              enabled={!slot.disabled}
            />
          ))}
        </Picker>
      </View>

      {deliverySlotError !== "" && (
        <Text style={styles.errorText}>{deliverySlotError}</Text>
      )}
    </View>
  );
}
