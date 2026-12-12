import React from "react";
import { Platform, Pressable, Text } from "react-native";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { useTranslation } from "react-i18next";
import { makeCommonStyles } from "../styles/common.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface ReminderTimeButtonProps {
  value: Date;
  onChange: (date: Date) => void;
}

const formatTime = (d: Date) =>
  `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;

// A small time chip: tap it to pick the reminder time.
// iOS uses its own compact picker; Android opens the system clock dialog.
export const ReminderTimeButton: React.FC<ReminderTimeButtonProps> = ({
  value,
  onChange,
}) => {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const styles = useThemedStyles(makeCommonStyles);

  if (Platform.OS === "ios") {
    return (
      <DateTimePicker
        value={value}
        mode="time"
        display="compact"
        accentColor={colors.accent}
        themeVariant={isDark ? "dark" : "light"}
        onValueChange={(_event, date) => onChange(date)}
        accessibilityLabel={t("settings.reminder_time")}
      />
    );
  }

  return (
    <Pressable
      onPress={() =>
        DateTimePickerAndroid.open({
          value,
          mode: "time",
          is24Hour: true,
          onValueChange: (_event, date) => onChange(date),
          onError: (e) => console.warn("Time picker failed", e),
        })
      }
      accessibilityRole="button"
      accessibilityLabel={`${t("settings.reminder_time")}: ${formatTime(value)}`}
      style={({ pressed }) => [styles.timeChip, pressed && styles.pressed]}
    >
      <Text style={styles.timeChipText}>{formatTime(value)}</Text>
    </Pressable>
  );
};
