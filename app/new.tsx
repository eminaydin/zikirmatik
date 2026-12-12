import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { makeCommonStyles } from "../styles/common.styles";
import { makeFormStyles } from "../styles/form.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";
import {
  useZikirForm,
  TARGET_PRESETS,
  TargetChoice,
} from "../hooks/useZikirForm";

type Field = "text" | "arabic" | "custom" | null;

export default function NewZikirScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const s = useThemedStyles(makeCommonStyles);
  const f = useThemedStyles(makeFormStyles);
  const [focused, setFocused] = useState<Field>(null);
  const {
    text,
    setText,
    arabic,
    setArabic,
    choice,
    setChoice,
    customTarget,
    setCustomTarget,
    target,
    canSave,
    handleSave,
    isEdit,
  } = useZikirForm();

  const choices: { value: TargetChoice; label: string }[] = [
    ...TARGET_PRESETS.map((n) => ({ value: n, label: String(n) })),
    { value: "custom", label: t("new_zikir.target_custom") },
    { value: "none", label: t("new_zikir.target_none") },
  ];

  return (
    <KeyboardAvoidingView
      style={s.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen
        options={{
          title: isEdit ? t("new_zikir.edit_title") : t("new_zikir.title"),
        }}
      />
      <ScrollView
        contentContainerStyle={s.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={f.preview} accessibilityLabel={t("new_zikir.preview")}>
          <Text style={f.previewLabel}>{t("new_zikir.preview")}</Text>
          {!!arabic.trim() && (
            <Text style={f.previewArabic}>{arabic.trim()}</Text>
          )}
          <Text style={[f.previewText, !text.trim() && f.previewPlaceholder]}>
            {text.trim() || t("new_zikir.placeholder_text")}
          </Text>
          <Text style={f.previewTarget}>
            {target > 0 ? `0 / ${target}` : t("home.no_target")}
          </Text>
        </View>

        <View style={f.field}>
          <Text style={f.label}>{t("new_zikir.label_text")}</Text>
          <TextInput
            style={[f.input, focused === "text" && f.inputFocused]}
            placeholder={t("new_zikir.placeholder_text")}
            placeholderTextColor={colors.textSubtle}
            value={text}
            onChangeText={setText}
            onFocus={() => setFocused("text")}
            onBlur={() => setFocused(null)}
            multiline
            accessibilityLabel={t("new_zikir.label_text")}
          />
        </View>

        <View style={f.field}>
          <Text style={f.label}>
            {t("new_zikir.label_arabic")}
            <Text style={f.optional}> · {t("new_zikir.optional")}</Text>
          </Text>
          <TextInput
            style={[
              f.input,
              f.inputArabic,
              focused === "arabic" && f.inputFocused,
            ]}
            placeholder="لَا إِلٰهَ إِلَّا اللّٰهُ"
            placeholderTextColor={colors.textSubtle}
            value={arabic}
            onChangeText={setArabic}
            onFocus={() => setFocused("arabic")}
            onBlur={() => setFocused(null)}
            multiline
            accessibilityLabel={t("new_zikir.label_arabic")}
          />
        </View>

        <View style={f.field}>
          <Text style={f.label}>{t("new_zikir.label_target")}</Text>
          <View style={f.chips} accessibilityRole="radiogroup">
            {choices.map((c) => {
              const selected = choice === c.value;
              return (
                <Pressable
                  key={String(c.value)}
                  onPress={() => setChoice(c.value)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  style={[f.chip, selected && f.chipSelected]}
                >
                  <Text style={[f.chipText, selected && f.chipTextSelected]}>
                    {c.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {choice === "custom" && (
            <TextInput
              style={[f.input, focused === "custom" && f.inputFocused]}
              placeholder={t("new_zikir.custom_placeholder")}
              placeholderTextColor={colors.textSubtle}
              value={customTarget}
              onChangeText={(v) => setCustomTarget(v.replace(/[^0-9]/g, ""))}
              onFocus={() => setFocused("custom")}
              onBlur={() => setFocused(null)}
              keyboardType="number-pad"
              autoFocus
              accessibilityLabel={t("new_zikir.custom_placeholder")}
            />
          )}
        </View>

        <View style={f.footer}>
          <Pressable
            onPress={handleSave}
            disabled={!canSave}
            accessibilityRole="button"
            accessibilityState={{ disabled: !canSave }}
            style={({ pressed }) => [
              s.primaryButton,
              !canSave && s.primaryButtonDisabled,
              pressed && s.pressed,
            ]}
          >
            <Text style={s.primaryButtonText}>
              {isEdit ? t("common.save") : t("new_zikir.save_start")}
            </Text>
            {!isEdit && (
              <Ionicons
                name="arrow-forward"
                size={18}
                color={colors.onAccent}
              />
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
