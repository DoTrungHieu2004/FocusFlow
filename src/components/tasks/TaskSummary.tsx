import { StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

interface TaskSummaryProps {
  total: number;
  completed: number;
  remaining: number;
}

export default function TaskSummary({ total, completed, remaining }: TaskSummaryProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const progress = total > 0 ? completed / total : 0;

  const stats = [
    {
      label: 'Total tasks',
      value: total,
      icon: ListTodo,
      color: colors.primary,
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: '#22C55E',
    },
    {
      label: 'Remaining',
      value: remaining,
      icon: Circle,
      color: '#F59E0B',
    },
  ];

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.statsRow}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <View key={stat.label} style={styles.stat}>
              <View style={styles.statHeader}>
                <Icon size={16} color={stat.color} />
                <Text style={[styles.label, { color: colors.textSecondary }]}>{stat.label}</Text>
              </View>

              <Text style={[styles.value, { color: colors.text }]}>{stat.value}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.progressHeader}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Overall progress</Text>
        <Text style={[styles.label, { color: colors.primary }]}>{Math.round(progress * 100)}%</Text>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progressFill,
            { backgroundColor: colors.primary, width: `${progress * 100}%` },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, borderRadius: radius.lg, borderWidth: 1, gap: spacing.lg },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { flex: 1, gap: spacing.sm },
  statHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  label: { fontSize: 11, fontWeight: '500' },
  value: { fontSize: 23, fontWeight: '700' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  progressTrack: { height: 7, borderRadius: radius.full, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radius.full },
});
