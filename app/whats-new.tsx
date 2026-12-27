import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { makeCommonStyles } from "../styles/common.styles";
import { makeWhatsNewStyles } from "../styles/whatsnew.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import { WHATS_NEW_VERSION, markWhatsNewSeen } from "../hooks/useWhatsNew";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

// Update these items (and the strings under whats_new.items) for each release.
const ITEMS: { key: string; icon: IoniconName }[] = [
  { key: "design", icon: "sparkles-outline" },
  { key: "theme", icon: "contrast-outline" },
  { key: "tap", icon: "finger-print-outline" },
  { key: "history", icon: "stats-chart-outline" },
  { key: "settings", icon: "options-outline" },
];

export default function WhatsNewScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const s = useThemedStyles(makeCommonStyles);
  const w = useThemedStyles(makeWhatsNewStyles);
  const insets = useSafeAreaInsets();

  const close = async () => {
    await markWhatsNewSeen();
    router.back();
  };

  return (
    <View style={[s.screen, { paddingBottom: insets.bottom + 16 }]}>
      <ScrollView
        contentContainerStyle={[w.content, { paddingTop: insets.top + 40 }]}
      >
        <Text style={w.eyebrow}>
          {t("whats_new.eyebrow", { version: WHATS_NEW_VERSION })}
        </Text>
        <Text style={w.title} accessibilityRole="header">
          {t("whats_new.title")}
        </Text>
        <Text style={w.subtitle}>{t("whats_new.subtitle")}</Text>

        <View style={w.list}>
          {ITEMS.map((item) => (
            <View key={item.key} style={w.item}>
              <View style={w.icon}>
                <Ionicons name={item.icon} size={22} color={colors.accent} />
              </View>
              <View style={w.itemBody}>
                <Text style={w.itemTitle}>
                  {t(`whats_new.items.${item.key}.title`)}
                </Text>
                <Text style={w.itemText}>
                  {t(`whats_new.items.${item.key}.body`)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={w.footer}>
        <Pressable
          onPress={close}
          accessibilityRole="button"
          style={({ pressed }) => [s.primaryButton, pressed && s.pressed]}
        >
          <Text style={s.primaryButtonText}>{t("whats_new.continue")}</Text>
        </Pressable>
      </View>
    </View>
  );
}
