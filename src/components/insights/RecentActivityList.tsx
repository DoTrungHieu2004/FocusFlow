import { StyleSheet, View } from 'react-native';
import { CheckCircle2, Clock } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { Task } from '../../data/tasks';

import { AppCard, AppText } from '../ui';

interface Props {
  tasks: Task[];
}

const formatActivityDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();

  if (isToday) {
    return `Today, ${date.toLocaleTimeString('en-GB', {
      hour: 'numeric',
      minute: '2-digit',
    })}`;
  }

  return date.toLocaleDateString('en-GB', {
    month: 'short',
    day: 'numeric',
  });
};

export const RecentActivityList = ({ tasks }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <AppCard style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.titleContainer}>
          <AppText variant="label">Recent activity</AppText>
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            Your latest completed tasks
          </AppText>
        </View>

        <Clock size={20} color={colors.primary} />
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <CheckCircle2 size={28} color={colors.textSecondary} />
          <AppText variant="bodySmall" style={{ color: colors.textSecondary }}>
            Completed tasks will appear here.
          </AppText>
        </View>
      ) : (
        tasks.map((task, index) => (
          <View
            key={task.id}
            style={[
              styles.activityItem,
              index !== tasks.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <CheckCircle2 size={28} color={colors.textSecondary} />

            <View style={styles.activityContent}>
              <AppText variant="label" numberOfLines={1}>
                {task.title}
              </AppText>

              <AppText variant="caption" style={{ color: colors.textSecondary }} numberOfLines={1}>
                {task.project}
              </AppText>
            </View>

            <AppText variant="caption" style={{ color: colors.textSecondary }}>
              {task.completedAt ? formatActivityDate(task.completedAt) : ''}
            </AppText>
          </View>
        ))
      )}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.md },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleContainer: { gap: spacing.xs },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  activityContent: { flex: 1, gap: 3 },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
});
