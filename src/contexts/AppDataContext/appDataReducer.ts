import { Project } from '../../data/projects';
import { Task } from '../../data/tasks';

import { AppDataState } from './appDataTypes';

export type AppDataAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string };

export function appDataReducer(state: AppDataState, action: AppDataAction): AppDataState {
  switch (action.type) {
    case 'ADD_TASK': {
      return { ...state, tasks: [...state.tasks, action.payload] };
    }
    case 'UPDATE_TASK': {
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.payload.id ? action.payload : task)),
      };
    }
    case 'DELETE_TASK': {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }
    case 'TOGGLE_TASK': {
      return {
        ...state,
        tasks: state.tasks.map((task) => {
          if (task.id !== action.payload) return task;

          const completed = !task.completed;

          return {
            ...task,
            completed,
            completedAt: completed ? new Date().toISOString() : null,
            updatedAt: new Date().toISOString(),
          };
        }),
      };
    }
    case 'ADD_PROJECT': {
      return { ...state, projects: [...state.projects, action.payload] };
    }
    case 'UPDATE_PROJECT': {
      const oldProject = state.projects.find((project) => project.id === action.payload.id);

      if (!oldProject) return state;

      const updatedProject = action.payload;

      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === updatedProject.id ? updatedProject : project,
        ),
        tasks:
          oldProject.name !== updatedProject.name
            ? state.tasks.map((task) =>
                task.project === oldProject.name ? { ...task, project: updatedProject.name } : task,
              )
            : state.tasks,
      };
    }
    case 'DELETE_PROJECT': {
      const project = state.projects.find((item) => item.id === action.payload);

      if (!project) return state;

      return {
        ...state,
        projects: state.projects.filter((item) => item.id !== action.payload),
        tasks: state.tasks.map((task) =>
          task.project === project.name ? { ...task, project: 'Personal' } : task,
        ),
      };
    }
    default:
      return state;
  }
}
