import type { Deck } from './types';

export const decks: Deck[] = [
    {
        id: 'sculpture',
        title: 'Sculpture',
        cards: [
            {
                id: 1,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/thinker.png',
                answer: 'Auguste Rodin',
                details: 'The Thinker, 1904. Bronze.',
            },
        ],
    },
    { id: 'painting', title: 'Paintings', cards: [] },
    { id: 'natural', title: 'Natural Places', cards: [] },
    { id: 'manmade', title: 'Man-made Places', cards: [] },
];
