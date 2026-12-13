import React from "react";
import { View, Text, Pressable } from "react-native";
import { useTranslation } from "react-i18next";
import { ZikirData } from "../types/zikir";
import { makeHomeStyles } from "../styles/home.styles";
import { useThemedStyles } from "../hooks/useTheme";

interface RecentDhikrsProps {
  current: ZikirData;
  others: ZikirData[];
  onSelect: (item: ZikirData) => void;
}

const progressText = (z: ZikirData) =>
  z.target > 0 ? `${z.count} / ${z.target}` : `${z.count}`;

// The dhikr in progress plus a couple of others, one tap away.
export const RecentDhikrs: React.FC<RecentDhikrsProps> = ({
  current,
  others,
  onSelect,
}) => {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeHomeStyles);

  return (
    <View style={styles.recentRow} accessibilityLabel={t("home.recent")}>
      {[
        current,
        // Safety net: never list the current dhikr a second time.
        ...others.filter(
          (o) => (o.id || o.text) !== current.id && o.text !== current.text,
        ),
      ].map((item, i) => {
        const active = i === 0;
        return (
          <Pressable
            key={`${i}-${item.id || item.text}`}
            onPress={() => {
              if (!active) onSelect(item);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`${item.text}, ${progressText(item)}`}
            style={({ pressed }) => [
              styles.recentItem,
              active && styles.recentItemActive,
              pressed && !active && styles.pressed,
            ]}
          >
            <Text
              style={[styles.recentText, active && styles.recentTextActive]}
              numberOfLines={1}
            >
              {item.text}
            </Text>
            <Text style={styles.recentCount}>{progressText(item)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
