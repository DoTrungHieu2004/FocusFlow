import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Circle, CircleCheck, Clock3 } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import type { Task } from '../../data/tasks';

interface TaskListItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onPress: (task: Task) => void;
}

const priorityColors = { high: '#EF4444', medium: '#F59E0B', low: '#0EA5E9' };

export default function TaskListItem({ task, onToggle, onPress }: TaskListItemProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const priorityColor = priorityColors[task.priority];

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <Pressable
        onPress={() => onToggle(task.id)}
        hitSlop={8}
        style={styles.checkbox}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
      >
        {task.completed ? (
          <CircleCheck size={23} color={colors.primary} />
        ) : (
          <Circle size={23} color={colors.textSecondary} />
        )}
      </Pressable>

      <Pressable
        onPress={() => onPress(task)}
        style={styles.content}
        accessibilityRole="button"
        accessibilityLabel={`View task details: ${task.title}`}
      >
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            {
              color: task.completed ? colors.textSecondary : colors.text,
              textDecorationLine: task.completed ? 'line-through' : 'none',
            },
          ]}
        >
          {task.title}
        </Text>

        <View style={styles.metadata}>
          <Text style={[styles.project, { color: colors.textSecondary }]}>{task.project}</Text>

          <View style={styles.dot} />

          <Clock3 size={12} color={colors.textSecondary} />

          <Text style={[styles.time, { color: colors.textSecondary }]}>{task.dueTime}</Text>
        </View>
      </Pressable>

      <View style={[styles.priority, { backgroundColor: `${priorityColor}18` }]}>
        <Text style={[styles.priorityText, { color: priorityColor }]}>
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  checkbox: { paddingVertical: spacing.xs },
  content: { flex: 1, gap: spacing.xs },
  title: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  metadata: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  project: { fontSize: 11 },
  dot: { width: 3, height: 3, borderRadius: radius.full, backgroundColor: '#94A3B8' },
  time: { fontSize: 11 },
  priority: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  priorityDot: { width: 6, height: 6, borderRadius: radius.full },
  priorityText: { fontSize: 10, fontWeight: '600' },
});
