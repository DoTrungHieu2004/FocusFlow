import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  ListTodo,
  Pencil,
  Trash,
} from 'lucide-react-native';

import { useTheme } from '../theme/useTheme';
import { spacing } from '../constants/spacing';
import { radius } from '../constants/radius';

import { Project } from '../data/projects';
import { Task } from '../data/tasks';

import TaskListItem from '../components/tasks/TaskListItem';
import EditProjectModal from '../components/projects/EditProjectModal';

interface Props {
  project: Project;
  tasks: Task[];
  onBack: () => void;
  onUpdate: (project: Project) => void;
  onDelete: (projectId: string) => void;
  onTaskToggle: (taskId: string) => void;
  onTaskPress?: (task: Task) => void;
}

const statusLabels = {
  active: 'In progress',
  completed: 'Completed',
  'on-hold': 'On hold',
};

export default function ProjectDetailsScreen({
  project,
  tasks,
  onBack,
  onUpdate,
  onDelete,
  onTaskToggle,
  onTaskPress,
}: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [showEditModal, setShowEditModal] = useState(false);

  // Current project tasks are matched by project name
  // because the existing Task model stores project as a string.
  const projectTasks = useMemo(
    () => tasks.filter((task) => task.project === project.name),
    [tasks, project.name],
  );

  const completedTasks = projectTasks.filter((task) => task.completed).length;
  const totalTasks = projectTasks.length;
  const remainingTasks = totalTasks - completedTasks;

  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const dueDate = new Date(`${project.dueDate}T00:00:00`).toLocaleDateString('en-GB', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleDelete = () => {
    Alert.alert(
      'Delete project',
      `Are you sure want to delete "${project.name}"? Its tasks will not be deleted.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(project.id) },
      ],
    );
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right', 'bottom']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      {/* Fixed header */}
      <View
        style={[
          styles.header,
          { backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <Pressable onPress={onBack} style={styles.iconButton}>
          <ArrowLeft size={22} color={colors.text} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.text }]}>Project details</Text>

        <View style={styles.headerActions}>
          <Pressable onPress={() => setShowEditModal(true)} style={styles.iconButton}>
            <Pencil size={19} color={colors.text} />
          </Pressable>
          <Pressable onPress={handleDelete} style={styles.iconButton}>
            <Trash size={21} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Project information */}
        <View
          style={[
            styles.projectInfo,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.projectTitleRow}>
            <View style={[styles.projectColor, { backgroundColor: project.color }]} />
            <View style={styles.projectTitleContent}>
              <Text style={[styles.projectName, { color: colors.text }]}>{project.name}</Text>
              <Text style={[styles.projectDescription, { color: colors.textSecondary }]}>
                {project.description || 'No project description.'}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  project.status === 'completed'
                    ? `${colors.success}18`
                    : project.status === 'on-hold'
                      ? `${colors.warning}18`
                      : colors.primaryTint,
              },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    project.status === 'completed'
                      ? colors.success
                      : project.status === 'on-hold'
                        ? colors.warning
                        : colors.primary,
                },
              ]}
            >
              {statusLabels[project.status]}
            </Text>
          </View>

          <View style={styles.dateRow}>
            <CalendarDays size={17} color={colors.textSecondary} />
            <Text style={[styles.dateText, { color: colors.textSecondary }]}>Due {dueDate}</Text>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Project progress</Text>
            <Text style={[styles.progressValue, { color: colors.primary }]}>{progress}%</Text>
          </View>

          <View
            style={[
              styles.progressCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%`, backgroundColor: project.color },
                ]}
              />
            </View>

            <Text style={[styles.progressCaption, { color: colors.textSecondary }]}>
              {completedTasks} of {totalTasks} tasks completed
            </Text>

            <View style={styles.statRow}>
              <View style={styles.stat}>
                <CheckCircle2 size={18} color={colors.success} />
                <Text style={[styles.statValue, { color: colors.text }]}>{completedTasks}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Completed</Text>
              </View>

              <View style={styles.stat}>
                <Circle size={18} color={colors.warning} />
                <Text style={[styles.statValue, { color: colors.text }]}>{remainingTasks}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Remaining</Text>
              </View>

              <View style={styles.stat}>
                <ListTodo size={18} color={colors.primary} />
                <Text style={[styles.statValue, { color: colors.text }]}>{totalTasks}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total tasks</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Project tasks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Project tasks</Text>
            <Text style={[styles.taskCount, { color: colors.textSecondary }]}>
              {totalTasks} tasks
            </Text>
          </View>

          {projectTasks.length > 0 ? (
            <View style={styles.taskList}>
              {projectTasks.map((task) => (
                <TaskListItem
                  key={task.id}
                  task={task}
                  onToggle={onTaskToggle}
                  onPress={(selectedTask) => onTaskPress?.(selectedTask)}
                />
              ))}
            </View>
          ) : (
            <View
              style={[
                styles.emptyState,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <ListTodo size={30} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No tasks yet</Text>
              <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
                Tasks assigned to this project will appear here.
              </Text>
            </View>
          )}
        </View>

        {/* Project metadata */}
        <View style={styles.metadata}>
          <Text style={[styles.metadataText, { color: colors.textSecondary }]}>
            Created {new Date(project.createdAt).toLocaleDateString()}
          </Text>
          <Text style={[styles.metadataText, { color: colors.textSecondary }]}>
            Updated {new Date(project.updatedAt).toLocaleDateString()}
          </Text>
        </View>
      </ScrollView>

      {/* Fixed bottom action */}
      <View
        style={[
          styles.bottomAction,
          { backgroundColor: colors.background, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          onPress={() => setShowEditModal(true)}
          style={[styles.editButton, { backgroundColor: colors.primary }]}
        >
          <Pencil size={17} color="#FFFFFF" />
          <Text style={styles.editButtonText}>Edit project</Text>
        </Pressable>
      </View>

      <EditProjectModal
        visible={showEditModal}
        project={project}
        onClose={() => setShowEditModal(false)}
        onSave={onUpdate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    minHeight: 58,
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 16, fontWeight: '700' },
  headerActions: { flexDirection: 'row' },
  iconButton: { width: 42, height: 42, justifyContent: 'center', alignItems: 'center' },
  scrollView: { flex: 1 },
  content: { padding: spacing.xl, gap: spacing.xl, paddingBottom: spacing['2xl'] },
  projectInfo: { padding: spacing.lg, borderWidth: 1, borderRadius: radius.lg, gap: spacing.md },
  projectTitleRow: { flexDirection: 'row', gap: spacing.md },
  projectColor: { width: 5, minHeight: 48, borderRadius: radius.full },
  projectTitleContent: { flex: 1, gap: spacing.xs },
  projectName: { fontSize: 20, fontWeight: '700' },
  projectDescription: { fontSize: 13, lineHeight: 19 },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  statusText: { fontSize: 12, fontWeight: '600' },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dateText: { fontSize: 13 },
  section: { gap: spacing.md },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '700' },
  progressValue: { fontSize: 17, fontWeight: '700' },
  progressCard: { padding: spacing.lg, borderWidth: 1, borderRadius: radius.lg, gap: spacing.md },
  progressTrack: { height: 9, borderRadius: radius.full, overflow: 'hidden' },
  progressFill: { height: '100%', borderEndEndRadius: radius.full },
  progressCaption: { fontSize: 12 },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#94A3B8',
  },
  stat: { flex: 1, alignItems: 'center', gap: spacing.xs },
  statValue: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 11 },
  taskCount: { fontSize: 12 },
  taskList: { gap: spacing.md },
  emptyState: {
    padding: spacing.xl,
    borderWidth: 1,
    borderRadius: radius.lg,
    alignItems: 'center',
  },
  emptyTitle: { fontSize: 15, fontWeight: '700' },
  emptyDescription: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
  metadata: { gap: spacing.xs, alignItems: 'center' },
  metadataText: { fontSize: 11 },
  bottomAction: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  editButton: {
    minHeight: 50,
    borderRadius: radius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  editButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});
