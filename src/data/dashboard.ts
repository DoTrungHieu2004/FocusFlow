export interface Task {
  id: string;
  title: string;
  project: string;
  dueTime: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  color: string;
  completedTasks: number;
  totalTasks: number;
}

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Review project requirements',
    project: 'Website Redesign',
    dueTime: '09:30 AM',
    priority: 'high',
    completed: true,
  },
  {
    id: '2',
    title: 'Design dashboard layout',
    project: 'FocusFlow',
    dueTime: '11:00 AM',
    priority: 'high',
    completed: false,
  },
  {
    id: '3',
    title: 'Prepare weekly presentation',
    project: 'Marketing',
    dueTime: '02:00 PM',
    priority: 'medium',
    completed: false,
  },
  {
    id: '4',
    title: 'Read design documentation',
    project: 'FocusFlow',
    dueTime: '04:30 PM',
    priority: 'low',
    completed: true,
  },
];

export const projects: Project[] = [
  {
    id: '1',
    name: 'FocusFlow',
    description: 'Mobile application',
    progress: 72,
    color: '#6366F1',
    completedTasks: 18,
    totalTasks: 25,
  },
  {
    id: '2',
    name: 'Website Redesign',
    description: 'UI/UX Design',
    progress: 45,
    color: '#0EA5E9',
    completedTasks: 9,
    totalTasks: 20,
  },
];
