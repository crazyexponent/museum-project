export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  artifactId?: string;
}

export type PublicQuizQuestion = Omit<QuizQuestion, "correctIndex" | "explanation">;

export interface QuizQuestionResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizScore {
  score: number;
  total: number;
  results: QuizQuestionResult[];
}
