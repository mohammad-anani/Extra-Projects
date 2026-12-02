import { StyleSheet } from "react-native";
import { colors } from "../../../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 35,
  },
  header: {
    marginBottom: 18,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 14,
    paddingVertical: 5,
    paddingRight: 12,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.mainColor,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222222",
  },
  orderNumber: {
    fontSize: 13,
    color: "#777777",
    marginTop: 5,
  },
  storeName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.mainColor,
    marginTop: 5,
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    padding: 15,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 13,
  },
  timeline: {
    paddingTop: 3,
  },
  timelineRow: {
    flexDirection: "row",
    minHeight: 49,
  },
  timelineIndicator: {
    width: 22,
    alignItems: "center",
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#CCCCCC",
    backgroundColor: "#FFFFFF",
    zIndex: 1,
  },
  completedDot: {
    backgroundColor: "#2E9B60",
    borderColor: "#2E9B60",
  },
  activeDot: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderColor: colors.mainColor,
    backgroundColor: colors.mainColor,
  },
  timelineLine: {
    position: "absolute",
    top: 12,
    width: 2,
    height: 37,
    backgroundColor: "#DDDDDD",
  },
  completedLine: {
    backgroundColor: "#2E9B60",
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 13,
  },
  timelineLabel: {
    fontSize: 13,
    color: "#888888",
  },
  completedLabel: {
    color: "#444444",
  },
  activeLabel: {
    color: colors.mainColor,
    fontWeight: "700",
  },
  currentStatus: {
    fontSize: 10,
    color: colors.mainColor,
    marginTop: 3,
  },
  cancelledBox: {
    backgroundColor: "#FCEAEA",
    borderRadius: 8,
    padding: 12,
  },
  cancelledText: {
    color: "#C03939",
    fontWeight: "700",
    fontSize: 13,
  },
  deliveredBox: {
    backgroundColor: "#E5F5EB",
    borderRadius: 8,
    padding: 13,
  },
  deliveredText: {
    color: "#27834B",
    fontSize: 14,
    fontWeight: "700",
  },
  deliveredSubtitle: {
    color: "#43865D",
    fontSize: 12,
    marginTop: 5,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  infoLabel: {
    fontSize: 12,
    color: "#888888",
  },
  infoValue: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333333",
    textAlign: "right",
    flexShrink: 1,
  },
  itemCard: {
    backgroundColor: "#F8F9FB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 9,
  },
  itemName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333333",
  },
  itemDetail: {
    fontSize: 11,
    color: "#777777",
    marginTop: 5,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 12,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
  },
  totalValue: {
    fontSize: 19,
    fontWeight: "700",
    color: colors.mainColor,
  },
  feedbackStars: {
    fontSize: 25,
    color: "#E6A323",
    letterSpacing: 2,
  },
  feedbackComment: {
    fontSize: 13,
    color: "#555555",
    marginTop: 8,
  },
  ratingSubtitle: {
    fontSize: 12,
    color: "#888888",
    marginBottom: 8,
  },
  stars: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  star: {
    fontSize: 34,
    color: "#CCCCCC",
  },
  selectedStar: {
    color: "#E6A323",
  },
  commentInput: {
    minHeight: 85,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    padding: 11,
    fontSize: 13,
    color: "#333333",
    marginBottom: 12,
  },
  actions: {
    gap: 10,
    marginTop: 3,
  },
  primaryButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 9,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.6,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: "#D9534F",
    borderRadius: 9,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    color: "#D9534F",
    fontSize: 13,
    fontWeight: "700",
  },
  emptyText: {
    padding: 20,
    color: "#777777",
  },
});
