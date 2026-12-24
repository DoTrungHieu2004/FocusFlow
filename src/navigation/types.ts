import { NavigatorScreenParams } from '@react-navigation/native';

export type TasksStackParamList = {
  TasksList: undefined;
};

export type ProjectsStackParamList = {
  ProjectsList: undefined;
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  TasksTab: NavigatorScreenParams<TasksStackParamList>;
  ProjectsTab: NavigatorScreenParams<ProjectsStackParamList>;
  InsightsTab: undefined;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Calendar: undefined;
  TaskDetails: {
    taskId: string;
  };
  ProjectDetails: {
    projectId: string;
  };
};
