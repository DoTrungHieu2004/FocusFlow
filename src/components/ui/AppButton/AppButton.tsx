import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { LucideIcon } from 'lucide-react-native';

import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../constants/spacing';
import { radius } from '../../../constants/radius';
import { AppText } from '../AppText';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large';

interface AppButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  style?: ViewStyle;
}

export function AppButton({
  title,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  loading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  disabled = false,
  style,
  ...props
}: AppButtonProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const isDisabled = disabled || loading;

  const variantStyles = {
    primary: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      textColor: colors.textInverse,
    },
    secondary: {
      backgroundColor: colors.primaryTint,
      borderColor: colors.primaryTint,
      textColor: colors.primaryDark,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: colors.primary,
      textColor: colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: colors.primary,
    },
  };

  const sizeStyles = {
    small: { height: 36, paddingHorizontal: spacing.md },
    medium: { height: 48, paddingHorizontal: spacing.lg },
    large: { height: 52, paddingHorizontal: spacing.xl },
  };

  const current = variantStyles[variant];

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        sizeStyles[size],
        {
          backgroundColor: current.backgroundColor,
          borderColor: current.borderColor,
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={current.textColor} />
      ) : (
        <>
          {LeftIcon && <LeftIcon size={18} color={current.textColor} />}

          <AppText variant="label" color={current.textColor}>
            {title}
          </AppText>

          {RightIcon && <RightIcon size={18} color={current.textColor} />}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
});
