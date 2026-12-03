import { Pressable, StyleSheet, View } from 'react-native';
import { CheckCircle2, Circle } from 'lucide-react-native';

import type { Task } from '../../data/dashboard';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { AppBadge, AppIcon, AppText } from '../ui';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const priorityVariant = {
    high: 'error',
    medium: 'warning',
    low: 'success',
  } as const;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => onToggle(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        style={styles.checkButton}
      >
        <AppIcon
          icon={task.completed ? CheckCircle2 : Circle}
          size={22}
          color={task.completed ? colors.success : colors.textSecondary}
        />
      </Pressable>

      <View style={styles.content}>
        <AppText
          variant="bodySmall"
          weight="600"
          style={task.completed ? { textDecorationLine: 'line-through', opacity: 0.55 } : undefined}
        >
          {task.title}
        </AppText>

        <View style={styles.meta}>
          <AppText variant="caption" color={colors.textSecondary}>
            {task.project}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {task.dueTime}
          </AppText>
        </View>
      </View>

      <AppBadge label={task.priority} variant={priorityVariant[task.priority]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  checkButton: { paddingVertical: spacing.xs },
  content: { flex: 1, gap: spacing.xs },
  meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
