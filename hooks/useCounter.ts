import { useState, useCallback, useEffect, useRef } from "react";
import { Alert, Dimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import * as StoreReview from "expo-store-review";
import { useFocusEffect } from "expo-router";
import {
  useSharedValue,
  withTiming,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { useReminder } from "./useReminder";
import { HistoryItem, ZikirData } from "../types/zikir";
import { dailyTotals, dayKey, recordInHistory } from "../utils/dailyCounts";

const { width } = Dimensions.get("window");
export const SIDEBAR_WIDTH = Math.min(width * 0.8, 320);

const countToday = (history: HistoryItem[]) =>
  dailyTotals(history).get(dayKey(new Date())) || 0;

// Shown at the bottom of the home screen when there are not enough recent dhikrs yet.
// The first one is also what a new install starts with. Names come from the translations.
const QUICK_PICKS = [
  { key: "subhanallah", arabic: "سُبْحَانَ اللَّهِ", target: 33 },
  { key: "alhamdulillah", arabic: "الْحَمْدُ لِلَّهِ", target: 33 },
  { key: "allahu_akbar", arabic: "اللَّهُ أَكْبَرُ", target: 33 },
];
const quickPicks = (t: TFunction): Omit<ZikirData, "id" | "count">[] =>
  QUICK_PICKS.map(({ key, ...pick }) => ({
    ...pick,
    text: t(`common_dhikrs.${key}`),
  }));
const defaultZikir = (t: TFunction): ZikirData => ({
  ...quickPicks(t)[0],
  id: "default",
  count: 0,
});

const RECENT_LIMIT = 3;

// After the rating window was shown, wait this long before showing it again.
const RATE_PROMPT_INTERVAL = 30 * 24 * 60 * 60 * 1000;

// Older versions gave every pick of the same suggestion the same id, so one id could
// appear several times. Keep the newest entry's id and give the older ones their own.
const fixDuplicateIds = (history: HistoryItem[]) => {
  const seen = new Set<string>();
  let changed = false;
  for (let i = history.length - 1; i >= 0; i--) {
    const id = history[i].id;
    if (seen.has(id)) {
      history[i] = { ...history[i], id: `${id}_${i}` };
      changed = true;
    }
    seen.add(history[i].id);
  }
  return changed;
};
const FREE_ROUND = 33;

export function useCounter() {
  const { t } = useTranslation();
  const reminder = useReminder();

  const [zikir, setZikir] = useState<ZikirData>(() => defaultZikir(t));
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRateModalVisible, setIsRateModalVisible] = useState(false);
  const [todayCount, setTodayCount] = useState(0);
  const [others, setOthers] = useState<ZikirData[]>([]);

  const scale = useSharedValue(1);
  const sidebarTranslateX = useSharedValue(-SIDEBAR_WIDTH);
  const sidebarOpacity = useSharedValue(0);
  const progressValue = useSharedValue(0);

  const isFinished = zikir.target > 0 && zikir.count >= zikir.target;

  useEffect(() => {
    // Free mode has no target, so the ring fills once every FREE_ROUND counts.
    const progress =
      zikir.target > 0
        ? Math.min(zikir.count / zikir.target, 1)
        : zikir.count === 0
          ? 0
          : (((zikir.count - 1) % FREE_ROUND) + 1) / FREE_ROUND;
    progressValue.set(withTiming(progress, { duration: 300 }));
  }, [zikir.count, zikir.target, progressValue]);

  const loadInitialData = useCallback(async () => {
    const [savedZikir, savedHaptics, savedHistory] = await Promise.all([
      AsyncStorage.getItem("selected_zikir"),
      AsyncStorage.getItem("haptics_enabled"),
      AsyncStorage.getItem("zikir_history"),
    ]);

    const current: ZikirData = savedZikir
      ? JSON.parse(savedZikir)
      : defaultZikir(t);
    setZikir(current);
    if (savedHaptics !== null) setHapticsEnabled(savedHaptics === "true");
    const history: HistoryItem[] = savedHistory ? JSON.parse(savedHistory) : [];
    if (fixDuplicateIds(history)) {
      await AsyncStorage.setItem("zikir_history", JSON.stringify(history));
    }
    setTodayCount(countToday(history));

    // Unfinished dhikrs, newest first, then a few common ones to fill the row.
    // Compare the Arabic too: the same dhikr is spelled differently in each language.
    const seen = new Set([current.id, current.text]);
    if (current.arabic) seen.add(current.arabic);
    const recent: ZikirData[] = [];
    const sorted = [...history].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
    for (const h of sorted) {
      if (recent.length >= RECENT_LIMIT - 1) break;
      if (h.isFinished || seen.has(h.id) || seen.has(h.text)) continue;
      if (h.arabic && seen.has(h.arabic)) continue;
      seen.add(h.id);
      seen.add(h.text);
      if (h.arabic) seen.add(h.arabic);
      recent.push({
        id: h.id,
        text: h.text,
        arabic: h.arabic,
        target: h.target,
        count: h.count,
      });
    }
    for (const q of quickPicks(t)) {
      if (recent.length >= RECENT_LIMIT - 1) break;
      if (seen.has(q.text) || (q.arabic && seen.has(q.arabic))) continue;
      recent.push({ ...q, id: "", count: 0 });
    }
    setOthers(recent);
  }, [t]);

  useFocusEffect(
    useCallback(() => {
      loadInitialData();
    }, [loadInitialData]),
  );

  const save = useCallback(async (updated: ZikirData) => {
    setZikir(updated);
    await AsyncStorage.setItem("selected_zikir", JSON.stringify(updated));
  }, []);

  // Saves run one after another, so fast taps cannot overwrite each other's counts.
  const pendingSave = useRef<Promise<void>>(Promise.resolve());
  const updateHistory = useCallback(
    (data: ZikirData, previousCount?: number) => {
      pendingSave.current = pendingSave.current.then(async () => {
        try {
          const stored = await AsyncStorage.getItem("zikir_history");
          const history = recordInHistory(
            stored ? JSON.parse(stored) : [],
            data,
            previousCount,
          );
          await AsyncStorage.setItem("zikir_history", JSON.stringify(history));
          setTodayCount(countToday(history));
        } catch (e) {
          console.error(e);
        }
      });
      return pendingSave.current;
    },
    [],
  );

  const handlePress = useCallback(async () => {
    if (isFinished) return;

    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    scale.set(
      withSequence(
        withTiming(0.97, { duration: 60 }),
        withSpring(1, { damping: 20, stiffness: 400 }),
      ),
    );

    const newCount = zikir.count + 1;
    const updatedZikir = { ...zikir, count: newCount };
    await save(updatedZikir);
    await updateHistory(updatedZikir, zikir.count);

    if (newCount === zikir.target) {
      if (hapticsEnabled) {
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success,
        );
      }
      try {
        const [hasRated, promptedAt] = await Promise.all([
          AsyncStorage.getItem("has_rated_app"),
          AsyncStorage.getItem("rate_prompted_at"),
        ]);
        const isDue = Date.now() - Number(promptedAt) >= RATE_PROMPT_INTERVAL;
        if (!hasRated && isDue && (await StoreReview.hasAction())) {
          await AsyncStorage.setItem("rate_prompted_at", String(Date.now()));
          setIsRateModalVisible(true);
        }
      } catch (e) {
        console.warn("Error requesting review", e);
      }
    }
  }, [zikir, isFinished, hapticsEnabled, save, updateHistory, scale]);

  const resetCount = useCallback(async () => {
    if (hapticsEnabled) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }

    const newZikir = isFinished
      ? { ...zikir, id: Date.now().toString(), count: 0 }
      : { ...zikir, count: 0 };

    await save(newZikir);
    await updateHistory(newZikir);
  }, [zikir, isFinished, hapticsEnabled, save, updateHistory]);

  // Resetting an unfinished count cannot be undone, so ask first.
  const confirmReset = useCallback(() => {
    if (zikir.count === 0) return;
    if (isFinished) {
      resetCount();
      return;
    }
    Alert.alert(t("home.reset_confirm_title"), t("home.reset_confirm_body"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("home.reset"), style: "destructive", onPress: resetCount },
    ]);
  }, [zikir.count, isFinished, resetCount, t]);

  const animateSidebar = useCallback(
    (open: boolean) => {
      setIsSidebarOpen(open);
      sidebarTranslateX.set(
        withTiming(open ? 0 : -SIDEBAR_WIDTH, {
          duration: 250,
        }),
      );
      sidebarOpacity.set(withTiming(open ? 1 : 0, { duration: 250 }));
    },
    [sidebarOpacity, sidebarTranslateX],
  );

  useEffect(() => {
    if (!isSidebarOpen) return;
    AsyncStorage.getItem("zikir_history")
      .then((val) => setTodayCount(countToday(val ? JSON.parse(val) : [])))
      .catch((e) => console.warn("Could not read today's count", e));
  }, [isSidebarOpen]);

  const toggleSidebar = useCallback(
    () => animateSidebar(!isSidebarOpen),
    [animateSidebar, isSidebarOpen],
  );

  const startFreeMode = useCallback(async () => {
    animateSidebar(false);
    if (zikir.target === 0) return;

    const freeZikir: ZikirData = {
      id: "free_" + Date.now(),
      text: t("menu.free_mode"),
      target: 0,
      count: 0,
    };
    await save(freeZikir);
    await updateHistory(freeZikir);
    if (hapticsEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, [zikir.target, hapticsEnabled, save, updateHistory, animateSidebar, t]);

  // Switch to another dhikr from the row at the bottom of the home screen.
  const switching = useRef(false);
  const switchTo = useCallback(
    async (item: ZikirData) => {
      // Ignore taps while a switch is still being saved.
      if (switching.current) return;
      switching.current = true;
      try {
        if (hapticsEnabled) Haptics.selectionAsync().catch(() => {});
        const next = item.id ? item : { ...item, id: "quick_" + Date.now() };
        // Swap places right away, so the picked dhikr is never in the row twice.
        setOthers((prev) => prev.map((o) => (o === item ? zikir : o)));
        await save(next);
        await updateHistory(next);
        await loadInitialData();
      } catch (e) {
        console.warn("Could not switch dhikr", e);
      } finally {
        switching.current = false;
      }
    },
    [zikir, hapticsEnabled, save, updateHistory, loadInitialData],
  );

  const toggleHaptics = async () => {
    const newState = !hapticsEnabled;
    setHapticsEnabled(newState);
    await AsyncStorage.setItem("haptics_enabled", newState.toString());
    if (newState) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return {
    zikir,
    isFinished,
    hapticsEnabled,
    isSidebarOpen,
    isRateModalVisible,
    todayCount,
    others,
    switchTo,
    reminderEnabled: reminder.reminderEnabled,
    reminderTime: reminder.reminderTime,
    toggleReminder: reminder.toggleReminder,
    changeReminderTime: reminder.changeReminderTime,
    scale,
    sidebarTranslateX,
    sidebarOpacity,
    progressValue,
    setIsSidebarOpen,
    setIsRateModalVisible,
    handlePress,
    confirmReset,
    startFreeMode,
    toggleSidebar,
    animateSidebar,
    toggleHaptics,
    t,
  };
}
