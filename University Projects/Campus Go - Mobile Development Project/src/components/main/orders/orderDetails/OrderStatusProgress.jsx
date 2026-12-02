import { Text, View } from "react-native";
import { styles } from "./styles";

const STATUSES = [
  "Received",
  "Preparing",
  "On the way",
  "Delivered",
  "Cancelled",
];

const STEPS = STATUSES.filter((s) => s !== "Cancelled");

export function OrderStatusProgress({ currentIndex, stepLabel }) {
  return (
    <View style={styles.timeline}>
      {STEPS.map((step, index) => {
        const completed = index <= currentIndex;
        const active = index === currentIndex;
        const last = index === STEPS?.length - 1;

        return (
          <View key={step} style={styles.timelineRow}>
            <View style={styles.timelineIndicator}>
              <View
                style={[
                  styles.timelineDot,
                  completed && styles.completedDot,
                  active && styles.activeDot,
                ]}
              />

              {!last && (
                <View
                  style={[
                    styles.timelineLine,
                    index < currentIndex && styles.completedLine,
                  ]}
                />
              )}
            </View>

            <View style={styles.timelineContent}>
              <Text
                style={[
                  styles.timelineLabel,
                  completed && styles.completedLabel,
                  active && styles.activeLabel,
                ]}
              >
                {stepLabel(step)}
              </Text>

              {active && (
                <Text style={styles.currentStatus}>Current status</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}
