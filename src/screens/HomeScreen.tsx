import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight } from 'lucide-react-native';

import { AppDivider, AppText } from '../components/ui';
import { DashboardHeader } from '../components/home/DashboardHeader';
import { DailyOverviewCard } from '../components/home/DailyOverviewCard';
import { TaskItem } from '../components/home/TaskItem';
import { QuickActions } from '../components/home/QuickActions';
import { ProjectSection } from '../components/home/ProjectSection';
import { UpcomingSection } from '../components/home/UpcomingSection';

import { useTheme } from '../theme/useTheme';
import { spacing } from '../constants/spacing';

import { initialTasks, projects, Task } from '../data/dashboard';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { colors } = theme;

  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const completedCount = tasks.filter((task) => task.completed).length;

  const toggleTask = (id: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  };

  const handleAddTask = () => {
    Alert.alert('Add Task', 'Task creation will be implemented later.');
  };

  const handleOpenCalendar = () => {
    Alert.alert('Calendar', 'Calendar screen will be implemented later.');
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right', 'bottom']}
    >
      <View
        style={[
          styles.headerContainer,
          { backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <DashboardHeader />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <DailyOverviewCard completed={completedCount} total={tasks.length} />
        <QuickActions onAddTask={handleAddTask} onOpenCalendar={handleOpenCalendar} />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleGroup}>
              <AppText variant="h4">Today's tasks</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {tasks.length - completedCount} tasks remaining
              </AppText>
            </View>

            <Pressable
              onPress={() => Alert.alert('Tasks', 'Tasks screen will be implemented later')}
              style={styles.seeAll}
            >
              <AppText variant="caption" color={colors.primary} weight="600">
                See all
              </AppText>
              <ChevronRight size={16} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.taskList}>
            {tasks.map((task, index) => (
              <View key={task.id}>
                <TaskItem task={task} onToggle={toggleTask} />

                {index !== tasks.length - 1 && <AppDivider color={colors.border} />}
              </View>
            ))}
          </View>
        </View>

        <ProjectSection projects={projects} />
        <UpcomingSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  headerContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  scrollView: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing['2xl'],
    gap: spacing.xl,
  },
  section: { gap: spacing.md },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleGroup: { gap: spacing.xs },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  taskList: { gap: 0 },
});
