import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { makeCommonStyles } from "../styles/common.styles";
import {
  THEME_PREFERENCES,
  ThemePreference,
  setThemePreference,
  useTheme,
  useThemePreference,
  useThemedStyles,
} from "../hooks/useTheme";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

const ICONS: Record<ThemePreference, IoniconName> = {
  system: "phone-portrait-outline",
  light: "sunny-outline",
  dark: "moon-outline",
};

// System / Light / Dark switch, used in the side menu and on the settings screen.
export const ThemeSelector: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const s = useThemedStyles(makeCommonStyles);
  const current = useThemePreference();

  return (
    <View
      style={[s.segment, compact && s.segmentOnSurface]}
      accessibilityRole="radiogroup"
    >
      {THEME_PREFERENCES.map((value) => {
        const selected = current === value;
        const label = t(`settings.theme_${value}`);
        return (
          <Pressable
            key={value}
            onPress={() => setThemePreference(value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={label}
            style={[s.segmentItem, selected && s.segmentItemSelected]}
          >
            <Ionicons
              name={ICONS[value]}
              size={compact ? 16 : 18}
              color={selected ? colors.accent : colors.textMuted}
            />
            <Text
              style={[s.segmentText, selected && s.segmentTextSelected]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
