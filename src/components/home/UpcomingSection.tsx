import { StyleSheet, View } from 'react-native';
import { CalendarClock } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { AppBadge, AppCard, AppIcon, AppText } from '../ui';

export function UpcomingSection() {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <AppText variant="h4">Upcoming</AppText>

      <AppCard variant="outlined" padding={spacing.md}>
        <View style={styles.row}>
          <View style={[styles.iconContainer, { backgroundColor: colors.primaryTint }]}>
            <AppIcon icon={CalendarClock} color={colors.primary} size={22} />
          </View>

          <View style={styles.content}>
            <AppText variant="bodySmall" weight="600">
              Complete project presentation
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Tomorrow · 10:00 AM
            </AppText>
          </View>

          <AppBadge label="Tomorrow" variant="info" />
        </View>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, gap: spacing.xs },
});
