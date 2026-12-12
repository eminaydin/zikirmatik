import { useState, useCallback, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { HistoryItem } from "../types/zikir";

const dayKey = (d: Date) => d.toDateString();

export interface HistorySection {
  title: string;
  data: HistoryItem[];
}

// History list plus the summary numbers and 7-day chart shown above it.
export function useHistory() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const loadHistory = useCallback(async () => {
    const val = await AsyncStorage.getItem("zikir_history");
    const parsed: HistoryItem[] = val ? JSON.parse(val) : [];
    parsed.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
    setHistory(parsed);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory]),
  );

  const { sections, summary, week } = useMemo(() => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const totals = new Map<string, number>();
    const groups = new Map<string, HistoryItem[]>();
    for (const item of history) {
      const key = dayKey(new Date(item.date));
      totals.set(key, (totals.get(key) || 0) + item.count);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(item);
    }

    const titleFor = (key: string) => {
      if (key === dayKey(today)) return t("history.section_today");
      if (key === dayKey(yesterday)) return t("history.section_yesterday");
      return new Date(key).toLocaleDateString(i18n.language, {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    };

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      days.push({
        label: d.toLocaleDateString(i18n.language, { weekday: "short" }),
        count: totals.get(dayKey(d)) || 0,
        isToday: i === 0,
      });
    }

    return {
      sections: [...groups.entries()].map(([key, data]) => ({
        title: titleFor(key),
        data,
      })),
      summary: {
        today: totals.get(dayKey(today)) || 0,
        week: days.reduce((sum, d) => sum + d.count, 0),
        completed: history.filter((h) => h.isFinished).length,
      },
      week: { days, max: Math.max(...days.map((d) => d.count), 1) },
    };
  }, [history, i18n.language, t]);

  const deleteItem = async (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    await AsyncStorage.setItem("zikir_history", JSON.stringify(updated));
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const clearHistory = () => {
    if (history.length === 0) return;
    Alert.alert(
      t("history.clear_confirm_title"),
      t("history.clear_confirm_body"),
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.yes_delete"),
          style: "destructive",
          onPress: async () => {
            setHistory([]);
            await AsyncStorage.removeItem("zikir_history");
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success,
            );
          },
        },
      ],
    );
  };

  const resumeItem = async (item: HistoryItem) => {
    if (item.isFinished) return;
    await Haptics.selectionAsync();
    await AsyncStorage.setItem(
      "selected_zikir",
      JSON.stringify({
        id: item.id,
        text: item.text,
        arabic: item.arabic,
        count: item.count,
        target: item.target,
      }),
    );
    router.back();
  };

  const editItem = (item: HistoryItem) => {
    router.push({
      pathname: "/new",
      params: {
        id: item.id,
        text: item.text,
        arabic: item.arabic ?? "",
        target: item.target.toString(),
      },
    });
  };

  return {
    sections,
    summary,
    week,
    isEmpty: history.length === 0,
    deleteItem,
    clearHistory,
    resumeItem,
    editItem,
  };
}
