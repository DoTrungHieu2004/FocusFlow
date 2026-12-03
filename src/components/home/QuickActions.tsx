import { StyleSheet, View } from 'react-native';
import { CalendarDays, Plus } from 'lucide-react-native';

import { spacing } from '../../constants/spacing';
import { AppButton, AppText } from '../ui';

interface QuickActionsProps {
  onAddTask?: () => void;
  onOpenCalendar?: () => void;
}

export function QuickActions({ onAddTask, onOpenCalendar }: QuickActionsProps) {
  return (
    <View style={styles.container}>
      <AppText variant="h4">Quick actions</AppText>

      <View style={styles.actions}>
        <View style={styles.primaryAction}>
          <AppButton title="Add task" leftIcon={Plus} fullWidth onPress={onAddTask} />
        </View>

        <View style={styles.secondaryAction}>
          <AppButton
            title="Calendar"
            leftIcon={CalendarDays}
            variant="outline"
            fullWidth
            onPress={onOpenCalendar}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.sm },
  primaryAction: { flex: 1 },
  secondaryAction: { flex: 1 },
});
