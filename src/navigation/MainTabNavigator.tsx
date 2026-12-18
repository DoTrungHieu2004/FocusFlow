import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { MainTabParamList } from './types';

import TabBar from './TabBar';
import HomeScreen from '../screens/main/HomeScreen';
import TasksNavigator from './stacks/TasksNavigator';
import ProjectsNavigator from './stacks/ProjectsNavigator';
import ProfileNavigator from './stacks/ProfileNavigator';
import InsightsScreen from '../screens/main/InsightsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, tabBarHideOnKeyboard: true }}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="TasksTab" component={TasksNavigator} options={{ title: 'Tasks' }} />
      <Tab.Screen
        name="ProjectsTab"
        component={ProjectsNavigator}
        options={{ title: 'Projects' }}
      />
      <Tab.Screen name="InsightsTab" component={InsightsScreen} options={{ title: 'Insights' }} />
      <Tab.Screen name="ProfileTab" component={ProfileNavigator} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
