import React from "react";
import { View, Text } from "react-native";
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
const STROKE = 10;

interface CounterRingProps {
  size: number;
  count: number;
  target: number;
  isFinished: boolean;
  progress: SharedValue<number>;
  scale: SharedValue<number>;
}

export const CounterRing: React.FC<CounterRingProps> = ({
  size,
  count,
  target,
  isFinished,
  progress,
  scale,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useThemedStyles(makeHomeStyles);

  const radius = size / 2 - STROKE;
  const circumference = 2 * Math.PI * radius;
  const isFree = target === 0;

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const ringColor = isFinished ? colors.success : colors.accent;
  // The count shrinks with the ring so it never touches the edge.
  const countSize = Math.round(Math.min(96, size * 0.3));

  return (
    <Animated.View
      style={[styles.ring, { width: size, height: size }, scaleStyle]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={isFree ? `${count}` : `${count} / ${target}`}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.ringTrack}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringColor}
          strokeOpacity={isFree ? 0.55 : 1}
          strokeWidth={STROKE}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={ringProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 20}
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
        {isFree && (
          <View style={styles.freeLabelRow}>
            <Ionicons name="infinite" size={14} color={colors.accent} />
            <Text style={styles.freeLabel}>{t("menu.free_mode")}</Text>
          </View>
        )}
        <Text
          style={[
            styles.count,
            { fontSize: countSize, lineHeight: countSize * 1.08 },
          ]}
        >
          {count}
        </Text>
        {!isFree && (
          <Text style={styles.target}>
            {isFinished ? t("home.completed_message") : `/ ${target}`}
          </Text>
        )}
      </View>
    </Animated.View>
  );
};
