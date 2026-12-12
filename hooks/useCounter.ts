import { useState, useCallback, useEffect } from "react";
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
import { useTranslation } from "react-i18next";
import { useReminder } from "./useReminder";
import { HistoryItem, ZikirData } from "../types/zikir";

const { width } = Dimensions.get("window");
export const SIDEBAR_WIDTH = Math.min(width * 0.8, 320);

const DEFAULT_ZIKIR: ZikirData = {
  id: "default",
  text: "Subhanallah",
  arabic: "سُبْحَانَ اللَّهِ",
  target: 33,
  count: 0,
};

const isToday = (iso: string) =>
  new Date(iso).toDateString() === new Date().toDateString();

export function useCounter() {
  const { t } = useTranslation();
  const reminder = useReminder();

  const [zikir, setZikir] = useState<ZikirData>(DEFAULT_ZIKIR);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRateModalVisible, setIsRateModalVisible] = useState(false);
  const [todayCount, setTodayCount] = useState(0);

  const scale = useSharedValue(1);
  const sidebarTranslateX = useSharedValue(-SIDEBAR_WIDTH);
  const sidebarOpacity = useSharedValue(0);
  const progressValue = useSharedValue(0);

  const isFinished = zikir.target > 0 && zikir.count >= zikir.target;

  useEffect(() => {
    progressValue.value = withTiming(
      zikir.target > 0 ? Math.min(zikir.count / zikir.target, 1) : 0,
      { duration: 300 },
    );
  }, [zikir.count, zikir.target, progressValue]);

  const loadInitialData = useCallback(async () => {
    const [savedZikir, savedHaptics, savedHistory] = await Promise.all([
      AsyncStorage.getItem("selected_zikir"),
      AsyncStorage.getItem("haptics_enabled"),
      AsyncStorage.getItem("zikir_history"),
    ]);

    if (savedZikir) setZikir(JSON.parse(savedZikir));
    if (savedHaptics !== null) setHapticsEnabled(savedHaptics === "true");
    const history: HistoryItem[] = savedHistory ? JSON.parse(savedHistory) : [];
    setTodayCount(
      history
        .filter((h) => isToday(h.date))
        .reduce((sum, h) => sum + h.count, 0),
    );
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadInitialData();
    }, [loadInitialData]),
  );

  const save = useCallback(async (updated: ZikirData) => {
    setZikir(updated);
    await AsyncStorage.setItem("selected_zikir", JSON.stringify(updated));
  }, []);

  const updateHistory = useCallback(async (data: ZikirData) => {
    try {
      const historyVal = await AsyncStorage.getItem("zikir_history");
      const history: HistoryItem[] = historyVal ? JSON.parse(historyVal) : [];
      const index = history.findIndex((h) => h.id === data.id);
      const entry = {
        count: data.count,
        target: data.target,
        arabic: data.arabic,
        isFinished: data.target > 0 && data.count >= data.target,
        date: new Date().toISOString(),
      };

      if (index !== -1) {
        history[index] = { ...history[index], ...entry };
      } else {
        history.push({
          id: data.id || Date.now().toString(),
          text: data.text,
          ...entry,
        });
      }
      await AsyncStorage.setItem("zikir_history", JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handlePress = useCallback(async () => {
    if (isFinished) return;

    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    scale.value = withSequence(
      withTiming(0.97, { duration: 60 }),
      withSpring(1, { damping: 20, stiffness: 400 }),
    );

    const newCount = zikir.count + 1;
    const updatedZikir = { ...zikir, count: newCount };
    setTodayCount((c) => c + 1);
    await save(updatedZikir);
    await updateHistory(updatedZikir);

    if (newCount === zikir.target) {
      if (hapticsEnabled) {
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success,
        );
      }
      try {
        const hasRated = await AsyncStorage.getItem("has_rated_app");
        if (!hasRated && (await StoreReview.hasAction())) {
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
      sidebarTranslateX.value = withTiming(open ? 0 : -SIDEBAR_WIDTH, {
        duration: 250,
      });
      sidebarOpacity.value = withTiming(open ? 1 : 0, { duration: 250 });
    },
    [sidebarOpacity, sidebarTranslateX],
  );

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
    reminderEnabled: reminder.reminderEnabled,
    reminderTime: reminder.reminderTime,
    toggleReminder: reminder.toggleReminder,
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
