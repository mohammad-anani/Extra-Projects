import { StyleSheet } from "react-native";
import { colors } from "../../../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
    minHeight: 0,
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: "#666666",
  },
  username: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.mainColor,
    marginTop: 3,
  },
  dashboard: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  walletCard: {
    flex: 1,
    backgroundColor: colors.mainColor,
    borderRadius: 12,
    padding: 12,
  },
  breakCard: {
    flex: 1,
    backgroundColor: colors.lightMainColor,
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
  },
  cardLabel: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.85,
    marginBottom: 8,
  },
  walletAmount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  breakTime: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.backgroundColor,
  },
  storesHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222222",
  },
  filters: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 9,
    paddingHorizontal: 12,
    fontSize: 13,
    backgroundColor: "#FFFFFF",
  },
  pickerContainer: {
    width: 140,
    height: 46,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    height: 60,
    width: "100%",
    fontSize: 12,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.8,
  },
  imageContainer: {
    height: 115,
    backgroundColor: "#F7F8FA",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  logo: {
    width: "80%",
    height: "80%",
  },
  statusBadge: {
    position: "absolute",
    top: 9,
    right: 9,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
  },
  openBadge: {
    backgroundColor: "#E5F4E9",
  },
  closedBadge: {
    backgroundColor: "#FCE8E8",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#333333",
  },
  details: {
    padding: 11,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222222",
  },
  category: {
    fontSize: 12,
    color: "#777777",
    marginTop: 3,
  },
  preparationTime: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.mainColor,
    marginTop: 9,
  },
  container2: {
    flex: 1,
    minHeight: 0,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  cardWrapper: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    color: "#777777",
    fontSize: 14,
    marginTop: 25,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 30,
  },

  loadingSpinner: {
    marginBottom: 12,
  },

  loadingText: {
    fontSize: 16,
    color: colors.mainColor,
    fontWeight: "500",
  },
});
