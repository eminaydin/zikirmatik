import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useNotifications } from "./useNotifications";

const defaultTime = () => new Date(new Date().setHours(20, 0, 0, 0));

// Daily reminder state, shared by the side menu and the settings screen.
export function useReminder() {
  const { scheduleDailyNotification, cancelAllNotifications } =
    useNotifications();
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(defaultTime);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("notification_time").then((val) => {
        if (val) {
          const { hour, minute } = JSON.parse(val);
          const date = new Date();
          date.setHours(hour, minute, 0, 0);
          setReminderTime(date);
          setReminderEnabled(true);
        } else {
          setReminderEnabled(false);
        }
      });
    }, []),
  );

  const toggleReminder = async (value: boolean) => {
    setReminderEnabled(value);
    if (value) {
      await scheduleDailyNotification(
        reminderTime.getHours(),
        reminderTime.getMinutes(),
      );
    } else {
      await cancelAllNotifications();
    }
  };

  const changeReminderTime = async (date: Date) => {
    setReminderTime(date);
    if (reminderEnabled) {
      await scheduleDailyNotification(date.getHours(), date.getMinutes());
    }
  };

  return { reminderEnabled, reminderTime, toggleReminder, changeReminderTime };
}
