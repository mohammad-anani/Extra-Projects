import { StyleSheet } from "react-native";
import { colors } from "../../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 22,
    marginTop: 10,
  },

  logoContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.mainColor,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  logo: {
    width: 150,
    height: 150,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.mainColor,
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 15,
    color: "#666666",
    marginTop: 5,
  },

  introduction: {
    marginBottom: 24,
  },

  description: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 22,
    textAlign: "center",
  },

  authCard: {
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#D2D2D2",
    padding: 20,
  },

  authHeader: {
    marginBottom: 22,
  },

  authTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 6,
  },

  authSubtitle: {
    fontSize: 13,
    color: "#777777",
  },

  switchContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  switchText: {
    fontSize: 13,
    color: "#666666",
  },

  switchAction: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.mainColor,
  },

  footer: {
    textAlign: "center",
    color: "#888888",
    fontSize: 12,
    marginTop: 25,
  },
});
