export interface Flashcard {
  id: number;
  question: string;
  image?: string;
  answer: string;
  details?: string;
  category?: string;
  description?: string;
}

export interface Deck {
  id: string;
  title: string;
  cards: Flashcard[];
}
