export type TaskPriority = 'high' | 'medium' | 'low';
export type TaskCategory = 'today' | 'upcoming';

export interface Task {
  id: string;
  title: string;
  description?: string;
  project: string;
  dueTime: string;
  dueDate: string;
  priority: TaskPriority;
  category: TaskCategory;
  completed: boolean;
  completedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Review project requirements',
    project: 'Website Redesign',
    dueTime: '09:30 AM',
    dueDate: '2026-12-03',
    priority: 'high',
    category: 'today',
    completed: true,
  },
  {
    id: '2',
    title: 'Design dashboard layout',
    project: 'FocusFlow',
    dueTime: '11:00 AM',
    dueDate: '2026-12-03',
    priority: 'high',
    category: 'today',
    completed: false,
  },
  {
    id: '3',
    title: 'Prepare weekly presentation',
    project: 'Marketing',
    dueTime: '02:00 PM',
    dueDate: '2026-12-03',
    priority: 'medium',
    category: 'today',
    completed: false,
  },
  {
    id: '4',
    title: 'Read design documentation',
    project: 'FocusFlow',
    dueTime: '04:30 PM',
    dueDate: '2026-12-03',
    priority: 'low',
    category: 'today',
    completed: false,
  },
  {
    id: '5',
    title: 'Finalize landing page',
    project: 'Website Redesign',
    dueTime: '10:00 AM',
    dueDate: '2026-12-04',
    priority: 'high',
    category: 'upcoming',
    completed: false,
  },
  {
    id: '6',
    title: 'Review marketing strategy',
    project: 'Marketing',
    dueTime: '01:30 PM',
    dueDate: '2026-12-05',
    priority: 'medium',
    category: 'upcoming',
    completed: false,
  },
  {
    id: '7',
    title: 'Update project documentation',
    project: 'FocusFlow',
    dueTime: '03:00 PM',
    dueDate: '2026-12-06',
    priority: 'low',
    category: 'upcoming',
    completed: true,
  },
];

export const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getTaskCategory = (dueDate: string): 'today' | 'upcoming' => {
  return dueDate <= toDateKey(new Date()) ? 'today' : 'upcoming';
};
