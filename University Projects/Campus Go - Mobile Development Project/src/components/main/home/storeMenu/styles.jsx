import { StyleSheet } from "react-native";
import { colors } from "../../../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  header: {
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: "700",
    color: "#125EAA",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 3,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 14,
    paddingVertical: 5,
    paddingRight: 12,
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
  backButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.mainColor,
  },
  storeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E2E2",
    borderRadius: 12,
    padding: 12,
    marginBottom: 22,
    gap: 14,
  },
  logoContainer: {
    width: 90,
    height: 90,
    backgroundColor: "#F7F8FA",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: "80%",
    height: "80%",
  },
  storeInfo: {
    flex: 1,
    gap: 5,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  storeName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
  },
  openBadge: {
    backgroundColor: "#E6F4EA",
  },
  closedBadge: {
    backgroundColor: "#FCE8E6",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  openText: {
    color: "#238344",
  },
  closedText: {
    color: "#C0392B",
  },
  category: {
    fontSize: 13,
    color: "#777777",
  },
  preparationTime: {
    fontSize: 12,
    color: "#125EAA",
    fontWeight: "500",
    marginTop: 3,
  },
  productsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#222222",
  },
  productCount: {
    fontSize: 12,
    color: "#777777",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E2E2",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  productHeader: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  imageContainer: {
    width: 105,
    height: 105,
    borderRadius: 9,
    overflow: "hidden",
    backgroundColor: "#F4F5F7",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  stockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },
  stockText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  productInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 5,
  },
  productName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
  },
  productCategory: {
    fontSize: 12,
    color: "#777777",
  },
  basePrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#125EAA",
    marginTop: 3,
  },
  section: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 11,
    marginTop: 3,
    marginBottom: 8,
  },
  sectionsTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 8,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 7,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  selectedOption: {
    borderColor: "#3581DA",
    backgroundColor: "#F2F7FD",
  },
  radio: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#999999",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },
  radioSelected: {
    borderColor: "#125EAA",
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#125EAA",
  },
  checkbox: {
    width: 17,
    height: 17,
    borderWidth: 1.5,
    borderColor: "#999999",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },
  checkboxSelected: {
    backgroundColor: "#125EAA",
    borderColor: "#125EAA",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  optionText: {
    flex: 1,
    fontSize: 13,
    color: "#444444",
  },
  optionPrice: {
    fontSize: 12,
    fontWeight: "600",
    color: "#444444",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 11,
    marginTop: 3,
    gap: 10,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantityLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444444",
  },
  pickerContainer: {
    width: 100,
    height: 42,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    height: 60,
    width: "100%",
  },
  addButton: {
    height: 43,
    backgroundColor: "#125EAA",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addedButton: {
    backgroundColor: "#269653",
  },
  disabledButton: {
    backgroundColor: "#AAAAAA",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  container2: {
    flex: 1,
    minHeight: 0,
  },
  listContent: {
    paddingBottom: 20,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#125EAA",
    marginTop: 12,
    marginBottom: 10,
  },
  emptyText: {
    textAlign: "center",
    color: "#777777",
    fontSize: 14,
    marginTop: 25,
  },
});
