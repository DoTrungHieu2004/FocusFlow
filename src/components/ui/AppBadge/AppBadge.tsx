import { StyleSheet, View } from 'react-native';

import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../constants/spacing';
import { radius } from '../../../constants/radius';
import { AppText } from '../AppText';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface AppBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

export function AppBadge({ label, variant = 'neutral' }: AppBadgeProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const variants = {
    primary: { background: colors.primaryTint, text: colors.primary },
    success: { background: colors.success + '18', text: colors.success },
    warning: { background: colors.success + '18', text: colors.warning },
    error: { background: colors.info + '18', text: colors.error },
    info: { background: colors.info + '18', text: colors.info },
    neutral: { background: colors.surface, text: colors.textSecondary },
  };

  const current = variants[variant];

  return (
    <View style={[styles.badge, { backgroundColor: current.background }]}>
      <AppText variant="caption" color={current.text} weight="600">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
});
