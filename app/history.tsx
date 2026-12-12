import React from "react";
import { View, Text, SectionList, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

import { makeCommonStyles } from "../styles/common.styles";
import { makeHistoryStyles } from "../styles/history.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { useHistory } from "../hooks/useHistory";
import { HistoryItem } from "../components/HistoryItem";

export default function HistoryScreen() {
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();
  const s = useThemedStyles(makeCommonStyles);
  const h = useThemedStyles(makeHistoryStyles);
  const {
    sections,
    summary,
    week,
    isEmpty,
    deleteItem,
    clearHistory,
    resumeItem,
    editItem,
  } = useHistory();

  const number = (n: number) => n.toLocaleString(i18n.language);

  const header = (
    <View>
      <View style={h.tiles}>
        <View style={h.tile}>
          <Text style={h.tileLabel}>{t("history.today")}</Text>
          <Text style={h.tileValue}>{number(summary.today)}</Text>
        </View>
        <View style={h.tile}>
          <Text style={h.tileLabel}>{t("history.this_week")}</Text>
          <Text style={h.tileValue}>{number(summary.week)}</Text>
        </View>
        <View style={h.tile}>
          <Text style={h.tileLabel}>{t("history.completed")}</Text>
          <Text style={[h.tileValue, h.tileValueAccent]}>
            {number(summary.completed)}
          </Text>
        </View>
      </View>

      <View
        style={h.chartCard}
        accessible
        accessibilityLabel={`${t("history.last_7_days")}: ${week.days
          .map((d) => `${d.label} ${d.count}`)
          .join(", ")}`}
      >
        <Text style={h.chartTitle}>{t("history.last_7_days")}</Text>
        <View style={h.bars}>
          {week.days.map((d, i) => (
            <View key={i} style={h.barSlot}>
              <View
                style={[
                  h.bar,
                  d.isToday && h.barToday,
                  { height: `${(d.count / week.max) * 100}%` },
                ]}
              />
            </View>
          ))}
        </View>
        <View style={h.barLabels}>
          {week.days.map((d, i) => (
            <Text
              key={i}
              style={[h.barLabel, d.isToday && h.barLabelToday]}
              numberOfLines={1}
            >
              {d.label}
            </Text>
          ))}
        </View>
      </View>

      {isEmpty && (
        <View style={s.emptyBox}>
          <Ionicons name="time-outline" size={48} color={colors.border} />
          <Text style={s.emptyText}>{t("history.empty")}</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={s.screen}>
      <Stack.Screen
        options={{
          headerRight: () =>
            isEmpty ? null : (
              <Pressable
                onPress={clearHistory}
                style={h.headerButton}
                accessibilityRole="button"
                accessibilityLabel={t("history.clear_confirm_title")}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={colors.danger}
                />
              </Pressable>
            ),
        }}
      />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        renderSectionHeader={({ section }) => (
          <Text style={h.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <HistoryItem
            item={item}
            onDelete={deleteItem}
            onResume={resumeItem}
            onEdit={editItem}
          />
        )}
        contentContainerStyle={s.scrollContent}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}
