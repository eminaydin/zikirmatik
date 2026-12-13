import React, { useMemo } from "react";
import { View, SectionList } from "react-native";
import { makeCommonStyles } from "../styles/common.styles";
import { useThemedStyles } from "../hooks/useTheme";
import { useZikirList } from "../hooks/useZikirList";
import { ZikirAccordionItem } from "../components/ZikirAccordionItem";
import { ZikirSectionHeader } from "../components/ZikirSectionHeader";
import { CATEGORIZED_RECOMMENDATIONS } from "../constants/Recommendations";

export default function ListScreen() {
  const s = useThemedStyles(makeCommonStyles);
  const { expandedSections, toggleSection, selectZikir } = useZikirList();

  // Collapsed sections keep their header but show no items.
  const sections = useMemo(
    () =>
      CATEGORIZED_RECOMMENDATIONS.map((section) => ({
        ...section,
        data: expandedSections.has(section.title) ? section.data : [],
      })),
    [expandedSections],
  );

  return (
    <View style={s.screen}>
      <SectionList
        sections={sections}
        renderItem={({ item, section, index }) => (
          <ZikirAccordionItem
            item={item}
            isLast={index === section.data.length - 1}
            onPress={() => selectZikir(item)}
          />
        )}
        renderSectionHeader={({ section }) => (
          <ZikirSectionHeader
            title={section.title}
            isExpanded={expandedSections.has(section.title)}
            onPress={() => toggleSection(section.title)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={s.scrollContent}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}
