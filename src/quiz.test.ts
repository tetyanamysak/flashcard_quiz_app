import { describe, expect, it } from 'vitest';
import { countCorrect, getMissed, shuffle } from './quiz';

describe('countCorrect', () => {
    it('counts only correct answers', () => {
        expect(countCorrect([true, false, true])).toBe(2);
    });

    it('returns 0 before any answer', () => {
        expect(countCorrect([])).toBe(0);
    });
});

describe('getMissed', () => {
    it('returns only the cards marked as missed', () => {
        expect(getMissed(['a', 'b', 'c'], [false, true, false])).toEqual(['a', 'c']);
    });

    it('ignores cards without an answer', () => {
        expect(getMissed(['a', 'b'], [true])).toEqual([]);
    });
});

describe('shuffle', () => {
    it('keeps the same cards and does not change the original', () => {
        const cards = [1, 2, 3, 4, 5];
        const result = shuffle(cards);

        expect([...result].sort()).toEqual([1, 2, 3, 4, 5]);
        expect(cards).toEqual([1, 2, 3, 4, 5]);
    });
});