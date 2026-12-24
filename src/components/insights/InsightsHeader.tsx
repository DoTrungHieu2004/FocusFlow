import { StyleSheet, View } from 'react-native';
import { CalendarDays } from 'lucide-react-native';

import { useTheme } from '@/theme/useTheme';
import { spacing } from '@/constants/spacing';

import { AppText } from '@/components/ui';

export const InsightsHeader = () => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <AppText variant="h2">Insights</AppText>
        <AppText variant="bodySmall" style={{ color: colors.textSecondary }}>
          Track your productivity and progress.
        </AppText>
      </View>

      <View
        style={[
          styles.periodButton,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <CalendarDays size={17} color={colors.primary} />
        <AppText variant="label">This week</AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleContainer: { flex: 1, gap: spacing.xs },
  periodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});
