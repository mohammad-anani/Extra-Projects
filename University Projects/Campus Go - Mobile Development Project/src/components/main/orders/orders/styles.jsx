import { StyleSheet } from "react-native";
import { colors } from "../../../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
    flexGrow: 1,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: "#222222",
  },
  subtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 5,
  },
  filterCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    padding: 15,
    marginBottom: 22,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 5,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444444",
    marginTop: 12,
    marginBottom: 6,
  },
  pickerContainer: {
    height: 40,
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
  resultsText: {
    fontSize: 11,
    color: colors.mainColor,
    fontWeight: "600",
    marginTop: 13,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    padding: 25,
    alignItems: "center",
    marginTop: 5,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333333",
  },
  emptySubtitle: {
    fontSize: 12,
    color: "#777777",
    textAlign: "center",
    marginTop: 7,
  },
});
