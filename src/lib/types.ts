
export interface Habit {
  id: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  reminder: boolean;
  goal: number; // e.g., target count for the frequency period
  completedCount: number; // how many times completed in current period
  lastCompletedDate?: string; // ISO date string
  createdAt: string; // ISO date string
}

export interface ToDoTask {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  createdAt: string; // ISO date string
}

export interface Homework {
  id: string;
  title: string;
  description?: string;
  courseName: string;
  deadline: string; // ISO date string
  progress: number; // 0-100
  completed: boolean;
  createdAt: string; // ISO date string
}
