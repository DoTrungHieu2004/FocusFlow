import { Project } from '../../data/projects';
import { Task } from '../../data/tasks';

export interface AppDataState {
  tasks: Task[];
  projects: Project[];
}

export interface AppDataContextValue extends AppDataState {
  // Task actions
  addTask: (task: Omit<Task, 'id'>) => Task;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  toggleTask: (taskId: string) => void;

  // Project actions
  addProject: (project: Omit<Project, 'id'>) => Project;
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
