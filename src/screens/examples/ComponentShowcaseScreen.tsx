import { ScrollView, StyleSheet, View } from 'react-native';
import { CalendarDays, CheckCircle2, Search } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import {
  AppBadge,
  AppButton,
  AppCard,
  AppDivider,
  AppIcon,
  AppInput,
  AppText,
} from '../../components/ui';

export default function ComponentShowcaseScreen() {
  const { theme, mode, setMode } = useTheme();
  const { colors } = theme;

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.header}>
        <AppText variant="h2">UI Components</AppText>
        <AppText color={colors.textSecondary}>FocusFlow Design System</AppText>
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Typography</AppText>
        <AppText variant="h1">Heading 1</AppText>
        <AppText variant="h2">Heading 2</AppText>
        <AppText variant="h3">Heading 3</AppText>
        <AppText variant="body">Body text example</AppText>
        <AppText variant="caption" color={colors.textSecondary}>
          Caption example
        </AppText>
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Buttons</AppText>

        <AppButton title="Primary button" />
        <AppButton title="Secondary button" variant="secondary" />
        <AppButton title="Outline button" variant="outline" />
        <AppButton title="Ghost button" variant="ghost" />
        <AppButton title="Create task" leftIcon={CheckCircle2} />
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Inputs</AppText>

        <AppInput label="Search..." placeholder="Search tasks..." leftIcon={Search} />
        <AppInput
          label="Task name..."
          placeholder="Enter task name"
          helperText="Give your task a meaningful name."
        />
        <AppInput label="Email" placeholder="Enter your email" error="Invalid email address" />
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Cards</AppText>

        <AppCard>
          <AppText variant="h4">Today's Tasks</AppText>
          <AppText color={colors.textSecondary}>5 of 8 tasks completed</AppText>
        </AppCard>

        <AppCard variant="elevated">
          <AppText variant="h4">Upcoming Deadline</AppText>
          <AppIcon icon={CalendarDays} color={colors.primary} />
          <AppText>Project presentation</AppText>
        </AppCard>
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Badges</AppText>

        <View style={styles.badges}>
          <AppBadge label="High" variant="error" />
          <AppBadge label="Medium" variant="warning" />
          <AppBadge label="Completed" variant="success" />
          <AppBadge label="In Progress" variant="info" />
          <AppBadge label="Pending" variant="neutral" />
          <AppBadge label="Primary" variant="primary" />
        </View>
      </View>

      <AppDivider />

      <View style={styles.section}>
        <AppText variant="h4">Theme</AppText>

        {(['system', 'light', 'dark'] as const).map((item) => (
          <AppButton
            key={item}
            title={item.toUpperCase()}
            variant={mode === item ? 'primary' : 'outline'}
            onPress={() => setMode(item)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.xl, paddingBottom: spacing['3xl'], gap: spacing.lg },
  header: { gap: spacing.xs },
  section: { gap: spacing.md },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
