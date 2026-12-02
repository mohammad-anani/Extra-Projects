import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./styles";

export function GiveFeedback({
  setRating,
  rating,
  comment,
  setComment,
  submittingRating,
  onRate,
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Rate Your Order</Text>

      <Text style={styles.ratingSubtitle}>
        How was your ordering experience?
      </Text>

      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable key={star} onPress={() => setRating(star)} hitSlop={5}>
            <Text style={[styles.star, star <= rating && styles.selectedStar]}>
              {star <= rating ? "★" : "☆"}
            </Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.commentInput}
        placeholder="Share your feedback (optional)"
        placeholderTextColor="#999999"
        value={comment}
        onChangeText={setComment}
        multiline
        textAlignVertical="top"
      />

      <Pressable
        style={[
          styles.primaryButton,
          submittingRating && styles.disabledButton,
        ]}
        onPress={onRate}
        disabled={submittingRating}
      >
        <Text style={styles.primaryButtonText}>
          {submittingRating ? "Submitting..." : "Submit Rating"}
        </Text>
      </Pressable>
    </View>
  );
}
