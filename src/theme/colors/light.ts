import { brand, neutral, semantic } from './palette';

export const lightColors = {
  primary: brand.primary,
  primaryLight: brand.primaryLight,
  primaryDark: brand.primaryDark,
  primarySoft: brand.primarySoft,
  primaryTint: brand.primaryTint,

  background: neutral.white,
  surface: neutral.slate50,
  surfaceElevated: neutral.white,

  text: neutral.slate900,
  textSecondary: neutral.slate500,
  textInverse: neutral.white,

  border: neutral.slate200,

  success: semantic.success,
  warning: semantic.warning,
  error: semantic.error,
  info: semantic.info,
} as const;
