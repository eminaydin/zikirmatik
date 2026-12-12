import { StyleSheet } from "react-native";
import { Fonts, Palette } from "../constants/Colors";

export const makeDrawerStyles = (c: Palette) =>
  StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: c.overlay,
      zIndex: 100,
    },
    overlayPressable: {
      flex: 1,
    },
    drawer: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      backgroundColor: c.surface,
      borderTopRightRadius: 28,
      borderBottomRightRadius: 28,
      paddingHorizontal: 16,
      zIndex: 101,
      shadowColor: c.shadow,
      shadowOffset: { width: 4, height: 0 },
      shadowOpacity: 0.25,
      shadowRadius: 20,
      elevation: 16,
    },
    header: {
      paddingHorizontal: 8,
    },
    appName: {
      fontFamily: Fonts.semibold,
      fontSize: 22,
      color: c.text,
    },
    todayText: {
      marginTop: 4,
      fontFamily: Fonts.regular,
      fontSize: 13,
      color: c.textMuted,
    },
    nav: {
      marginTop: 24,
      gap: 2,
    },
    navItem: {
      height: 48,
      borderRadius: 12,
      paddingHorizontal: 12,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },
    navItemPressed: {
      backgroundColor: c.surfaceRaised,
    },
    navText: {
      fontFamily: Fonts.medium,
      fontSize: 15,
      color: c.text,
    },
    divider: {
      marginTop: 16,
      marginHorizontal: 8,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
    },
    sectionLabel: {
      marginTop: 16,
      paddingHorizontal: 8,
      fontFamily: Fonts.semibold,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.textMuted,
    },
    toggleRow: {
      minHeight: 52,
      paddingLeft: 12,
      paddingRight: 4,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },
    toggleText: {
      flex: 1,
      fontFamily: Fonts.regular,
      fontSize: 15,
      color: c.text,
    },
    toggleSub: {
      color: c.textMuted,
    },
    spacer: {
      flex: 1,
    },
  });
