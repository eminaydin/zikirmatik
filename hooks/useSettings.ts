import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useFocusEffect } from "expo-router";
import { useTranslation } from "react-i18next";

export const LANGUAGES = ["tr", "en", "de", "fr", "ru", "bs"] as const;

// App-wide preferences shown on the settings screen.
export function useSettings() {
  const { i18n } = useTranslation();
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("haptics_enabled").then((val) => {
        if (val !== null) setHapticsEnabled(val === "true");
      });
    }, []),
  );

  const toggleHaptics = async (value: boolean) => {
    setHapticsEnabled(value);
    await AsyncStorage.setItem("haptics_enabled", value.toString());
    if (value) await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const changeLanguage = async (lng: string) => {
    try {
      await i18n.changeLanguage(lng);
      await AsyncStorage.setItem("user_language", lng);
    } catch (error) {
      console.error("Error changing language:", error);
    }
  };

  return {
    hapticsEnabled,
    toggleHaptics,
    language: i18n.language,
    changeLanguage,
  };
}
