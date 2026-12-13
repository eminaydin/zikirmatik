import React, { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { Amiri_400Regular, Amiri_700Bold } from "@expo-google-fonts/amiri";
import "../i18n";
import { useTranslation } from "react-i18next";
import { useTheme, loadThemePreference } from "../hooks/useTheme";
import { Fonts } from "../constants/Colors";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Amiri_400Regular,
    Amiri_700Bold,
  });
  // Wait for the saved theme too, so the app does not flash the wrong colours.
  const [themeLoaded, setThemeLoaded] = useState(false);
  useEffect(() => {
    loadThemePreference().finally(() => setThemeLoaded(true));
  }, []);
  const ready = (fontsLoaded || !!fontError) && themeLoaded;

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => {});
  }, [colors.background]);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        id="root"
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: {
            fontFamily: Fonts.semibold,
            color: colors.text,
            fontSize: 17,
          },
          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerBackButtonDisplayMode: "minimal",
          gestureEnabled: true,
          animation: "slide_from_right",
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ headerShown: false, title: t("common.app_name") }}
        />
        <Stack.Screen
          name="list"
          options={{ title: t("list.title"), presentation: "modal" }}
        />
        <Stack.Screen
          name="new"
          options={{ title: t("new_zikir.title"), presentation: "modal" }}
        />
        <Stack.Screen
          name="settings"
          options={{ title: t("settings.title") }}
        />
        <Stack.Screen name="history" options={{ title: t("history.title") }} />
        <Stack.Screen
          name="whats-new"
          options={{
            headerShown: false,
            presentation: "modal",
            gestureEnabled: false,
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
