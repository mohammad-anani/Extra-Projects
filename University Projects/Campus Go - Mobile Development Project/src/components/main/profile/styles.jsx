import { StyleSheet } from "react-native";
import { colors } from "../../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 25,
  },
  screenTitle: {
    fontSize: 23,
    fontWeight: "700",
    color: "#222222",
    marginTop: 12,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 16,
  },
  fields: {
    gap: 15,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#777777",
  },
  value: {
    fontSize: 14,
    color: "#222222",
    fontWeight: "500",
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    paddingHorizontal: 11,
    backgroundColor: "#FFFFFF",
    color: "#222222",
    fontSize: 14,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    overflow: "hidden",
  },
  error: {
    color: "#D93636",
    fontSize: 12,
    marginTop: 4,
  },
  cardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 9,
    marginTop: 18,
  },
  primaryButton: {
    backgroundColor: colors.mainColor,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  cancelButton: {
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDDDDD",
  },
  cancelButtonText: {
    color: "#555555",
    fontSize: 13,
    fontWeight: "600",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    gap: 12,
  },
  locationIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: "#EEF4FB",
    alignItems: "center",
    justifyContent: "center",
  },
  locationIconText: {
    fontSize: 20,
    color: colors.mainColor,
  },
  locationInfo: {
    flex: 1,
    gap: 4,
  },
  locationName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222222",
  },
  locationDetails: {
    fontSize: 12,
    color: "#777777",
  },
  balanceContainer: {
    backgroundColor: "#EEF4FB",
    borderRadius: 10,
    padding: 16,
    marginBottom: 18,
  },
  balanceLabel: {
    fontSize: 12,
    color: "#666666",
    marginBottom: 6,
  },
  balance: {
    fontSize: 27,
    fontWeight: "700",
    color: colors.mainColor,
  },
  topUpRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 7,
  },
  topUpInput: {
    flex: 1,
    height: 43,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    paddingHorizontal: 11,
    backgroundColor: "#FFFFFF",
    fontSize: 14,
  },
  helperText: {
    fontSize: 11,
    color: "#888888",
    marginTop: 10,
  },
  transactionsHeader: {
    marginTop: 5,
    marginBottom: 5,
  },
  transactionsSubtitle: {
    fontSize: 12,
    color: "#777777",
    marginTop: -10,
    marginBottom: 10,
  },
  transaction: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    padding: 14,
    marginBottom: 9,
  },
  transactionInfo: {
    flex: 1,
    gap: 5,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222222",
  },
  transactionDate: {
    fontSize: 12,
    color: "#888888",
  },
  transactionAmountContainer: {
    alignItems: "flex-end",
    gap: 5,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: "700",
  },
  transactionStatus: {
    fontSize: 11,
    color: "#888888",
  },
  emptyText: {
    color: "#888888",
    textAlign: "center",
    fontSize: 13,
    paddingVertical: 20,
  },
});
