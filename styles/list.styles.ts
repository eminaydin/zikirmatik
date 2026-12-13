import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeListStyles = (c: Palette) =>
  StyleSheet.create({
    sectionHeader: {
      marginTop: 10,
      height: 52,
      paddingHorizontal: 16,
      borderRadius: 16,
      backgroundColor: c.surface,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionHeaderOpen: {
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
    sectionTitle: {
      fontFamily: Fonts.semibold,
      fontSize: 15,
      color: c.text,
    },
    sectionTitleOpen: {
      color: c.accent,
    },
    card: {
      backgroundColor: c.surface,
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.divider,
    },
    cardLast: {
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
    },
    cardTitle: {
      flex: 1,
      fontFamily: Fonts.medium,
      fontSize: 15,
      lineHeight: 21,
      color: c.text,
    },
    targetBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: c.accentSoft,
    },
    targetText: {
      fontFamily: Fonts.semibold,
      fontSize: 12,
      color: c.accent,
      fontVariant: ["tabular-nums"],
    },
    arabic: {
      marginTop: 12,
      fontFamily: Fonts.arabic,
      fontSize: 22,
      lineHeight: 38,
      color: c.accent,
      textAlign: "right",
      writingDirection: "rtl",
    },
    translation: {
      marginTop: 10,
      fontFamily: Fonts.regular,
      fontSize: 13,
      lineHeight: 19,
      color: c.textMuted,
    },
    source: {
      marginTop: 10,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    sourceText: {
      fontFamily: Fonts.regular,
      fontSize: 12,
      color: c.textSubtle,
    },
  });
