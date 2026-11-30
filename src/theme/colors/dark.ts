import { brand, neutral, semantic } from './palette';

export const darkColors = {
  primary: brand.primaryLight,
  primaryLight: brand.primarySoft,
  primaryDark: brand.primary,
  primarySoft: brand.primarySoft,
  primaryTint: '#312E81',

  background: neutral.slate900,
  surface: neutral.darkSurface,
  surfaceElevated: '#293458',

  text: neutral.slate50,
  textSecondary: neutral.darkSecondaryTest,
  textInverse: neutral.slate900,

  border: neutral.darkBorder,

  success: semantic.success,
  warning: semantic.warning,
  error: semantic.error,
  info: semantic.info,
} as const;
