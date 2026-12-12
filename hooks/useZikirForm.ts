import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { HistoryItem } from "../types/zikir";

export const TARGET_PRESETS = [33, 99, 100, 1000];
export type TargetChoice = number | "custom" | "none";

const choiceFor = (target: number): TargetChoice =>
  target === 0 ? "none" : TARGET_PRESETS.includes(target) ? target : "custom";

// Create a new dhikr, or edit one from history when an id is passed.
export function useZikirForm() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    text?: string;
    arabic?: string;
    target?: string;
  }>();
  const initialTarget = params.target ? parseInt(params.target, 10) : 33;

  const [text, setText] = useState(params.text ?? "");
  const [arabic, setArabic] = useState(params.arabic ?? "");
  const [choice, setChoice] = useState<TargetChoice>(choiceFor(initialTarget));
  const [customTarget, setCustomTarget] = useState(
    choiceFor(initialTarget) === "custom" ? String(initialTarget) : "",
  );

  const target =
    choice === "none"
      ? 0
      : choice === "custom"
        ? parseInt(customTarget, 10) || 0
        : choice;

  const canSave = text.trim().length > 0 && (choice !== "custom" || target > 0);

  const handleSave = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert(t("common.warning"), t("new_zikir.error_empty"));
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("zikir_history");
      let history: HistoryItem[] = stored ? JSON.parse(stored) : [];
      const fields = { text: trimmed, arabic: arabic.trim(), target };

      if (params.id) {
        history = history.map((item) =>
          item.id === params.id ? { ...item, ...fields } : item,
        );

        const currentSelected = await AsyncStorage.getItem("selected_zikir");
        if (currentSelected) {
          const parsed = JSON.parse(currentSelected);
          if (parsed.id === params.id) {
            await AsyncStorage.setItem(
              "selected_zikir",
              JSON.stringify({ ...parsed, ...fields }),
            );
          }
        }
      } else {
        const newItem: HistoryItem = {
          id: Date.now().toString(),
          ...fields,
          count: 0,
          date: new Date().toISOString(),
          isFinished: false,
        };
        history.push(newItem);
        await AsyncStorage.setItem("selected_zikir", JSON.stringify(newItem));
      }

      await AsyncStorage.setItem("zikir_history", JSON.stringify(history));
      router.back();
    } catch (error) {
      console.error(error);
    }
  };

  return {
    text,
    setText,
    arabic,
    setArabic,
    choice,
    setChoice,
    customTarget,
    setCustomTarget,
    target,
    canSave,
    handleSave,
    isEdit: !!params.id,
  };
}
