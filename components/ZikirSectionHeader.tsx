import React from "react";
import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { makeListStyles } from "../styles/list.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface ZikirSectionHeaderProps {
  title: string;
  isExpanded: boolean;
  onPress: () => void;
}

export const ZikirSectionHeader: React.FC<ZikirSectionHeaderProps> = ({
  title,
  isExpanded,
  onPress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeListStyles);

  return (
    <Pressable
      style={[styles.sectionHeader, isExpanded && styles.sectionHeaderOpen]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ expanded: isExpanded }}
    >
      <Text
        style={[styles.sectionTitle, isExpanded && styles.sectionTitleOpen]}
      >
        {t(`list.categories.${title}`)}
      </Text>
      <Ionicons
        name={isExpanded ? "chevron-up" : "chevron-down"}
        size={20}
        color={isExpanded ? colors.accent : colors.textMuted}
      />
    </Pressable>
  );
};
