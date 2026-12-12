import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { makeHomeStyles } from "../styles/home.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface TopControlsProps {
  onMenu: () => void;
  onHistory: () => void;
}

export const TopControls: React.FC<TopControlsProps> = ({
  onMenu,
  onHistory,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);

  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={onMenu}
        accessibilityRole="button"
        accessibilityLabel={t("a11y.menu")}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons name="menu-outline" size={22} color={colors.textMuted} />
      </Pressable>
      <Text style={styles.topLabel}>{t("common.app_name")}</Text>
      <Pressable
        onPress={onHistory}
        accessibilityRole="button"
        accessibilityLabel={t("a11y.history")}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons name="time-outline" size={20} color={colors.textMuted} />
      </Pressable>
    </View>
  );
};
