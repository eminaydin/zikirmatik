import React from "react";
import { View, Text, Pressable, Modal, Linking, Platform } from "react-native";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import * as StoreReview from "expo-store-review";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { makeCommonStyles } from "../styles/common.styles";
import { useTheme, useThemedStyles } from "../hooks/useTheme";

interface RateAppModalProps {
  isVisible: boolean;
  onClose: () => void;
}

export const RateAppModal: React.FC<RateAppModalProps> = ({
  isVisible,
  onClose,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const s = useThemedStyles(makeCommonStyles);

  // The in-app review sheet is not always available (and the OS may skip it),
  // so fall back to the store page.
  const handleRate = async () => {
    try {
      if (await StoreReview.hasAction()) {
        await StoreReview.requestReview();
      } else {
        const androidPackage = Constants.expoConfig?.android?.package;
        const url =
          StoreReview.storeUrl() ??
          (Platform.OS === "android" && androidPackage
            ? `https://play.google.com/store/apps/details?id=${androidPackage}`
            : null);
        if (url) await Linking.openURL(url);
      }
      await AsyncStorage.setItem("has_rated_app", "true");
    } catch (e) {
      console.warn("Could not open the review", e);
    }
    onClose();
  };

  const handleNever = async () => {
    await AsyncStorage.setItem("has_rated_app", "true");
    onClose();
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={s.modalBackdrop} onPress={onClose}>
        <Pressable style={s.modalCard} onPress={() => {}}>
          <View style={s.modalIcon}>
            <Ionicons name="star" size={30} color={colors.accent} />
          </View>
          <Text style={s.modalTitle}>{t("rating.title")}</Text>
          <Text style={s.modalBody}>{t("rating.description")}</Text>

          <View style={s.fullWidth}>
            <Pressable
              style={({ pressed }) => [s.primaryButton, pressed && s.pressed]}
              onPress={handleRate}
            >
              <Text style={s.primaryButtonText}>{t("rating.submit")}</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [s.secondaryButton, pressed && s.pressed]}
              onPress={onClose}
            >
              <Text style={s.secondaryButtonText}>
                {t("rating.remind_later")}
              </Text>
            </Pressable>
            <Pressable style={s.textButton} onPress={handleNever}>
              <Text style={s.textButtonText}>{t("rating.no_thanks")}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};
