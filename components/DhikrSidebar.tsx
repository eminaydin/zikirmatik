import React from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Switch,
  ViewStyle,
} from "react-native";
import Animated, { AnimatedStyle } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Href } from "expo-router";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { makeDrawerStyles } from "../styles/drawer.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { SIDEBAR_WIDTH } from "../hooks/useCounter";
import { ReminderTimeButton } from "./ReminderTimeButton";
import { ThemeSelector } from "./ThemeSelector";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

interface DhikrSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sidebarStyle: AnimatedStyle<ViewStyle>;
  overlayStyle: AnimatedStyle<ViewStyle>;
  todayCount: number;
  hapticsEnabled: boolean;
  toggleHaptics: () => void;
  reminderEnabled: boolean;
  reminderTime: Date;
  toggleReminder: (value: boolean) => void;
  changeReminderTime: (date: Date) => void;
  startFreeMode: () => void;
  openRateModal: () => void;
}

export const DhikrSidebar: React.FC<DhikrSidebarProps> = ({
  isOpen,
  onClose,
  sidebarStyle,
  overlayStyle,
  todayCount,
  hapticsEnabled,
  toggleHaptics,
  reminderEnabled,
  reminderTime,
  toggleReminder,
  changeReminderTime,
  startFreeMode,
  openRateModal,
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeDrawerStyles);
  const insets = useSafeAreaInsets();

  const go = (href: Href) => {
    onClose();
    router.push(href);
  };

  const navItems: { icon: IoniconName; label: string; onPress: () => void }[] =
    [
      {
        icon: "add-circle-outline",
        label: t("menu.new_zikir"),
        onPress: () => go("/new"),
      },
      {
        icon: "book-outline",
        label: t("menu.recommendations"),
        onPress: () => go("/list"),
      },
      {
        icon: "infinite-outline",
        label: t("menu.free_mode"),
        onPress: startFreeMode,
      },
      {
        icon: "time-outline",
        label: t("menu.history_stats"),
        onPress: () => go("/history"),
      },
      {
        icon: "options-outline",
        label: t("settings.title"),
        onPress: () => go("/settings"),
      },
      {
        icon: "star-outline",
        label: t("menu.rate_app"),
        onPress: () => {
          onClose();
          openRateModal();
        },
      },
    ];

  const switchColors = { false: colors.border, true: colors.accent };

  return (
    <>
      <Animated.View
        style={[styles.overlay, overlayStyle]}
        pointerEvents={isOpen ? "auto" : "none"}
      >
        <Pressable
          style={styles.overlayPressable}
          onPress={onClose}
          accessibilityLabel={t("a11y.close")}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.drawer,
          {
            width: SIDEBAR_WIDTH,
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 12,
          },
          sidebarStyle,
        ]}
        accessibilityViewIsModal={isOpen}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.appName}>{t("common.app_name")}</Text>
            <Text style={styles.todayText}>
              {t("menu.today_count", { count: todayCount })}
            </Text>
          </View>

          <View style={styles.nav}>
            {navItems.map((item) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.navItem,
                  pressed && styles.navItemPressed,
                ]}
              >
                <Ionicons name={item.icon} size={21} color={colors.accent} />
                <Text style={styles.navText}>{item.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.divider} />
          <Text style={styles.sectionLabel}>{t("menu.quick_settings")}</Text>

          <View style={styles.toggleRow}>
            <Ionicons
              name="phone-portrait-outline"
              size={20}
              color={colors.textMuted}
            />
            <Text style={styles.toggleText}>{t("settings.haptics")}</Text>
            <Switch
              value={hapticsEnabled}
              onValueChange={toggleHaptics}
              trackColor={switchColors}
              thumbColor={colors.surface}
              accessibilityLabel={t("settings.haptics")}
            />
          </View>
          <View style={styles.toggleRow}>
            <Ionicons
              name="notifications-outline"
              size={20}
              color={colors.textMuted}
            />
            <Text style={styles.toggleText} numberOfLines={1}>
              {t("settings.section_reminder")}
            </Text>
            <ReminderTimeButton
              value={reminderTime}
              onChange={changeReminderTime}
            />
            <Switch
              value={reminderEnabled}
              onValueChange={toggleReminder}
              trackColor={switchColors}
              thumbColor={colors.surface}
              accessibilityLabel={t("settings.daily_reminder")}
            />
          </View>

          <View style={styles.themeRow}>
            <ThemeSelector compact />
          </View>
        </ScrollView>
      </Animated.View>
    </>
  );
};
