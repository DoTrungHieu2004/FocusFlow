import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays, Plus, Search, SlidersHorizontal } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';
import { TAB_BAR_CONTENT_OFFSET } from '../../constants/layout';

import { getTaskCategory, type Task, type TaskPriority } from '../../data/tasks';
import { initialProjects } from '../../data/projects';

import TaskFilters, { TaskFilter } from '../../components/tasks/TaskFilters';
import TaskSummary from '../../components/tasks/TaskSummary';
import TaskListItem from '../../components/tasks/TaskListItem';
import TaskFilterModal, { TaskFilterOptions } from '../../components/tasks/TaskFilterModal';
import AddTaskModal from '../../components/tasks/AddTaskModal';

import { useAppData } from '../../contexts/AppDataContext/useAppData';
import { RootStackParamList } from '../../navigation/types';

export default function TasksScreen() {
  const { theme } = useTheme();
  const { colors } = theme;

  const { tasks, addTask, updateTask, deleteTask, toggleTask } = useAppData();

  const [selectedFilter, setSelectedFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [filterOptions, setFilterOptions] = useState<TaskFilterOptions>({
    priority: 'all',
    sort: 'dueDate',
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  const filteredTasks = useMemo(() => {
    const result = tasks.filter((task) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(query) || task.project.toLowerCase().includes(query);

      const category = getTaskCategory(task.dueDate);

      const matchesCategory =
        selectedFilter === 'all' ||
        (selectedFilter === 'completed' && task.completed) ||
        (selectedFilter === 'today' && category === 'today') ||
        (selectedFilter === 'upcoming' && category === 'upcoming');

      const matchesPriority =
        filterOptions.priority === 'all' || task.priority === filterOptions.priority;

      return matchesSearch && matchesCategory && matchesPriority;
    });

    const priorityOrder: Record<TaskPriority, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };

    return result.sort((a, b) => {
      if (filterOptions.sort === 'priority') {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }

      return a.dueDate.localeCompare(b.dueDate) || a.dueTime.localeCompare(b.dueTime);
    });
  }, [tasks, searchQuery, selectedFilter, filterOptions]);

  const handleToggleTask = (taskId: string) => {
    toggleTask(taskId);
  };

  const handleCreateTask = (taskData: Omit<Task, 'id'>) => {
    addTask(taskData);
    setShowAddTaskModal(false);
  };

  const handleApplyFilters = (options: TaskFilterOptions) => {
    setFilterOptions(options);
  };

  const handleResetFilters = () => {
    setFilterOptions({
      priority: 'all',
      sort: 'dueDate',
    });
  };

  const handleUpdateTask = (updatedTask: Task) => {
    updateTask(updatedTask);
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
  };

  const todayTasks = filteredTasks.filter((task) => getTaskCategory(task.dueDate) === 'today');

  const upcomingTasks = filteredTasks.filter(
    (task) => getTaskCategory(task.dueDate) === 'upcoming',
  );

  const renderTaskGroup = (title: string, groupTasks: Task[], showDate = false) => {
    if (groupTasks.length === 0) return null;

    return (
      <View style={styles.taskGroup}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.taskCount, { color: colors.textSecondary }]}>
            {groupTasks.length} tasks
          </Text>
        </View>

        {groupTasks.map((task) => (
          <TaskListItem key={task.id} task={task} onToggle={toggleTask} onPress={handleTaskPress} />
        ))}
      </View>
    );
  };

  const showGroupedTasks =
    selectedFilter === 'all' || selectedFilter === 'today' || selectedFilter === 'upcoming';

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleTaskPress = (task: Task) => {
    navigation.navigate('TaskDetails', {
      taskId: task.id,
    });
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      {/* Fixed header */}
      <View
        style={[
          styles.header,
          { backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.text }]}>My Tasks</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Stay organized and get things done
          </Text>
        </View>

        <Pressable
          onPress={() => Alert.alert('Calendar', 'Calendar will be added later.')}
          style={[
            styles.headerButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <CalendarDays size={20} color={colors.text} />
        </Pressable>
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <TaskSummary total={tasks.length} completed={completedCount} remaining={remainingCount} />

        {/* Search */}
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Search size={19} color={colors.textSecondary} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search tasks or projects..."
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
            returnKeyType="search"
          />
          <Pressable
            onPress={() => setShowFilterModal(true)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Open task filters"
          >
            <SlidersHorizontal
              size={19}
              color={
                filterOptions.priority !== 'all' || filterOptions.sort !== 'dueDate'
                  ? colors.primary
                  : colors.textSecondary
              }
            />
          </Pressable>
        </View>

        {/* Filter tabs */}
        <TaskFilters selected={selectedFilter} onChange={setSelectedFilter} />

        {/* Task list */}
        {filteredTasks.length > 0 ? (
          showGroupedTasks ? (
            <View style={styles.taskList}>
              {selectedFilter !== 'upcoming' && renderTaskGroup('Today', todayTasks)}
              {selectedFilter !== 'today' && renderTaskGroup('Upcoming', upcomingTasks)}
            </View>
          ) : (
            <View style={styles.taskList}>{renderTaskGroup('Completed tasks', filteredTasks)}</View>
          )
        ) : (
          <View style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.surface }]}>
              <Search size={25} color={colors.textSecondary} />
            </View>

            <Text style={[styles.emptyTitle, { color: colors.text }]}>No tasks found</Text>
            <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
              Try another search or change your filters.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Fixed bottom action */}
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.background, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          onPress={() => setShowAddTaskModal(true)}
          style={[styles.addButton, { backgroundColor: colors.primary }]}
        >
          <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
          <Text style={styles.addButtonText}>Add new task</Text>
        </Pressable>
      </View>

      <AddTaskModal
        visible={showAddTaskModal}
        projects={initialProjects}
        onClose={() => setShowAddTaskModal(false)}
        onSubmit={handleCreateTask}
      />

      <TaskFilterModal
        visible={showFilterModal}
        value={filterOptions}
        onClose={() => setShowFilterModal(false)}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerText: { gap: spacing.xs },
  title: { fontSize: 25, fontWeight: '700' },
  subtitle: { fontSize: 12 },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: { flex: 1 },
  scrollContent: { padding: spacing.xl, paddingBottom: 110, gap: spacing.xl },
  searchContainer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  searchInput: { flex: 1, fontSize: 13, paddingVertical: spacing.sm },
  taskList: { gap: spacing.xl },
  taskGroup: { gap: spacing.xs },
  taskCount: { fontSize: 11 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['3xl'],
    gap: spacing.sm,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  emptyDescription: { fontSize: 12, textAlign: 'center' },
  footer: {
    bottom: TAB_BAR_CONTENT_OFFSET + 22,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  addButton: {
    height: 50,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
