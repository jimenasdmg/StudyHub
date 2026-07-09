import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "../../constants/colors";
import { SPACING } from "../../constants/spacing";
import { TYPOGRAPHY } from "../../constants/typography";
import { RADIUS } from "../../constants/radius";
import { SHADOWS } from "../../constants/shadows";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  greeting: {
    color: COLORS.subtitle,
    fontSize: TYPOGRAPHY.fontSizes.md,
  },
  userName: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSizes.xl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.round,
    overflow: "hidden",
  },
  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.sm,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  searchInput: {
    marginLeft: SPACING.sm,
    flex: 1,
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSizes.md,
  },
  placeholder: {
    color: COLORS.subtitle,
  },

  quickAccessGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },

  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.medium,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },

  progressList: {
    paddingVertical: SPACING.sm,
  },

  tasksList: {
    marginTop: SPACING.sm,
  },

  fab: {
    position: "absolute",
    right: SPACING.md,
    bottom: SPACING.md,
    width: 56,
    height: 56,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.card,
  },

  // helpers for child components
  cardWidthHalf: {
    width: (width - SPACING.md * 3) / 2,
  },
});
