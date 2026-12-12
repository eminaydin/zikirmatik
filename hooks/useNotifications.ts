import { useEffect } from "react";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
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

let channelReady: Promise<void> | null = null;

// Android needs a channel before anything is shown. Created once, however many screens ask.
function ensureChannel() {
  if (Platform.OS !== "android") return Promise.resolve();
  if (!channelReady) {
    channelReady = Notifications.setNotificationChannelAsync("default", {
      name: "default",
      // eslint-plugin-import cannot read the enum in expo-notifications' new build output; it exists at runtime.
      // eslint-disable-next-line import/namespace
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    })
      .then(() => undefined)
      .catch((e) => {
        channelReady = null;
        console.warn("Could not create the notification channel", e);
      });
  }
  return channelReady;
}

let permissionRequest: Promise<boolean> | null = null;

// Asks for permission only when someone turns the reminder on, and never twice at once
// (a second request while the first dialog is open is rejected by the system).
export function ensureNotificationPermission(): Promise<boolean> {
  if (!permissionRequest) {
    permissionRequest = (async () => {
      const current = await Notifications.getPermissionsAsync();
      if (current.granted) return true;
      if (!current.canAskAgain) return false;
      const asked = await Notifications.requestPermissionsAsync();
      return asked.granted;
    })().finally(() => {
      permissionRequest = null;
    });
  }
  return permissionRequest;
}

export function useNotifications() {
  useEffect(() => {
    ensureChannel();
  }, []);

  const scheduleDailyNotification = async (hour: number, minute: number) => {
    await ensureChannel();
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
        channelId: "default",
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
