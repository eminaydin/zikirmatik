import { useMemo, useSyncExternalStore } from "react";
import { Appearance, useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, Palette } from "../constants/Colors";

export type ThemePreference = "system" | "light" | "dark";
export const THEME_PREFERENCES: ThemePreference[] = ["system", "light", "dark"];
const STORAGE_KEY = "theme_preference";

// The chosen theme lives in one small store, so every screen switches together.
let preference: ThemePreference = "system";
const listeners = new Set<() => void>();

const applyPreference = (value: ThemePreference) => {
  preference = value;
  // Native pieces (alerts, the time picker) follow this too.
  Appearance.setColorScheme(value === "system" ? "auto" : value);
  listeners.forEach((l) => l());
};

export async function loadThemePreference() {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") applyPreference(saved);
}

export async function setThemePreference(value: ThemePreference) {
  applyPreference(value);
  await AsyncStorage.setItem(STORAGE_KEY, value);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useThemePreference() {
  return useSyncExternalStore(subscribe, () => preference);
}

export function useTheme() {
  const system = useColorScheme();
  const chosen = useThemePreference();
  const isDark = chosen === "system" ? system !== "light" : chosen === "dark";
  return { colors: isDark ? Colors.dark : Colors.light, isDark };
}

// Builds a StyleSheet from the current palette and rebuilds it only when the theme changes.
export function useThemedStyles<T>(factory: (colors: Palette) => T): T {
  const { colors } = useTheme();
  return useMemo(() => factory(colors), [factory, colors]);
}
