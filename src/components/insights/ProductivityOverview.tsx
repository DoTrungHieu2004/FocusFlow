import { StyleSheet, View } from 'react-native';
import { CheckCircle2, ListTodo, Target } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { ProductivitySummary } from '../../data/insights';

import { AppCard, AppText } from '../ui';

interface Props {
  summary: ProductivitySummary;
}

export const ProductivityOverview = ({ summary }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const stats = [
    { label: 'Total tasks', value: summary.totalTasks, icon: ListTodo, color: colors.primary },
    {
      label: 'Completed',
      value: summary.completedTasks,
      icon: CheckCircle2,
      color: colors.success,
    },
    { label: 'Remaining', value: summary.remainingTasks, icon: Target, color: colors.warning },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <AppText variant="h4">Productivity overview</AppText>
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          Your overall performance
        </AppText>
      </View>

      <View style={styles.statsGrid}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <AppCard key={item.label} style={styles.statCard}>
              <View style={[styles.iconContainer, { backgroundColor: `${item.color}18` }]}>
                <Icon size={19} color={item.color} />
              </View>
              <AppText variant="h2">{item.value}</AppText>
              <AppText variant="caption" style={{ color: colors.textSecondary }}>
                {item.label}
              </AppText>
            </AppCard>
          );
        })}
      </View>

      <AppCard style={styles.rateCard}>
        <View style={styles.rateHeader}>
          <View style={styles.rateTitle}>
            <AppText variant="label">Completion rate</AppText>
            <AppText variant="h2">{summary.completionRate}%</AppText>
          </View>

          <View style={[styles.rateIcon, { backgroundColor: `${colors.success}18` }]}>
            <Target size={22} color={colors.success} />
          </View>
        </View>

        <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: colors.success, width: `${summary.completionRate}%` },
            ]}
          />
        </View>
      </AppCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  heading: { gap: spacing.xs },
  statsGrid: { flexDirection: 'row', gap: spacing.sm },
  statCard: { flex: 1, padding: spacing.md, gap: spacing.sm },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateCard: { padding: spacing.lg, gap: spacing.md },
  rateHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rateTitle: { gap: spacing.xs },
  rateIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: { height: 8, borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 8 },
});
