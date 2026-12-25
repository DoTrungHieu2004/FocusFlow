import { type ReactNode, useCallback, useMemo, useReducer } from 'react';

import { initialTasks, type Task } from '@/data/tasks';
import { initialProjects, type Project } from '@/data/projects';

import { appDataReducer } from './appDataReducer';
import type { AppDataContextValue, AppDataState } from './appDataTypes';
import { AppDataContext } from './AppDataContext';

interface AppDataProviderProps {
  children: ReactNode;
}

const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const initialState: AppDataState = {
  tasks: initialTasks,
  projects: initialProjects,
  isHydrated: false,
};

export default function AppDataProvider({ children }: AppDataProviderProps) {
  const [state, dispatch] = useReducer(appDataReducer, initialState);

  // -------------------------
  // Task actions
  // -------------------------

  const addTask = useCallback((taskData: Omit<Task, 'id'>) => {
    const newTask: Task = { ...taskData, id: createId('task') };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: { ...task, updatedAt: new Date().toISOString() } });
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: taskId });
  }, []);

  // -------------------------
  // Project actions
  // -------------------------

  const addProject = useCallback((projectData: Omit<Project, 'id'>) => {
    const newProject: Project = { ...projectData, id: createId('project') };
    dispatch({ type: 'ADD_PROJECT', payload: newProject });
    return newProject;
  }, []);

  const updateProject = useCallback((project: Project) => {
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: { ...project, updatedAt: new Date().toISOString() },
    });
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    dispatch({ type: 'DELETE_PROJECT', payload: projectId });
  }, []);

  const projectsWithProgress = useMemo(
    () =>
      state.projects.map((project) => {
        const projectTasks = state.tasks.filter((task) => task.project === project.name);

        return {
          ...project,
          totalTasks: projectTasks.length,
          completedTasks: projectTasks.filter((task) => task.completed).length,
        };
      }),
    [state.projects, state.tasks],
  );

  // -------------------------
  // Getters
  // -------------------------

  const getTaskById = useCallback(
    (taskId: string) => state.tasks.find((task) => task.id === taskId) ?? null,
    [state.tasks],
  );

  const getProjectById = useCallback(
    (projectId: string) => state.projects.find((project) => project.id === projectId) ?? null,
    [state.projects],
  );

  const getProjectTasks = useCallback(
    (projectName: string) => state.tasks.filter((task) => task.project === projectName),
    [state.tasks],
  );

  // -------------------------
  // Derived data
  // -------------------------

  const completedTasks = useMemo(
    () => state.tasks.filter((task) => task.completed).length,
    [state.tasks],
  );

  const remainingTasks = state.tasks.length - completedTasks;

  const completionRate =
    state.tasks.length > 0 ? Math.round((completedTasks / state.tasks.length) * 100) : 0;

  const value = useMemo<AppDataContextValue>(
    () => ({
      tasks: state.tasks,
      projects: state.projects,

      isLoading: !state.isHydrated,

      addTask,
      updateTask,
      deleteTask,
      toggleTask,

      addProject,
      updateProject,
      deleteProject,

      projectsWithProgress,

      getTaskById,
      getProjectById,
      getProjectTasks,

      completedTasks,
      remainingTasks,
      completionRate,
    }),
    [
      state.tasks,
      state.projects,
      state.isHydrated,

      addTask,
      updateTask,
      deleteTask,
      toggleTask,

      addProject,
      updateProject,
      deleteProject,

      projectsWithProgress,

      getTaskById,
      getProjectById,
      getProjectTasks,

      completedTasks,
      remainingTasks,
      completionRate,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
