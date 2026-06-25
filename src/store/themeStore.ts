import { create } from 'zustand';
import { Appearance } from 'react-native';

export interface SchoolBranding {
  schoolName: string;
  logoUrl: string | null;
  primaryColor: string;   // Hex color
  secondaryColor: string; // Hex color
}

interface ThemeState {
  isDarkMode: boolean;
  systemThemeDetected: boolean;
  schoolBranding: SchoolBranding;
  toggleTheme: () => void;
  setDarkMode: (value: boolean) => void;
  updateSchoolBranding: (branding: Partial<SchoolBranding>) => void;
  resetBranding: () => void;
}

const DEFAULT_BRANDING: SchoolBranding = {
  schoolName: 'SmartAttend Pro SaaS',
  logoUrl: null,
  primaryColor: '#EE4D2D', // Shopee Orange
  secondaryColor: '#FF8A00', // Shopee Gold
};

export const useThemeStore = create<ThemeState>((set) => ({
  isDarkMode: Appearance.getColorScheme() === 'dark',
  systemThemeDetected: true,
  schoolBranding: DEFAULT_BRANDING,

  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  setDarkMode: (value: boolean) => set({ isDarkMode: value }),

  updateSchoolBranding: (branding: Partial<SchoolBranding>) =>
    set((state) => ({
      schoolBranding: {
        ...state.schoolBranding,
        ...branding,
      },
    })),

  resetBranding: () => set({ schoolBranding: DEFAULT_BRANDING }),
}));

// Listen to system theme changes automatically
Appearance.addChangeListener(({ colorScheme }) => {
  const isDark = colorScheme === 'dark';
  // Optional auto sync if enabled
  useThemeStore.getState().setDarkMode(isDark);
});
