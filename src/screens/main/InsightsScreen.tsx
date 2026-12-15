import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';
import { Task } from '../../data/tasks';
import {
  getPriorityDistribution,
  getProductivitySummary,
  getProjectProgress,
  getRecentActivity,
  getWeeklyProductivity,
} from '../../data/insights';

import { InsightsHeader } from '../../components/insights/InsightsHeader';
import { ProductivityOverview } from '../../components/insights/ProductivityOverview';
import { WeeklyProductivityChart } from '../../components/insights/WeeklyProductivityChart';
import { TaskDistributionChart } from '../../components/insights/TaskDistributionChart';
import { ProjectProgressList } from '../../components/insights/ProjectProgressList';
import { RecentActivityList } from '../../components/insights/RecentActivityList';

interface Props {
  tasks: Task[];
  projects: Project[];
}

export const InsightsScreen = ({ tasks, projects }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const summary = getProductivitySummary(tasks);
  const weeklyData = getWeeklyProductivity(tasks);
  const priorityData = getPriorityDistribution(tasks);
  const projectData = getProjectProgress(projects, tasks);
  const recentActivities = getRecentActivity(tasks);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.header}>
        <InsightsHeader />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ProductivityOverview summary={summary} />
        <WeeklyProductivityChart data={weeklyData} />
        <TaskDistributionChart data={priorityData} />
        <ProjectProgressList projects={projectData} />
        <RecentActivityList tasks={recentActivities} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.lg },
  scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing['3xl'], gap: spacing.xl },
});
