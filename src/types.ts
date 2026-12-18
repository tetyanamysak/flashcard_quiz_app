export interface Flashcard {
  id: number;
  question: string;
  image?: string;
  answer: string;
  details?: string;
  category?: string;
  description?: string;
  // isMastered?: boolean;
}

export interface Deck {
  id: string;
  title: string;
  cards: Flashcard[];
}

// export interface QuizState {
//   currentIndex: number;
//   score: number;
//   isFlipped: boolean;
//   cards: Flashcard[];
// }