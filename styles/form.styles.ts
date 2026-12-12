import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeFormStyles = (c: Palette) =>
  StyleSheet.create({
    preview: {
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 20,
      padding: 16,
      alignItems: "center",
      gap: 4,
    },
    previewLabel: {
      fontFamily: Fonts.semibold,
      fontSize: 11,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.textSubtle,
    },
    previewArabic: {
      fontFamily: Fonts.arabic,
      fontSize: 28,
      lineHeight: 42,
      color: c.accent,
      textAlign: "center",
    },
    previewText: {
      fontFamily: Fonts.medium,
      fontSize: 16,
      color: c.text,
      textAlign: "center",
    },
    previewPlaceholder: {
      color: c.textSubtle,
    },
    previewTarget: {
      fontFamily: Fonts.regular,
      fontSize: 13,
      color: c.textMuted,
      fontVariant: ["tabular-nums"],
    },
    field: {
      marginTop: 18,
      gap: 6,
    },
    label: {
      fontFamily: Fonts.medium,
      fontSize: 13,
      color: c.textMuted,
    },
    optional: {
      fontFamily: Fonts.regular,
      color: c.textSubtle,
    },
    input: {
      minHeight: 48,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.surface,
      color: c.text,
      fontFamily: Fonts.regular,
      fontSize: 15,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    inputFocused: {
      borderColor: c.accent,
    },
    inputArabic: {
      fontFamily: Fonts.arabic,
      fontSize: 20,
      textAlign: "right",
      writingDirection: "rtl",
      paddingVertical: 6,
    },
    chips: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    chip: {
      flexBasis: "30%",
      flexGrow: 1,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
    },
    chipSelected: {
      borderColor: c.accent,
      backgroundColor: c.accentSoft,
    },
    chipText: {
      fontFamily: Fonts.regular,
      fontSize: 14,
      color: c.text,
      fontVariant: ["tabular-nums"],
    },
    chipTextSelected: {
      fontFamily: Fonts.semibold,
      color: c.accent,
    },
    footer: {
      marginTop: 28,
    },
  });
