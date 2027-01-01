export function shuffle<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

export function countCorrect(answers: boolean[]): number {
    return answers.filter(Boolean).length;
}

export function getMissed<T>(cards: T[], answers: boolean[]): T[] {
    return cards.filter((_, i) => answers[i] === false);
}