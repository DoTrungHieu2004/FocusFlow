import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CalendarDays, CheckCircle2, MoreHorizontal } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { Project } from '../../data/projects';

interface Props {
  project: Project;
  onPress?: (project: Project) => void;
}

const statusLabels = {
  active: 'In progress',
  completed: 'Completed',
  'on-hold': 'On hold',
};

export default function ProjectCard({ project, onPress }: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const progress =
    project.totalTasks > 0 ? Math.round((project.completedTasks / project.totalTasks) * 100) : 0;

  const dueDate = new Date(`${project.dueDate}T00:00:00`).toLocaleDateString('en-GB', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Pressable
      onPress={() => onPress?.(project)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.topRow}>
        <View style={styles.titleGroup}>
          <View style={[styles.colorMark, { backgroundColor: project.color }]} />
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.text }]}>{project.name}</Text>
            <Text numberOfLines={2} style={[styles.description, { color: colors.textSecondary }]}>
              {project.description}
            </Text>
          </View>
        </View>

        <MoreHorizontal size={20} color={colors.textSecondary} />
      </View>

      <View style={styles.statusRow}>
        <Text
          style={[
            styles.status,
            {
              color:
                project.status === 'completed'
                  ? colors.success
                  : project.status === 'on-hold'
                    ? colors.warning
                    : colors.primary,
              backgroundColor:
                project.status === 'completed'
                  ? `${colors.success}18`
                  : project.status === 'on-hold'
                    ? `${colors.warning}18`
                    : colors.primaryTint,
            },
          ]}
        >
          {statusLabels[project.status]}
        </Text>

        <Text style={[styles.percentage, { color: colors.text }]}>{progress}%</Text>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${progress}%`,
              backgroundColor: project.color,
            },
          ]}
        />
      </View>

      <View style={styles.footer}>
        <View style={styles.metaItem}>
          <CheckCircle2 size={15} color={colors.textSecondary} />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
            {project.completedTasks}/{project.totalTasks}
          </Text>
        </View>

        <View style={styles.metaItem}>
          <CalendarDays size={15} color={colors.textSecondary} />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>{dueDate}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.lg, borderWidth: 1, borderRadius: radius.lg, gap: spacing.md },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  titleGroup: { flex: 1, flexDirection: 'row', gap: spacing.md },
  colorMark: { width: 4, borderRadius: radius.full, minHeight: 42 },
  titleContainer: { flex: 1, gap: spacing.xs },
  title: { fontSize: 16, fontWeight: '700' },
  description: { fontSize: 13, lineHeight: 19 },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  status: {
    overflow: 'hidden',
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.sm,
    fontSize: 11,
    fontWeight: '600',
  },
  percentage: { fontSize: 14, fontWeight: '700' },
  progressTrack: { height: 7, borderRadius: radius.full, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radius.full },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  metaText: { fontSize: 12 },
});
