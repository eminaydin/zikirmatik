import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeHistoryStyles = (c: Palette) =>
  StyleSheet.create({
    tiles: {
      flexDirection: "row",
      gap: 8,
    },
    tile: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 16,
      paddingVertical: 14,
      paddingHorizontal: 12,
    },
    tileLabel: {
      fontFamily: Fonts.regular,
      fontSize: 12,
      color: c.textMuted,
    },
    tileValue: {
      marginTop: 4,
      fontFamily: Fonts.medium,
      fontSize: 24,
      color: c.text,
      fontVariant: ["tabular-nums"],
    },
    tileValueAccent: {
      color: c.accent,
    },
    chartCard: {
      marginTop: 12,
      backgroundColor: c.surface,
      borderRadius: 16,
      padding: 16,
    },
    chartTitle: {
      fontFamily: Fonts.semibold,
      fontSize: 14,
      color: c.text,
    },
    bars: {
      marginTop: 14,
      height: 96,
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 10,
    },
    barSlot: {
      flex: 1,
      height: "100%",
      justifyContent: "flex-end",
    },
    bar: {
      borderRadius: 6,
      backgroundColor: c.border,
      minHeight: 4,
    },
    barToday: {
      backgroundColor: c.accent,
    },
    barLabels: {
      marginTop: 8,
      flexDirection: "row",
      gap: 10,
    },
    barLabel: {
      flex: 1,
      textAlign: "center",
      fontFamily: Fonts.regular,
      fontSize: 11,
      color: c.textMuted,
    },
    barLabelToday: {
      fontFamily: Fonts.semibold,
      color: c.accent,
    },
    sectionHeader: {
      marginTop: 22,
      marginBottom: 2,
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.textMuted,
      backgroundColor: c.background,
    },
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 12,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: c.divider,
      backgroundColor: c.background,
    },
    itemIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    itemIconDone: {
      backgroundColor: c.successSoft,
    },
    itemIconFree: {
      backgroundColor: c.surfaceRaised,
    },
    itemBody: {
      flex: 1,
    },
    itemTitle: {
      fontFamily: Fonts.medium,
      fontSize: 15,
      color: c.text,
    },
    itemSub: {
      marginTop: 2,
      fontFamily: Fonts.regular,
      fontSize: 12,
      color: c.textMuted,
    },
    itemCount: {
      fontFamily: Fonts.regular,
      fontSize: 15,
      color: c.text,
      fontVariant: ["tabular-nums"],
    },
    resumeButton: {
      height: 36,
      paddingHorizontal: 12,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: c.accentBorder,
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    resumeText: {
      fontFamily: Fonts.semibold,
      fontSize: 13,
      color: c.accent,
      fontVariant: ["tabular-nums"],
    },
    editButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
    },
    deleteAction: {
      width: 80,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.danger,
    },
    headerButton: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
    },
  });
