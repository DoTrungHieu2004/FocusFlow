import { AppDataAction, AppDataState } from './appDataTypes';

export const appDataReducer = (state: AppDataState, action: AppDataAction): AppDataState => {
  switch (action.type) {
    case 'HYDRATE':
      return {
        tasks: action.payload.tasks,
        projects: action.payload.projects,
        isHydrated: true,
      };

    // -------------------------
    // Task actions
    // -------------------------

    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.payload.id ? action.payload : task)),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case 'TOGGLE_TASK': {
      const now = new Date().toISOString();

      return {
        ...state,
        tasks: state.tasks.map((task) => {
          if (task.id !== action.payload) return task;

          const completed = !task.completed;

          return {
            ...task,
            completed,
            completedAt: completed ? now : null,
            updatedAt: now,
          };
        }),
      };
    }

    // -------------------------
    // Project actions
    // -------------------------

    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload],
      };

    case 'UPDATE_PROJECT': {
      const oldProject = state.projects.find((project) => project.id === action.payload.id);

      const updatedProject = action.payload;

      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === updatedProject.id ? updatedProject : project,
        ),

        // Keep Task.project synchronized when project name changes.
        tasks:
          oldProject && oldProject.name !== updatedProject.name
            ? state.tasks.map((task) =>
                task.project === oldProject.name ? { ...task, project: updatedProject.name } : task,
              )
            : state.tasks,
      };
    }

    case 'DELETE_PROJECT': {
      const deletedProject = state.projects.find((project) => project.id === action.payload);

      if (!deletedProject) return state;

      return {
        ...state,
        projects: state.projects.filter((project) => project.id !== action.payload),

        // Preserve tasks by moving them to Personal.
        tasks: state.tasks.map((task) =>
          task.project === deletedProject.name ? { ...task, project: 'Personal' } : task,
        ),
      };
    }

    default:
      return state;
  }
};
