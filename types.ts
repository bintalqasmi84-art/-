
export enum TabType {
  HOME = 'HOME',
  TEACHERS = 'TEACHERS',
  TASKS = 'TASKS',
  FEATURED = 'FEATURED',
  PROFILE = 'PROFILE'
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  image: string;
  lastMessage?: string;
  time?: string;
  rating: number;
}

export interface FeaturedPost {
  id: string;
  studentName: string;
  title: string;
  description: string;
  image: string;
  teacherRating: number;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'pending' | 'completed';
}
