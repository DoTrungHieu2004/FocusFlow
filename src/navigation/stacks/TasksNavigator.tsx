import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList, TasksStackParamList } from '../types';
import { useAppData } from '../../contexts/AppDataContext/useAppData';

import TasksScreen from '../../screens/main/TasksScreen';
import TaskDetailsScreen from '../../screens/TaskDetailsScreen';
import { MissingDataScreen } from '../../screens/MissingDataScreen';

const Stack = createNativeStackNavigator<TasksStackParamList>();

type TaskDetailsRouteProps = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export default function TasksNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TasksList" component={TasksScreen} />
    </Stack.Navigator>
  );
}

export function TaskDetailsRoute({ route, navigation }: TaskDetailsRouteProps) {
  const { getTaskById, updateTask, deleteTask } = useAppData();

  const task = getTaskById(route.params.taskId);

  if (!task) {
    return <MissingDataScreen message="Task not found." />;
  }

  return (
    <TaskDetailsScreen
      task={task}
      onBack={() => navigation.goBack()}
      onUpdate={updateTask}
      onDelete={(taskId) => {
        deleteTask(taskId);
        navigation.goBack();
      }}
    />
  );
}
