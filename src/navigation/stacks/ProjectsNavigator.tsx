import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';

import { ProjectsStackParamList, RootStackParamList } from '../types';
import { useAppData } from '../../contexts/AppDataContext/useAppData';

import ProjectsScreen from '../../screens/main/ProjectsScreen';
import ProjectDetailsScreen from '../../screens/ProjectDetailsScreen';
import { MissingDataScreen } from '../../screens/MissingDataScreen';

const Stack = createNativeStackNavigator<ProjectsStackParamList>();

type ProjectDetailsRouteProps = NativeStackScreenProps<RootStackParamList, 'ProjectDetails'>;

export default function ProjectsNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProjectsList" component={ProjectsScreen} />
    </Stack.Navigator>
  );
}

export function ProjectDetailsRoute({ route, navigation }: ProjectDetailsRouteProps) {
  const { getProjectById, getProjectTasks, updateProject, deleteProject, toggleTask } =
    useAppData();

  const project = getProjectById(route.params.projectId);

  if (!project) {
    return <MissingDataScreen message="Project not found." />;
  }

  const tasks = getProjectTasks(project.name);

  return (
    <ProjectDetailsScreen
      project={project}
      tasks={tasks}
      onBack={() => navigation.goBack()}
      onUpdate={updateProject}
      onDelete={(projectId) => {
        deleteProject(projectId);
        navigation.goBack();
      }}
      onTaskToggle={toggleTask}
      onTaskPress={(task) => {
        navigation.push('TaskDetails', {
          taskId: task.id,
        });
      }}
    />
  );
}
