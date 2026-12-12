import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

// Building blocks shared by the settings, new dhikr, history and list screens.
export const makeCommonStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.background,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 8,
      paddingBottom: 40,
    },
    sectionLabel: {
      marginTop: 20,
      marginBottom: 8,
      paddingHorizontal: 4,
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.textMuted,
    },
    group: {
      backgroundColor: c.surface,
      borderRadius: 16,
      paddingHorizontal: 16,
    },
    row: {
      minHeight: 52,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 10,
    },
    rowDivider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: c.divider,
    },
    rowTextBlock: {
      flex: 1,
    },
    rowText: {
      fontFamily: Fonts.regular,
      fontSize: 15,
      color: c.text,
    },
    rowSub: {
      marginTop: 2,
      fontFamily: Fonts.regular,
      fontSize: 12,
      color: c.textMuted,
    },
    rowValue: {
      fontFamily: Fonts.medium,
      fontSize: 15,
      color: c.accent,
      fontVariant: ["tabular-nums"],
    },
    primaryButton: {
      height: 52,
      borderRadius: 26,
      backgroundColor: c.accent,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    primaryButtonDisabled: {
      opacity: 0.4,
    },
    primaryButtonText: {
      fontFamily: Fonts.semibold,
      fontSize: 16,
      color: c.onAccent,
    },
    secondaryButton: {
      height: 48,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
    },
    secondaryButtonText: {
      fontFamily: Fonts.medium,
      fontSize: 15,
      color: c.text,
    },
    textButton: {
      paddingVertical: 10,
      alignItems: "center",
    },
    textButtonText: {
      fontFamily: Fonts.medium,
      fontSize: 14,
      color: c.textMuted,
    },
    pressed: {
      opacity: 0.7,
    },
    timeChip: {
      height: 34,
      paddingHorizontal: 12,
      borderRadius: 17,
      backgroundColor: c.accentSoft,
      alignItems: "center",
      justifyContent: "center",
    },
    timeChipText: {
      fontFamily: Fonts.semibold,
      fontSize: 15,
      color: c.accent,
      fontVariant: ["tabular-nums"],
    },
    segment: {
      flexDirection: "row",
      backgroundColor: c.surface,
      borderRadius: 14,
      padding: 4,
      gap: 4,
    },
    segmentOnSurface: {
      backgroundColor: c.background,
    },
    segmentItem: {
      flex: 1,
      height: 40,
      borderRadius: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
    },
    segmentItemSelected: {
      backgroundColor: c.accentSoft,
    },
    segmentText: {
      fontFamily: Fonts.medium,
      fontSize: 14,
      color: c.textMuted,
    },
    segmentTextSelected: {
      color: c.accent,
      fontFamily: Fonts.semibold,
    },
    emptyBox: {
      alignItems: "center",
      paddingVertical: 48,
      gap: 12,
    },
    emptyText: {
      fontFamily: Fonts.regular,
      fontSize: 15,
      color: c.textMuted,
      textAlign: "center",
      lineHeight: 22,
      maxWidth: 280,
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: c.overlay,
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    },
    modalCard: {
      width: "100%",
      maxWidth: 360,
      backgroundColor: c.surface,
      borderRadius: 28,
      padding: 28,
      alignItems: "center",
    },
    modalIcon: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: c.accentSoft,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
    },
    modalTitle: {
      fontFamily: Fonts.semibold,
      fontSize: 22,
      color: c.text,
      textAlign: "center",
    },
    modalBody: {
      marginTop: 10,
      marginBottom: 24,
      fontFamily: Fonts.regular,
      fontSize: 15,
      lineHeight: 22,
      color: c.textMuted,
      textAlign: "center",
    },
    fullWidth: {
      alignSelf: "stretch",
      gap: 10,
    },
  });
