import { useMemo } from "react";
import { useColorScheme } from "react-native";
import { Colors, Palette } from "../constants/Colors";

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme !== "light";
  return { colors: isDark ? Colors.dark : Colors.light, isDark };
}

// Builds a StyleSheet from the current palette and rebuilds it only when the theme changes.
export function useThemedStyles<T>(factory: (colors: Palette) => T): T {
  const { colors } = useTheme();
  return useMemo(() => factory(colors), [factory, colors]);
}
