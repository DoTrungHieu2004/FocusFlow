import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Project } from '@/data/projects';
import type { Task } from '@/data/tasks';

import { AppDataSnapshot } from '@/contexts/AppDataContext/appDataTypes';

import { StoredAppData } from './storage.types';

const STORAGE_KEY = '@focusflow/app-data';
const STORAGE_VERSION = 1;

let writeQueue: Promise<void> = Promise.resolve();

const isValidTask = (value: unknown): value is Task => {
  if (!value || typeof value !== 'object') return false;

  const task = value as Record<string, unknown>;

  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.project === 'string' &&
    typeof task.dueDate === 'string' &&
    typeof task.dueTime === 'string' &&
    typeof task.completed === 'boolean' &&
    typeof task.priority === 'string' &&
    typeof task.category === 'string'
  );
};

const isVvalidProject = (value: unknown): value is Project => {
  if (!value || typeof value !== 'object') return false;

  const project = value as Record<string, unknown>;

  return (
    typeof project.id === 'string' &&
    typeof project.name === 'string' &&
    typeof project.description === 'string' &&
    typeof project.color === 'string' &&
    typeof project.status === 'string' &&
    typeof project.dueDate === 'string' &&
    typeof project.createdAt === 'string' &&
    typeof project.updatedAt === 'string' &&
    typeof project.completedTasks === 'number' &&
    typeof project.totalTasks === 'number'
  );
};

const isValidSnapshot = (value: unknown): value is AppDataSnapshot => {
  if (!value || typeof value !== 'object') return false;

  const snapshot = value as Record<string, unknown>;

  return (
    Array.isArray(snapshot.tasks) &&
    Array.isArray(snapshot.projects) &&
    snapshot.tasks.every(isValidTask) &&
    snapshot.projects.every(isVvalidProject)
  );
};

// -------------------------
// Load
// -------------------------

export const loadAppData = async (): Promise<AppDataSnapshot | null> => {
  const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

  if (!storedValue) return null;

  const parsed: unknown = JSON.parse(storedValue);

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid stored app data.');
  }

  const stored = parsed as Partial<StoredAppData>;

  if (stored.version !== STORAGE_VERSION) {
    throw new Error('Unsupported app data version.');
  }

  if (!isValidSnapshot(stored.data)) {
    throw new Error('Stored app data has an invalid structure.');
  }

  return stored.data;
};

// -------------------------
// Save
// -------------------------

export const saveAppData = (data: AppDataSnapshot): Promise<void> => {
  const storedData: StoredAppData = { version: STORAGE_VERSION, data };

  const serialized = JSON.stringify(storedData);

  // Serialize writes to prevent older writes from overwriting newer data
  writeQueue = writeQueue
    .catch(() => undefined)
    .then(() => AsyncStorage.setItem(STORAGE_KEY, serialized));

  return writeQueue;
};

// -------------------------
// Clear
// -------------------------

export const clearAppData = async (): Promise<void> => {
  await writeQueue.catch(() => undefined);
  await AsyncStorage.removeItem(STORAGE_KEY);
};
