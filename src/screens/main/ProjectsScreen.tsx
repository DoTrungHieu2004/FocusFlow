import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FolderKanban, Plus, Search, SlidersHorizontal } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { initialProjects, Project } from '../../data/projects';
import { initialTasks, Task } from '../../data/tasks';

import ProjectFilters, { ProjectFilter } from '../../components/projects/ProjectFilters';
import ProjectOverview from '../../components/projects/ProjectOverview';
import ProjectCard from '../../components/projects/ProjectCard';
import AddProjectModal from '../../components/projects/AddProjectModal';

import ProjectDetailsScreen from './../ProjectDetailsScreen';

export default function ProjectsScreen() {
  const { theme } = useTheme();
  const { colors } = theme;

  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredProjects = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(keyword) ||
        project.description.toLowerCase().includes(keyword);

      const matchesFilter = filter === 'all' || project.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, filter]);

  const projectsWithProgress = useMemo(
    () =>
      projects.map((project) => {
        const projectTasks = tasks.filter((task) => task.project === project.name);

        return {
          ...project,
          totalTasks: projectTasks.length,
          completedTasks: projectTasks.filter((task) => task.completed).length,
        };
      }),
    [projects, tasks],
  );

  const handleCreateProject = (project: Project) => {
    setProjects((current) => [project, ...current]);
    setFilter('all');
    setSearch('');
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects((current) =>
      current.map((project) => (project.id === updatedProject.id ? updatedProject : project)),
    );

    if (updatedProject.name !== selectedProject?.name) {
      setTasks((current) =>
        current.map((task) =>
          task.project === selectedProject?.name
            ? {
                ...task,
                project: updatedProject.name,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      );
    }

    setSelectedProject(updatedProject);
  };

  const handleDeleteProject = (projectId: string) => {
    const deletedProject = projects.find((project) => project.id === projectId);

    if (!deletedProject) return;

    setTasks((current) =>
      current.map((task) =>
        task.project === deletedProject.name
          ? {
              ...task,
              project: 'Personal',
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );

    setProjects((current) => current.filter((project) => project.id !== projectId));

    setSelectedProject(null);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) return task;

        const completed = !task.completed;

        return {
          ...task,
          completed,
          completedAt: completed ? new Date().toISOString() : null,
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  };

  if (selectedProject) {
    return (
      <ProjectDetailsScreen
        project={selectedProject}
        tasks={tasks}
        onBack={() => setSelectedProject(null)}
        onUpdate={handleUpdateProject}
        onDelete={handleDeleteProject}
        onTaskToggle={handleToggleTask}
      />
    );
  }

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
        <View>
          <Text style={[styles.heading, { color: colors.text }]}>My projects</Text>
          <Text style={[styles.subheading, { color: colors.textSecondary }]}>
            Manage and track your work
          </Text>
        </View>

        <Pressable
          onPress={() => setShowAddModal(true)}
          style={[styles.headerButton, { backgroundColor: colors.primary }]}
          accessibilityRole="button"
          accessibilityLabel="Create project"
        >
          <Plus size={21} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ProjectOverview projects={projectsWithProgress} />

        {/* Search */}
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Search size={19} color={colors.textSecondary} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search projects..."
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
            returnKeyType="search"
          />
          <SlidersHorizontal size={18} color={colors.textSecondary} />
        </View>

        {/* Filter */}
        <ProjectFilters selected={filter} onChange={setFilter} />

        {/* List heading */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Projects</Text>
          <Text style={[styles.count, { color: colors.textSecondary }]}>
            {filteredProjects.length} projects
          </Text>
        </View>

        {/* Project list */}
        {filteredProjects.length > 0 ? (
          <View style={styles.projectList}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onPress={setSelectedProject} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <FolderKanban size={36} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No projects found</Text>
            <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
              Try another search or create a new project.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Fixed bottom action */}
      <View
        style={[
          styles.bottomAction,
          { backgroundColor: colors.background, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          onPress={() => setShowAddModal(true)}
          style={[styles.addButton, { backgroundColor: colors.primary }]}
        >
          <Plus size={19} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Create new project</Text>
        </Pressable>
      </View>

      <AddProjectModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleCreateProject}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: { fontSize: 24, fontWeight: '700' },
  subheading: { fontSize: 13, marginTop: spacing.xs },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: { flex: 1 },
  content: { padding: spacing.xl, gap: spacing.xl, paddingBottom: spacing['2xl'] },
  searchContainer: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: spacing.sm },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '700' },
  count: { fontSize: 12 },
  projectList: { gap: spacing.md },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['3xl'],
    gap: spacing.md,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  emptyDescription: { fontSize: 13, textAlign: 'center' },
  bottomAction: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  addButton: {
    minHeight: 50,
    borderRadius: radius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});
