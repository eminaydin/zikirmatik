import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeIn } from "react-native-reanimated";
import { useTranslation } from "react-i18next";
import { ZikirItem } from "../constants/Recommendations";
import { makeListStyles } from "../styles/list.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface ZikirAccordionItemProps {
  item: ZikirItem;
  isLast: boolean;
  onPress: () => void;
}

export const ZikirAccordionItem: React.FC<ZikirAccordionItemProps> = ({
  item,
  isLast,
  onPress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeListStyles);

  return (
    <Animated.View entering={FadeIn.duration(200)}>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          isLast && styles.cardLast,
          pressed && { opacity: 0.75 },
        ]}
        onPress={onPress}
        accessibilityRole="button"
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>
            {t(`recommendations.${item.id}.text`)}
          </Text>
          <View style={styles.targetBadge}>
            <Text style={styles.targetText}>{item.target}×</Text>
          </View>
        </View>
        {!!item.arabic && <Text style={styles.arabic}>{item.arabic}</Text>}
        <Text style={styles.translation}>
          {t(`recommendations.${item.id}.translation`)}
        </Text>
        <View style={styles.source}>
          <Ionicons name="book-outline" size={13} color={colors.textSubtle} />
          <Text style={styles.sourceText}>
            {t(`recommendations.${item.id}.source`)}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};
