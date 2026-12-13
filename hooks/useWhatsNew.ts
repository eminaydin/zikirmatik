import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { useRouter } from "expo-router";

const SEEN_KEY = "whats_new_seen_version";
export const APP_VERSION = Constants.expoConfig?.version ?? "0.0.0";

// Keys that only exist once someone has used an earlier version of the app.
const EXISTING_USER_KEYS = [
  "selected_zikir",
  "zikir_history",
  "haptics_enabled",
  "user_language",
  "notification_time",
];

export async function markWhatsNewSeen() {
  await AsyncStorage.setItem(SEEN_KEY, APP_VERSION);
}

// Opens the "What's new" screen once per version, for people who used an earlier version.
// A fresh install skips it: there is nothing "new" for them yet.
export function useWhatsNew() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const seen = await AsyncStorage.getItem(SEEN_KEY);
      if (seen === APP_VERSION) return;

      const existing = await AsyncStorage.multiGet(EXISTING_USER_KEYS);
      const isExistingUser = existing.some(([, value]) => value !== null);
      if (!isExistingUser) {
        await markWhatsNewSeen();
        return;
      }
      if (!cancelled) router.push("/whats-new");
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);
}
