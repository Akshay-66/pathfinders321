export interface UserContext {
  id: string;
  name: string;
  email?: string;
  isGuest: boolean;
  age: number;
  goals: string[];
  learning_style: 'visual' | 'auditory' | 'text' | 'kinesthetic';
  available_time_minutes: number;
  learning_history: string[];
  pain_points: string[];
  current_focus?: string;
  streak: number;
  total_hours_learned: number;
  last_login_date: string;
  theme: 'light' | 'dark';
}

export interface DailyLesson {
  topic: string;
  principle: string;
  narrative: string;
  first_principles: string[];
  real_world_application: string;
  reflection_question: string;
  go_deeper: string[];
  estimated_read_time: number;
  domain: string;
}