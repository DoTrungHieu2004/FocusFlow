import type { Project } from '@/data/projects';
import type { Task } from '@/data/tasks';

export interface AppDataState {
  tasks: Task[];
  projects: Project[];
  isHydrated: boolean;
}

export interface AppDataSnapshot {
  tasks: Task[];
  projects: Project[];
}

export type AppDataAction =
  | { type: 'HYDRATE'; payload: AppDataSnapshot }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string };

export interface AppDataContextValue {
  tasks: Task[];
  projects: Project[];

  isLoading: boolean;

  // Task actions
  addTask: (taskData: Omit<Task, 'id'>) => Task;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  toggleTask: (taskId: string) => void;

  // Project actions
  addProject: (projectData: Omit<Project, 'id'>) => Project;
  updateProject: (project: Project) => void;
  deleteProject: (projectId: string) => void;

  projectsWithProgress: Project[];

  // Getters
  getTaskById: (taskId: string) => Task | null;
  getProjectById: (projectId: string) => Project | null;
  getProjectTasks: (projectName: string) => Task[];

  // Derived data
  completedTasks: number;
  remainingTasks: number;
  completionRate: number;
}
