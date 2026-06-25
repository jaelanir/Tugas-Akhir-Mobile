import { useColorScheme } from 'react-native';

export const COLOR = {
  // Brand Gradients (consistent for visual branding across modes)
  primaryGradient: ["#6366F1", "#06B6D4"] as [string, string], // Indigo to Cyan
  secondaryGradient: ["#4F46E5", "#22D3EE"] as [string, string], // Royal Blue to Cyan Accent
  dangerGradient: ["#EF4444", "#F87171"] as [string, string], // Premium Coral Red to Light Coral
  
  // Theme-specific colors
  light: {
    background: "#F8FAFC", // Soft Gray
    card: "#FFFFFF", // White
    textPrimary: "#0F172A", // Dark Navy
    textSecondary: "#475569", // Slate
    textLight: "#94A3B8",
    border: "#E2E8F0",
    primary: "#4F46E5", // Royal Blue
    secondary: "#06B6D4", // Cyan
    accent: "#6366F1", // Indigo
    success: "#10B981", // Emerald Green
    danger: "#EF4444", // Coral Red
    warning: "#F59E0B", // Amber Yellow
    active: "#4F46E5",
    inactive: "#94A3B8",
    shadow: "rgba(79, 70, 229, 0.05)",
  },
  dark: {
    background: "#0B1120", // Dark Navy
    card: "#1E293B", // Slate
    textPrimary: "#F8FAFC", // Soft Gray
    textSecondary: "#94A3B8", // Slate Light
    textLight: "#475569",
    border: "#334155",
    primary: "#6366F1", // Indigo
    secondary: "#22D3EE", // Cyan Accent
    accent: "#22D3EE",
    success: "#34D399",
    danger: "#F87171",
    warning: "#FBBF24",
    active: "#22D3EE",
    inactive: "#475569",
    shadow: "rgba(0, 0, 0, 0.4)",
  }
};

export type ThemeColors = typeof COLOR.light;

export const useThemeColor = (colorName: keyof ThemeColors) => {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? 'dark' : 'light';
  return COLOR[theme][colorName];
};

export const useCardStyle = () => {
  const cardBg = useThemeColor('card');
  const border = useThemeColor('border');
  const shadow = useThemeColor('shadow');

  return {
    backgroundColor: cardBg,
    borderColor: border,
    borderWidth: 1,
    borderRadius: 24,
    shadowColor: shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  };
};