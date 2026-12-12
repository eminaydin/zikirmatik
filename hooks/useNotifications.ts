import { useEffect } from "react";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import AsyncStorage from "@react-native-async-storage/async-storage";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function useNotifications() {
  useEffect(() => {
    setupNotificationsAsync();
  }, []);

  const scheduleDailyNotification = async (hour: number, minute: number) => {
    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Huzur Vakti ✨",
        body: "Kalpler ancak Allah'ı anmakla huzur bulur. Kısa bir zikir molasına ne dersin? 🌙",
        sound: "default",
      },
      trigger: {
        hour,
        minute,
        repeats: true,
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
      } as Notifications.DailyTriggerInput,
    });

    await AsyncStorage.setItem(
      "notification_time",
      JSON.stringify({ hour, minute }),
    );
  };

  const cancelAllNotifications = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.removeItem("notification_time");
  };

  return {
    scheduleDailyNotification,
    cancelAllNotifications,
  };
}

// The app only schedules local notifications: set up the Android channel and ask for permission.
async function setupNotificationsAsync() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      // eslint-plugin-import cannot read the enum in expo-notifications' new build output; it exists at runtime.
      // eslint-disable-next-line import/namespace
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      await Notifications.requestPermissionsAsync();
    }
  }
}
