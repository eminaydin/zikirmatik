import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Switch,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTranslation } from "react-i18next";
import { makeCommonStyles } from "../styles/common.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { useReminder } from "../hooks/useReminder";
import { useSettings, LANGUAGES } from "../hooks/useSettings";

const formatTime = (d: Date) =>
  `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const s = useThemedStyles(makeCommonStyles);
  const { hapticsEnabled, toggleHaptics, language, changeLanguage } =
    useSettings();
  const { reminderEnabled, reminderTime, toggleReminder, changeReminderTime } =
    useReminder();
  const [showTimePicker, setShowTimePicker] = useState(false);

  const switchColors = { false: colors.border, true: colors.accent };

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.scrollContent}>
      <Text style={s.sectionLabel}>{t("settings.section_counting")}</Text>
      <View style={s.group}>
        <View style={s.row}>
          <View style={s.rowTextBlock}>
            <Text style={s.rowText}>{t("settings.haptics")}</Text>
            <Text style={s.rowSub}>{t("settings.haptics_sub")}</Text>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={toggleHaptics}
            trackColor={switchColors}
            thumbColor={colors.surface}
            accessibilityLabel={t("settings.haptics")}
          />
        </View>
      </View>

      <Text style={s.sectionLabel}>{t("settings.section_reminder")}</Text>
      <View style={s.group}>
        <View style={[s.row, reminderEnabled && s.rowDivider]}>
          <View style={s.rowTextBlock}>
            <Text style={s.rowText}>{t("settings.daily_reminder")}</Text>
            <Text style={s.rowSub}>{t("settings.daily_reminder_sub")}</Text>
          </View>
          <Switch
            value={reminderEnabled}
            onValueChange={toggleReminder}
            trackColor={switchColors}
            thumbColor={colors.surface}
            accessibilityLabel={t("settings.daily_reminder")}
          />
        </View>
        {reminderEnabled && (
          <Pressable
            onPress={() => setShowTimePicker(true)}
            accessibilityRole="button"
            style={({ pressed }) => [s.row, pressed && s.pressed]}
          >
            <Text style={[s.rowText, s.rowTextBlock]}>
              {t("settings.reminder_time")}
            </Text>
            <Text style={s.rowValue}>{formatTime(reminderTime)}</Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={colors.textSubtle}
            />
          </Pressable>
        )}
        {showTimePicker && (
          <DateTimePicker
            value={reminderTime}
            mode="time"
            is24Hour
            display={Platform.OS === "ios" ? "spinner" : "default"}
            themeVariant={isDark ? "dark" : "light"}
            onChange={(_event, date) => {
              setShowTimePicker(Platform.OS === "ios");
              if (date) changeReminderTime(date);
            }}
          />
        )}
      </View>

      <Text style={s.sectionLabel}>{t("common.language")}</Text>
      <View style={s.group} accessibilityRole="radiogroup">
        {LANGUAGES.map((code, i) => {
          const selected = language === code;
          return (
            <Pressable
              key={code}
              onPress={() => changeLanguage(code)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              style={({ pressed }) => [
                s.row,
                i < LANGUAGES.length - 1 && s.rowDivider,
                pressed && s.pressed,
              ]}
            >
              <Text style={[s.rowText, s.rowTextBlock]}>
                {t(`common.languages.${code}`)}
              </Text>
              {selected && (
                <Ionicons name="checkmark" size={20} color={colors.accent} />
              )}
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
