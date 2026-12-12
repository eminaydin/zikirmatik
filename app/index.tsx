import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { View, LayoutChangeEvent, useWindowDimensions } from "react-native";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { makeHomeStyles } from "../styles/home.styles";
import { useCounter, SIDEBAR_WIDTH } from "../hooks/useCounter";
import { useThemedStyles } from "../hooks/useTheme";
import { useWhatsNew } from "../hooks/useWhatsNew";

import { TopControls } from "../components/TopControls";
import { DhikrDisplay } from "../components/DhikrDisplay";
import { CounterRing } from "../components/CounterRing";
import { RecentDhikrs } from "../components/RecentDhikrs";
import { DhikrSidebar } from "../components/DhikrSidebar";
import { RateAppModal } from "../components/RateAppModal";

const TOP_BAR_HEIGHT = 44;
// The top bar slides away while counting and comes back after this pause.
const TOP_BAR_RETURN_MS = 4000;

export default function CounterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const styles = useThemedStyles(makeHomeStyles);
  useWhatsNew();

  const {
    zikir,
    isFinished,
    hapticsEnabled,
    isSidebarOpen,
    isRateModalVisible,
    todayCount,
    others,
    switchTo,
    reminderEnabled,
    reminderTime,
    toggleReminder,
    changeReminderTime,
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

  // Ring size follows the space left over, so long prayers above it still fit.
  const [ringSize, setRingSize] = useState(Math.min(width * 0.78, 320));
  const onTapAreaLayout = (e: LayoutChangeEvent) => {
    const { height } = e.nativeEvent.layout;
    setRingSize(Math.max(140, Math.min(width * 0.8, height - 16, 320)));
  };

  const topBar = useSharedValue(1);
  const returnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showTopBar = useCallback(() => {
    if (returnTimer.current) clearTimeout(returnTimer.current);
    topBar.value = withTiming(1, { duration: 250 });
  }, [topBar]);

  const onCount = useCallback(() => {
    if (isFinished) return;
    handlePress();
    topBar.value = withTiming(0, { duration: 250 });
    if (returnTimer.current) clearTimeout(returnTimer.current);
    returnTimer.current = setTimeout(showTopBar, TOP_BAR_RETURN_MS);
  }, [isFinished, handlePress, topBar, showTopBar]);

  useEffect(() => {
    if (isFinished) showTopBar();
  }, [isFinished, showTopBar]);

  useFocusEffect(
    useCallback(() => {
      showTopBar();
      return () => {
        if (returnTimer.current) clearTimeout(returnTimer.current);
      };
    }, [showTopBar]),
  );

  const topBarStyle = useAnimatedStyle(() => ({
    height: TOP_BAR_HEIGHT * topBar.value,
    opacity: topBar.value,
    transform: [{ translateY: (topBar.value - 1) * 16 }],
  }));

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
          runOnJS(onCount)();
        }),
    [onCount],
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
        <Animated.View style={[styles.topBarWrap, topBarStyle]}>
          <TopControls
            onMenu={toggleSidebar}
            onReset={confirmReset}
            onHistory={() => router.push("/history")}
            canReset={zikir.count > 0}
          />
        </Animated.View>

        <DhikrDisplay zikir={zikir} onPress={() => router.push("/list")} />

        <GestureDetector gesture={tapGesture}>
          <View
            style={styles.tapArea}
            onLayout={onTapAreaLayout}
            accessible
            accessibilityRole="button"
            accessibilityLabel={t("a11y.count")}
            accessibilityActions={[{ name: "activate" }]}
            onAccessibilityAction={onCount}
          >
            <CounterRing
              size={ringSize}
              count={zikir.count}
              target={zikir.target}
              isFinished={isFinished}
              progress={progressValue}
              scale={scale}
            />
          </View>
        </GestureDetector>

        <RecentDhikrs current={zikir} others={others} onSelect={switchTo} />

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
          changeReminderTime={changeReminderTime}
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
