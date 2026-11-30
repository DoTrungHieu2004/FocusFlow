import { lightColors } from './colors/light';

export type ThemeMode = 'system' | 'light' | 'dark';

export type ThemeColors = {
  [K in keyof typeof lightColors]: string;
};

export interface Theme {
  colors: ThemeColors;
  mode: Exclude<ThemeMode, 'system'>;
}

export interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
}
