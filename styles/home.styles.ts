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
    topLabel: {
      fontFamily: Fonts.medium,
      fontSize: 12,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      color: c.textMuted,
    },
    dhikrHeader: {
      marginTop: 24,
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
    bottomRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      paddingTop: 12,
    },
    hint: {
      flex: 1,
      fontFamily: Fonts.regular,
      fontSize: 13,
      color: c.textMuted,
    },
    pillButton: {
      height: 44,
      paddingHorizontal: 16,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: c.border,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    pillButtonText: {
      fontFamily: Fonts.medium,
      fontSize: 14,
      color: c.text,
    },
    pressed: {
      opacity: 0.7,
    },
  });
