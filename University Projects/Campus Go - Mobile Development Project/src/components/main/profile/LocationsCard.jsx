import { Text, View } from "react-native";
import { styles } from "./styles";

export function LocationsCard({ locations }) {
  //Remove duplicate locations based on building and room
  const uniqueLocations = [
    ...new Map(
      locations?.map((location) => [
        `${location.building}-${location.room}`,
        location,
      ]),
    ).values(),
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Saved Delivery Locations</Text>

      {uniqueLocations.length > 0 ? (
        uniqueLocations.map((location, index) => {
          const { building, room } = location;

          return (
            <View key={`${building}-${room}`} style={styles.locationRow}>
              <View style={styles.locationIcon}>
                <Text style={styles.locationIconText}>⌖</Text>
              </View>

              <View style={styles.locationInfo}>
                {building || room ? (
                  <Text style={styles.locationDetails}>
                    {building ? `Building ${building}` : ""}
                    {building && room ? " • " : ""}
                    {room ? `Room ${room}` : ""}
                  </Text>
                ) : null}
              </View>
            </View>
          );
        })
      ) : (
        <Text style={styles.emptyText}>No saved delivery locations yet.</Text>
      )}
    </View>
  );
}
