// "Sükûnet" palette: a calm night theme and a warm day theme.
// The app follows the phone's light/dark setting (see hooks/useTheme.ts).

export interface Palette {
  background: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  divider: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  onAccent: string;
  success: string;
  successSoft: string;
  danger: string;
  ringTrack: string;
  ringInner: string;
  overlay: string;
  shadow: string;
}

export const Colors: { dark: Palette; light: Palette } = {
  dark: {
    background: "#0E1416",
    surface: "#172024",
    surfaceRaised: "#1F2A2F",
    border: "#2A363B",
    divider: "#243034",
    text: "#F2EDE3",
    textMuted: "#9AA6A6",
    textSubtle: "#7F8C8B",
    accent: "#D4B072",
    accentSoft: "#2B2A22",
    accentBorder: "#5C4E33",
    onAccent: "#0E1416",
    success: "#8FD1B5",
    successSoft: "#233A33",
    danger: "#E5837A",
    ringTrack: "#1F2A2F",
    ringInner: "#121A1D",
    overlay: "rgba(4, 7, 8, 0.72)",
    shadow: "#000000",
  },
  light: {
    background: "#F5F0E6",
    surface: "#FFFDF8",
    surfaceRaised: "#EFE7D8",
    border: "#E3DACB",
    divider: "#E9E1D3",
    text: "#1C2624",
    textMuted: "#5E6B68",
    textSubtle: "#6F7A77",
    accent: "#2E5E52",
    accentSoft: "#DCE8E2",
    accentBorder: "#9DBDB2",
    onAccent: "#FFFDF8",
    success: "#2E5E52",
    successSoft: "#DCE8E2",
    danger: "#B4483C",
    ringTrack: "#E6DECF",
    ringInner: "#FFFDF8",
    overlay: "rgba(28, 38, 36, 0.45)",
    shadow: "#1C2624",
  },
};

// Font family names registered in app/_layout.tsx.
export const Fonts = {
  light: "Inter_300Light",
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  arabic: "Amiri_400Regular",
  arabicBold: "Amiri_700Bold",
};
