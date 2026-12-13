import { useEffect } from "react";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "../i18n";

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

const TIME_KEY = "notification_time";

// Scheduling cancels and re-creates the reminder. Two runs at the same time
// could leave two reminders a day, so they wait for each other.
let queue: Promise<unknown> = Promise.resolve();
function serial<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

function scheduleDaily(hour: number, minute: number) {
  return serial(async () => {
    await ensureChannel();
    await Notifications.cancelAllScheduledNotificationsAsync();

    // The text is fixed when the reminder is scheduled, in the app's current language.
    await Notifications.scheduleNotificationAsync({
      content: {
        title: i18n.t("notifications.daily_title"),
        body: i18n.t("notifications.daily_body"),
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

    await AsyncStorage.setItem(TIME_KEY, JSON.stringify({ hour, minute }));
  });
}

// Re-creates an existing reminder so its text follows the app language.
// Also fixes reminders scheduled by older versions, which were always Turkish.
async function refreshDailyReminder() {
  try {
    const saved = await AsyncStorage.getItem(TIME_KEY);
    if (!saved) return;
    const { granted } = await Notifications.getPermissionsAsync();
    if (!granted) return;
    const { hour, minute } = JSON.parse(saved);
    await scheduleDaily(hour, minute);
  } catch (e) {
    console.warn("Could not update the reminder", e);
  }
}

i18n.on("languageChanged", refreshDailyReminder);
refreshDailyReminder();

export function useNotifications() {
  useEffect(() => {
    ensureChannel();
  }, []);

  const scheduleDailyNotification = (hour: number, minute: number) =>
    scheduleDaily(hour, minute);

  const cancelAllNotifications = () =>
    serial(async () => {
      await Notifications.cancelAllScheduledNotificationsAsync();
      await AsyncStorage.removeItem(TIME_KEY);
    });

  return {
    scheduleDailyNotification,
    cancelAllNotifications,
  };
}
