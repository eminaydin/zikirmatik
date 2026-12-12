import React from "react";
import { View, Text, Dimensions, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { makeHomeStyles } from "../styles/home.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { width } = Dimensions.get("window");
const SIZE = Math.min(width * 0.78, 320);
const STROKE = 10;
const RADIUS = SIZE / 2 - STROKE;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const local = StyleSheet.create({
  ring: {
    width: SIZE,
    height: SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
});

interface CounterRingProps {
  count: number;
  target: number;
  isFinished: boolean;
  progress: SharedValue<number>;
  scale: SharedValue<number>;
}

export const CounterRing: React.FC<CounterRingProps> = ({
  count,
  target,
  isFinished,
  progress,
  scale,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const ringColor = isFinished ? colors.success : colors.accent;

  return (
    <Animated.View
      style={[local.ring, scaleStyle]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={target > 0 ? `${count} / ${target}` : `${count}`}
    >
      <Svg width={SIZE} height={SIZE}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.ringTrack}
          strokeWidth={STROKE}
          fill="none"
        />
        {target > 0 && (
          <AnimatedCircle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={ringColor}
            strokeWidth={STROKE}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            animatedProps={ringProps}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        )}
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS - 20}
          fill={colors.ringInner}
        />
      </Svg>
      <View style={styles.ringCenter} pointerEvents="none">
        {isFinished && (
          <View style={styles.finishedLabelRow}>
            <Ionicons name="checkmark" size={14} color={colors.success} />
            <Text style={styles.finishedLabel}>{t("home.target_reached")}</Text>
          </View>
        )}
        <Text style={styles.count}>{count}</Text>
        {isFinished ? (
          <Text style={styles.target}>{t("home.completed_message")}</Text>
        ) : (
          <Text style={styles.target}>
            {target > 0 ? `/ ${target}` : t("home.no_target")}
          </Text>
        )}
      </View>
    </Animated.View>
  );
};
