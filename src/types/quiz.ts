export type Difficulty = 'Débutant' | 'Intermédiaire' | 'Avancé';

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Question {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  question: string;
  codeSnippet?: string; // Optionnel : permet d'afficher un bloc de code dans la question
  options: string[];
  correctIndex: number; // Index de la bonne réponse (0, 1, 2 ou 3)
  explanation: string;  // Affiché après la réponse pour apprendre
}