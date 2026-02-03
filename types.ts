
export type SubjectId = 
  | 'MATEMATICA' 
  | 'FISICA' 
  | 'QUIMICA' 
  | 'BIOLOGIA' 
  | 'LENGUAJE' 
  | 'RV' 
  | 'RM' 
  | 'SIMULACRO_FULL';

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Question {
  id: string;
  text: string;
  topic?: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ExamResult {
  id: string;
  date: string;
  subjectId: SubjectId;
  subjectName: string;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  correctAnswers: number;
  incorrectAnswers: number;
  performanceLevel: 'Excelente' | 'Bueno' | 'Regular' | 'Necesita mejorar';
  answers: Record<string, string>;
  questions: Question[]; // Guardamos las preguntas para referencia del chat
}

export type View = 'HOME' | 'SUBJECT_SELECT' | 'EXAM' | 'RESULTS' | 'HISTORY' | 'SETTINGS';

export interface UserSettings {
  darkMode: boolean;
  timerEnabled: boolean;
  examDurationMinutes: number;
}
