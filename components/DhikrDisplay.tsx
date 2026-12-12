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

export const DhikrDisplay: React.FC<DhikrDisplayProps> = ({
  zikir,
  onPress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t("a11y.change_zikir")}
      accessibilityHint={zikir.text}
      style={({ pressed }) => [styles.dhikrHeader, pressed && styles.pressed]}
    >
      {!!zikir.arabic && (
        <Text style={styles.arabic} numberOfLines={2} adjustsFontSizeToFit>
          {zikir.arabic}
        </Text>
      )}
      <View style={styles.dhikrTitleRow}>
        <Text style={styles.dhikrTitle} numberOfLines={2}>
          {zikir.text}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
      </View>
    </Pressable>
  );
};
