export type ProjectStatus = 'active' | 'completed' | 'on-hold';

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  status: ProjectStatus;
  completedTasks: number;
  totalTasks: number;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export const initialProjects: Project[] = [
  {
    id: 'project-1',
    name: 'FocusFlow',
    description: 'Design and develop a productivity mobile application.',
    color: '#6366F1',
    status: 'active',
    completedTasks: 18,
    totalTasks: 25,
    dueDate: '2026-12-20',
    createdAt: '2026-11-01T08:00:00.000Z',
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  {
    id: 'project-2',
    name: 'Website Redesign',
    description: 'Refresh the company website experience and interface.',
    color: '#0EA5E9',
    status: 'active',
    completedTasks: 9,
    totalTasks: 20,
    dueDate: '2026-12-15',
    createdAt: '2026-10-20T08:00:00.000Z',
    updatedAt: '2026-12-04T08:00:00.000Z',
  },
  {
    id: 'project-3',
    name: 'Marketing Campaign',
    description: 'Prepare content and launch the upcoming campaign.',
    color: '#F59E0B',
    status: 'on-hold',
    completedTasks: 5,
    totalTasks: 12,
    dueDate: '2027-01-10',
    createdAt: '2026-11-10T08:00:00.000Z',
    updatedAt: '2026-12-02T08:00:00.000Z',
  },
  {
    id: 'project-4',
    name: 'Personal Goals',
    description: 'Track personal learning and development goals.',
    color: '#22C55E',
    status: 'completed',
    completedTasks: 8,
    totalTasks: 8,
    dueDate: '2026-12-01',
    createdAt: '2026-10-01T08:00:00.000Z',
    updatedAt: '2026-12-01T08:00:00.000Z',
  },
];
