import { useState, useCallback } from "react";
import { Alert, Linking } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  useNotifications,
  ensureNotificationPermission,
} from "./useNotifications";

const defaultTime = () => new Date(new Date().setHours(20, 0, 0, 0));

// Daily reminder state, shared by the side menu and the settings screen.
// Every call here is caught: a failed schedule shows a message instead of an unhandled error.
export function useReminder() {
  const { t } = useTranslation();
  const { scheduleDailyNotification, cancelAllNotifications } =
    useNotifications();
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(defaultTime);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("notification_time")
        .then((val) => {
          if (val) {
            const { hour, minute } = JSON.parse(val);
            const date = new Date();
            date.setHours(hour, minute, 0, 0);
            setReminderTime(date);
            setReminderEnabled(true);
          } else {
            setReminderEnabled(false);
          }
        })
        .catch((e) => console.warn("Could not read the reminder time", e));
    }, []),
  );

  const showPermissionAlert = () =>
    Alert.alert(t("reminder.permission_title"), t("reminder.permission_body"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("reminder.open_settings"),
        onPress: () => Linking.openSettings().catch(() => {}),
      },
    ]);

  // Turns the reminder on at the given time. Returns whether it worked.
  const schedule = async (date: Date) => {
    try {
      if (!(await ensureNotificationPermission())) {
        showPermissionAlert();
        return false;
      }
      await scheduleDailyNotification(date.getHours(), date.getMinutes());
      return true;
    } catch (e) {
      console.warn("Could not schedule the reminder", e);
      Alert.alert(t("common.warning"), t("reminder.error"));
      return false;
    }
  };

  const toggleReminder = async (value: boolean) => {
    setReminderEnabled(value);
    if (value) {
      if (!(await schedule(reminderTime))) setReminderEnabled(false);
      return;
    }
    try {
      await cancelAllNotifications();
    } catch (e) {
      console.warn("Could not cancel the reminder", e);
    }
  };

  // Picking a time also turns the reminder on: that is what someone choosing a time wants.
  const changeReminderTime = async (date: Date) => {
    setReminderTime(date);
    setReminderEnabled(true);
    if (!(await schedule(date))) setReminderEnabled(false);
  };

  return { reminderEnabled, reminderTime, toggleReminder, changeReminderTime };
}
