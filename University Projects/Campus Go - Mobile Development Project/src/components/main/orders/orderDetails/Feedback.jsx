import { Text, View } from "react-native";
import { styles } from "./styles";

export function Feedback({ feedback }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Your Feedback</Text>

      <Text style={styles.feedbackStars}>
        {"★".repeat(feedback.rating)}
        {"☆".repeat(5 - feedback.rating)}
      </Text>

      {!!feedback.comment && (
        <Text style={styles.feedbackComment}>{feedback.comment}</Text>
      )}
    </View>
  );
}
