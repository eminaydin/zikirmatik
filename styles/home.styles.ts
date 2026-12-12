import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeHomeStyles = (c: Palette) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.background,
      paddingHorizontal: 20,
    },
    topBar: {
      height: 44,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    iconButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    topBarWrap: {
      overflow: "hidden",
    },
    topActions: {
      flexDirection: "row",
      gap: 8,
    },
    topLabelWrap: {
      ...StyleSheet.absoluteFill,
      alignItems: "center",
      justifyContent: "center",
    },
    topLabel: {
      fontFamily: Fonts.medium,
      fontSize: 12,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      color: c.textMuted,
    },
    dhikrHeader: {
      marginTop: 12,
      paddingVertical: 8,
      alignItems: "center",
      gap: 4,
    },
    arabic: {
      fontFamily: Fonts.arabic,
      fontSize: 36,
      lineHeight: 54,
      color: c.accent,
      textAlign: "center",
      writingDirection: "rtl",
    },
    dhikrTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      maxWidth: "90%",
    },
    dhikrTitle: {
      fontFamily: Fonts.medium,
      fontSize: 18,
      color: c.text,
      textAlign: "center",
      flexShrink: 1,
    },
    tapArea: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    ring: {
      alignItems: "center",
      justifyContent: "center",
    },
    ringCenter: {
      position: "absolute",
      alignItems: "center",
    },
    count: {
      fontFamily: Fonts.light,
      fontSize: 96,
      lineHeight: 104,
      color: c.text,
      fontVariant: ["tabular-nums"],
      letterSpacing: -2,
    },
    target: {
      marginTop: 2,
      fontFamily: Fonts.regular,
      fontSize: 17,
      color: c.textMuted,
      fontVariant: ["tabular-nums"],
    },
    finishedLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    finishedLabel: {
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.success,
    },
    freeLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    freeLabel: {
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.accent,
    },
    recentRow: {
      flexDirection: "row",
      gap: 8,
      paddingTop: 12,
    },
    recentItem: {
      flex: 1,
      minHeight: 56,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.border,
      justifyContent: "center",
    },
    recentItemActive: {
      borderColor: c.accentBorder,
      backgroundColor: c.accentSoft,
    },
    recentText: {
      fontFamily: Fonts.medium,
      fontSize: 13,
      color: c.text,
    },
    recentTextActive: {
      color: c.accent,
    },
    recentCount: {
      marginTop: 2,
      fontFamily: Fonts.regular,
      fontSize: 12,
      color: c.textMuted,
      fontVariant: ["tabular-nums"],
    },
    disabled: {
      opacity: 0.35,
    },
    pressed: {
      opacity: 0.7,
    },
  });
