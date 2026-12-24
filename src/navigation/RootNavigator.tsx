import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './types';

import MainTabNavigator from './MainTabNavigator';
import { TaskDetailsRoute } from './stacks/TasksNavigator';
import { ProjectDetailsRoute } from './stacks/ProjectsNavigator';
import CalendarScreen from '../screens/CalendarScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="Calendar" component={CalendarScreen} options={{ headerShown: false }} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsRoute} />
      <Stack.Screen name="ProjectDetails" component={ProjectDetailsRoute} />
    </Stack.Navigator>
  );
}
