import { Image, Text, View } from "react-native";
import { styles } from "./styles";

export function Intro() {
  return (
    <>
      <View style={styles.header}>
        <Image
          source={require("../../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>CampusGo</Text>
        <Text style={styles.tagline}>Campus delivery, made easy.</Text>
      </View>
      <View style={styles.introduction}>
        <Text style={styles.description}>
          Your campus, just a tap away! Order food, stationery, and printing
          services without leaving your classroom or lab. Have your orders
          delivered directly to your building and room during your class break.
        </Text>
      </View>
    </>
  );
}
