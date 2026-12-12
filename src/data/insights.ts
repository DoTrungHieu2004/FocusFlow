import { Project } from './projects';
import { Task, TaskPriority } from './tasks';

export interface WeeklyProductivityItem {
  date: string;
  label: string;
  completed: number;
}

export interface PriorityDistributionItem {
  priority: TaskPriority;
  label: string;
  count: number;
  color: string;
}

export interface ProductivitySummary {
  totalTasks: number;
  completedTasks: number;
  remainingTasks: number;
  completionRate: number;
}

export const getStartOfWeek = (date: Date = new Date()) => {
  const result = new Date(date);
  const day = result.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  result.setDate(result.getDate() + difference);
  result.setHours(0, 0, 0, 0);

  return result;
};

export const getWeeklyProductivity = (
  tasks: Task[],
  date: Date = new Date(),
): WeeklyProductivityItem[] => {
  const startOfWeek = getStartOfWeek(date);

  return Array.from({ length: 7 }, (_, index) => {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + index);

    const dateKey = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, '0'),
      String(currentDate.getDate()).padStart(2, '0'),
    ].join('-');

    const completed = tasks.filter((task) => {
      if (!task.completed || !task.completedAt) return false;

      const completedDate = new Date(task.completedAt);

      if (Number.isNaN(completedDate.getTime())) return false;

      const completedKey = [
        completedDate.getFullYear(),
        String(completedDate.getMonth() + 1).padStart(2, '0'),
        String(completedDate.getDate()).padStart(2, '0'),
      ].join('-');

      return completedKey === dateKey;
    }).length;

    return {
      date: dateKey,
      label: currentDate.toLocaleDateString('en-US', {
        weekday: 'short',
      }),
      completed,
    };
  });
};

export const getProductivitySummary = (tasks: Task[]): ProductivitySummary => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return {
    totalTasks,
    completedTasks,
    remainingTasks,
    completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
  };
};

export const getPriorityDistribution = (tasks: Task[]): PriorityDistributionItem[] => {
  const priorities: {
    priority: TaskPriority;
    label: string;
    color: string;
  }[] = [
    { priority: 'high', label: 'High', color: '#EF4444' },
    { priority: 'medium', label: 'Medium', color: '#F59E0B' },
    { priority: 'low', label: 'Low', color: '#22C55E' },
  ];

  return priorities.map((item) => ({
    ...item,
    count: tasks.filter((task) => task.priority === item.priority).length,
  }));
};

export const getProjectProgress = (projects: Project[], tasks: Task[]) => {
  return projects.map((project) => {
    const projectTasks = tasks.filter((task) => task.project === project.name);

    // Ưu tiên số liệu từ task thực tế nếu dự án đã có task.
    const totalTasks = projectTasks.length > 0 ? projectTasks.length : project.totalTasks;

    const completedTasks =
      projectTasks.length > 0
        ? projectTasks.filter((task) => task.completed).length
        : project.completedTasks;

    return {
      ...project,
      totalTasks,
      completedTasks,
      progress: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
    };
  });
};

export const getRecentActivity = (tasks: Task[]) => {
  return tasks
    .filter((task) => task.completed && task.completedAt)
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
    .slice(0, 5);
};
