import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../constants/spacing';
import { radius } from '../../../constants/radius';
import { AppText } from '../AppText';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
}

export function AppInput({
  label,
  error,
  helperText,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  editable = true,
  style,
  ...props
}: AppInputProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const borderColor = error ? colors.error : colors.border;

  return (
    <View style={styles.container}>
      {label && <AppText variant="label">{label}</AppText>}

      <View
        style={[
          styles.inputContainer,
          { backgroundColor: colors.surface, borderColor, opacity: editable ? 1 : 0.5 },
        ]}
      >
        {LeftIcon && <LeftIcon size={20} color={colors.textSecondary} />}

        <TextInput
          {...props}
          editable={editable}
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.primary}
          style={[styles.input, { color: colors.text }, style]}
        />

        {RightIcon && <RightIcon size={20} color={colors.textSecondary} />}

        {(error || helperText) && (
          <AppText variant="caption" color={error ? colors.error : colors.textSecondary}>
            {error || helperText}
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  inputContainer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  input: { flex: 1, minWidth: 0, fontSize: 14, paddingVertical: spacing.md },
});
