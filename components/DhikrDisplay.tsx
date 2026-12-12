import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ZikirData } from "../types/zikir";
import { makeHomeStyles } from "../styles/home.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface DhikrDisplayProps {
  zikir: ZikirData;
  onPress: () => void;
}

// Long prayers get a smaller font so the whole text fits instead of being cut off.
const arabicSize = (length: number) =>
  length <= 30 ? 34 : length <= 70 ? 26 : length <= 130 ? 21 : 17;

export const DhikrDisplay: React.FC<DhikrDisplayProps> = ({
  zikir,
  onPress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);
  const fontSize = arabicSize(zikir.arabic?.length ?? 0);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t("a11y.change_zikir")}
      accessibilityHint={zikir.text}
      style={({ pressed }) => [styles.dhikrHeader, pressed && styles.pressed]}
    >
      {!!zikir.arabic && (
        <Text style={[styles.arabic, { fontSize, lineHeight: fontSize * 1.6 }]}>
          {zikir.arabic}
        </Text>
      )}
      <View style={styles.dhikrTitleRow}>
        <Text style={styles.dhikrTitle} numberOfLines={3}>
          {zikir.text}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
      </View>
    </Pressable>
  );
};
