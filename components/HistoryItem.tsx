import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle } from "react-native-svg";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useTranslation } from "react-i18next";
import { makeHistoryStyles } from "../styles/history.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { HistoryItem as HistoryItemType } from "../types/zikir";

interface HistoryItemProps {
  item: HistoryItemType;
  onDelete: (id: string) => void;
  onResume: (item: HistoryItemType) => void;
  onEdit: (item: HistoryItemType) => void;
}

const MINI_R = 13;
const MINI_C = 2 * Math.PI * MINI_R;

export const HistoryItem: React.FC<HistoryItemProps> = ({
  item,
  onDelete,
  onResume,
  onEdit,
}) => {
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHistoryStyles);

  const isFree = item.target === 0;
  const isOngoing = !item.isFinished && !isFree;
  const time = new Date(item.date).toLocaleTimeString(i18n.language, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const progress = isOngoing ? Math.min(item.count / item.target, 1) : 0;

  const renderRightActions = () => (
    <Pressable
      style={styles.deleteAction}
      onPress={() => onDelete(item.id)}
      accessibilityRole="button"
      accessibilityLabel={t("common.delete_item")}
    >
      <Ionicons name="trash-outline" size={22} color={colors.onAccent} />
    </Pressable>
  );

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      friction={2}
      overshootRight={false}
    >
      <Pressable
        style={styles.item}
        onPress={() => onResume(item)}
        disabled={item.isFinished}
        accessibilityRole={item.isFinished ? "text" : "button"}
        accessibilityHint={item.isFinished ? undefined : t("history.resume")}
      >
        {item.isFinished ? (
          <View style={[styles.itemIcon, styles.itemIconDone]}>
            <Ionicons name="checkmark" size={16} color={colors.success} />
          </View>
        ) : isFree ? (
          <View style={[styles.itemIcon, styles.itemIconFree]}>
            <Ionicons name="infinite" size={16} color={colors.textMuted} />
          </View>
        ) : (
          <Svg width={32} height={32}>
            <Circle
              cx={16}
              cy={16}
              r={MINI_R}
              stroke={colors.border}
              strokeWidth={3}
              fill="none"
            />
            <Circle
              cx={16}
              cy={16}
              r={MINI_R}
              stroke={colors.accent}
              strokeWidth={3}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={`${MINI_C * progress} ${MINI_C}`}
              transform="rotate(-90 16 16)"
            />
          </Svg>
        )}

        <View style={styles.itemBody}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {item.text}
          </Text>
          <Text style={styles.itemSub}>
            {isOngoing ? `${time} · ${t("history.ongoing_label")}` : time}
          </Text>
        </View>

        {isOngoing ? (
          <>
            <Pressable
              onPress={() => onEdit(item)}
              style={styles.editButton}
              accessibilityRole="button"
              accessibilityLabel={t("new_zikir.edit_title")}
            >
              <Ionicons
                name="create-outline"
                size={18}
                color={colors.textMuted}
              />
            </Pressable>
            <View style={styles.resumeButton}>
              <Text style={styles.resumeText}>
                {item.count} / {item.target}
              </Text>
              <Ionicons name="play" size={12} color={colors.accent} />
            </View>
          </>
        ) : (
          <Text style={styles.itemCount}>{item.count}</Text>
        )}
      </Pressable>
    </Swipeable>
  );
};
