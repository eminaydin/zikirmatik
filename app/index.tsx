import React, { useMemo } from "react";
import { View, Text, Pressable } from "react-native";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import { useAnimatedStyle, withTiming, runOnJS } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { makeHomeStyles } from "../styles/home.styles";
import { useCounter, SIDEBAR_WIDTH } from "../hooks/useCounter";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { useWhatsNew } from "../hooks/useWhatsNew";

import { TopControls } from "../components/TopControls";
import { DhikrDisplay } from "../components/DhikrDisplay";
import { CounterRing } from "../components/CounterRing";
import { DhikrSidebar } from "../components/DhikrSidebar";
import { RateAppModal } from "../components/RateAppModal";

export default function CounterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);
  useWhatsNew();

  const {
    zikir,
    isFinished,
    hapticsEnabled,
    isSidebarOpen,
    isRateModalVisible,
    todayCount,
    reminderEnabled,
    reminderTime,
    toggleReminder,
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
  } = useCounter();

  // Swipe from the left to open the menu, swipe back to close it.
  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-15, 15])
        .failOffsetY([-20, 20])
        .onUpdate((event) => {
          const startX = isSidebarOpen ? 0 : -SIDEBAR_WIDTH;
          const nextX = Math.min(startX + event.translationX, 0);
          sidebarTranslateX.value = nextX;
          sidebarOpacity.value = 1 + nextX / SIDEBAR_WIDTH;
        })
        .onEnd((event) => {
          const open = isSidebarOpen
            ? event.translationX > -80 && event.velocityX > -500
            : event.translationX > 80 || event.velocityX > 500;
          sidebarTranslateX.value = withTiming(open ? 0 : -SIDEBAR_WIDTH, {
            duration: 200,
          });
          sidebarOpacity.value = withTiming(open ? 1 : 0, { duration: 200 });
          runOnJS(setIsSidebarOpen)(open);
        }),
    [isSidebarOpen, sidebarTranslateX, sidebarOpacity, setIsSidebarOpen],
  );

  // The whole area around the ring counts a tap.
  const tapGesture = useMemo(
    () =>
      Gesture.Tap()
        .maxDuration(2000)
        .onStart(() => {
          runOnJS(handlePress)();
        }),
    [handlePress],
  );

  const sidebarStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sidebarTranslateX.value }],
  }));

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: sidebarOpacity.value,
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <View
        style={[
          styles.container,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12 },
        ]}
      >
        <TopControls
          onMenu={toggleSidebar}
          onHistory={() => router.push("/history")}
        />

        <DhikrDisplay zikir={zikir} onPress={() => router.push("/list")} />

        <GestureDetector gesture={tapGesture}>
          <View
            style={styles.tapArea}
            accessible
            accessibilityRole="button"
            accessibilityLabel={t("home.tap_hint")}
            accessibilityActions={[{ name: "activate" }]}
            onAccessibilityAction={handlePress}
          >
            <CounterRing
              count={zikir.count}
              target={zikir.target}
              isFinished={isFinished}
              progress={progressValue}
              scale={scale}
            />
          </View>
        </GestureDetector>

        <View style={styles.bottomRow}>
          <Text style={styles.hint}>{t("home.tap_hint")}</Text>
          <Pressable
            onPress={confirmReset}
            accessibilityRole="button"
            accessibilityLabel={t("home.reset")}
            style={({ pressed }) => [
              styles.pillButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="refresh" size={16} color={colors.textMuted} />
            <Text style={styles.pillButtonText}>{t("home.reset")}</Text>
          </Pressable>
        </View>

        <DhikrSidebar
          isOpen={isSidebarOpen}
          onClose={() => animateSidebar(false)}
          sidebarStyle={sidebarStyle}
          overlayStyle={overlayStyle}
          todayCount={todayCount}
          hapticsEnabled={hapticsEnabled}
          toggleHaptics={toggleHaptics}
          reminderEnabled={reminderEnabled}
          reminderTime={reminderTime}
          toggleReminder={toggleReminder}
          startFreeMode={startFreeMode}
          openRateModal={() => setIsRateModalVisible(true)}
        />

        <RateAppModal
          isVisible={isRateModalVisible}
          onClose={() => setIsRateModalVisible(false)}
        />
      </View>
    </GestureDetector>
  );
}
