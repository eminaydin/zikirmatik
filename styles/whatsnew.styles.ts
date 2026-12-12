import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeWhatsNewStyles = (c: Palette) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: 24,
      paddingBottom: 24,
    },
    eyebrow: {
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      color: c.accent,
    },
    title: {
      marginTop: 8,
      fontFamily: Fonts.semibold,
      fontSize: 32,
      color: c.text,
    },
    subtitle: {
      marginTop: 8,
      fontFamily: Fonts.regular,
      fontSize: 15,
      lineHeight: 22,
      color: c.textMuted,
    },
    list: {
      marginTop: 32,
      gap: 24,
    },
    item: {
      flexDirection: "row",
      gap: 16,
    },
    icon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: c.accentSoft,
      alignItems: "center",
      justifyContent: "center",
    },
    itemBody: {
      flex: 1,
    },
    itemTitle: {
      fontFamily: Fonts.semibold,
      fontSize: 16,
      color: c.text,
    },
    itemText: {
      marginTop: 4,
      fontFamily: Fonts.regular,
      fontSize: 14,
      lineHeight: 20,
      color: c.textMuted,
    },
    footer: {
      paddingHorizontal: 24,
      paddingTop: 12,
    },
  });
