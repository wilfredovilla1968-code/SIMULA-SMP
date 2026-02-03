
import { Subject } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'BIOLOGIA', name: 'Biología', icon: '🧬', color: 'bg-emerald-500', description: 'Célula, genética, anatomía y ecología.' },
  { id: 'QUIMICA', name: 'Química', icon: '🧪', color: 'bg-blue-500', description: 'Materia, enlaces, orgánica e inorgánica.' },
  { id: 'FISICA', name: 'Física', icon: '⚡', color: 'bg-amber-500', description: 'Cinemática, dinámica y electromagnetismo.' },
  { id: 'MATEMATICA', name: 'Matemática', icon: '📐', color: 'bg-indigo-500', description: 'Álgebra, aritmética y geometría.' },
  { id: 'RM', name: 'Raz. Matemático', icon: '🧠', color: 'bg-purple-500', description: 'Lógica, series y problemas matemáticos.' },
  { id: 'RV', name: 'Raz. Verbal', icon: '📖', color: 'bg-rose-500', description: 'Comprensión lectora y analogías.' },
  { id: 'LENGUAJE', name: 'Lenguaje', icon: '✍️', color: 'bg-cyan-500', description: 'Gramática, ortografía y literatura.' },
  { id: 'SIMULACRO_FULL', name: 'Simulacro Total', icon: '🎯', color: 'bg-slate-800', description: 'Examen completo de todas las áreas.' },
];

export const PERFORMANCE_THRESHOLDS = {
  EXCELENTE: 90,
  BUENO: 70,
  REGULAR: 50,
};
