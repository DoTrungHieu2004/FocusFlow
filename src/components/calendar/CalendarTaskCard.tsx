import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Clock3 } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';

import { Task } from '../../data/tasks';

interface CalendarTaskCardProps {
  task: Task;
  onPress: () => void;
}

export default function CalendarTaskCard({ task, onPress }: CalendarTaskCardProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const getPriorityColor = () => {
    switch (task.priority.toLowerCase()) {
      case 'high':
        return colors.error;
      case 'medium':
        return colors.warning;
      default:
        return colors.success;
    }
  };

  const priorityColor = getPriorityColor();

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      {/* Priority indicator */}
      <View style={[styles.priorityLine, { backgroundColor: priorityColor }]} />

      <View style={styles.content}>
        {/* Title & completion */}
        <View style={styles.topRow}>
          <Text
            numberOfLines={2}
            style={[
              styles.title,
              {
                color: colors.text,
                textDecorationLine: task.completed ? 'line-through' : 'none',
                opacity: task.completed ? 0.55 : 1,
              },
            ]}
          >
            {task.title}
          </Text>
          {task.completed && <CheckCircle2 size={18} color={colors.success} />}
        </View>

        {/* Project */}
        <Text numberOfLines={1} style={[styles.project, { color: colors.textSecondary }]}>
          {task.project || 'Personal'}
        </Text>

        {/* Metadata */}
        <View style={styles.bottomRow}>
          <View style={styles.timeContainer}>
            <Clock3 size={14} color={colors.textSecondary} />
            <Text style={[styles.time, { color: colors.text }]}>{task.dueTime || 'No time'}</Text>
          </View>

          <View
            style={[
              styles.priorityBadge,
              {
                backgroundColor: `${priorityColor}18`,
              },
            ]}
          >
            <Text style={[styles.priorityText, { color: priorityColor }]}>{task.priority}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    minHeight: 100,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  priorityLine: { width: 4 },
  content: { flex: 1, padding: 14 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  project: { fontSize: 11, marginTop: 5 },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  timeContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  time: { fontSize: 11 },
  priorityBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 },
  priorityText: { fontSize: 10, fontWeight: '700', textTransform: 'capitalize' },
});
