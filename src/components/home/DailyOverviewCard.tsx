import { StyleSheet, View } from 'react-native';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { AppIcon, AppText } from '../ui';

interface DailyOverviewCardProps {
  completed: number;
  total: number;
}

export function DailyOverviewCard({ completed, total }: DailyOverviewCardProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const progress = total > 0 ? completed / total : 0;
  const percentage = Math.round(progress * 100);

  return (
    <View style={[styles.card, { backgroundColor: colors.primary }]}>
      <View style={styles.topRow}>
        <View style={styles.titleGroup}>
          <AppText variant="bodySmall" color="#E0E7FF" weight="600">
            DAILY OVERVIEW
          </AppText>
          <AppText variant="h3" color="#FFFFFF">
            Your daily progress
          </AppText>
        </View>

        <View style={styles.iconContainer}>
          <AppIcon icon={ArrowUpRight} size={20} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.progressInfo}>
        <View style={styles.completedGroup}>
          <AppText variant="h1" color="#FFFFFF">
            {completed}/{total}
          </AppText>

          <AppText variant="caption" color="#E0E7FF">
            Tasks completed
          </AppText>
        </View>

        <View style={styles.percentageGroup}>
          <AppIcon icon={CheckCircle2} size={16} color="#C7D2FE" />
          <AppText variant="label" color="#FFFFFF">
            {percentage}%
          </AppText>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>

      <AppText variant="caption" color="#E0E7FF">
        {total - completed > 0
          ? `${total - completed} more tasks to reach your daily goal`
          : 'All tasks completed. Great work!'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.lg, borderRadius: radius.xl, gap: spacing.lg },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  titleGroup: { gap: spacing.xs },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  completedGroup: { gap: 2 },
  percentageGroup: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#FFFFFF', borderRadius: radius.full },
});
