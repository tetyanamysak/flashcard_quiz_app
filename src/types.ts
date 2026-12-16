export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category?: string;
  isMastered?: boolean;
}

export interface QuizState {
  currentIndex: number;
  score: number;
  isFlipped: boolean;
  cards: Flashcard[];
}