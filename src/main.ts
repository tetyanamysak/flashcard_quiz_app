import './style.css';
import { decks } from './data';
import type { Deck } from './types';

let currentDeck: Deck | null = null;
let currentIndex = 0;
let isFlipped = false;
let score = 0;

const app = document.querySelector<HTMLElement>('#app')!;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  isFlipped = false;
}

function goToDeckList() {
  currentDeck = null;
  resetQuiz();
  render();
}

function next(correct: boolean) {
  if (correct) score++;
  currentIndex++;
  isFlipped = false;
  render();
}

function renderDeckList() {
  app.innerHTML = `
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <h1 class="text-2xl font-bold text-slate-800 mb-4">Choose a set</h1>
      <div class="grid gap-3">
        ${decks
      .map(
        (deck) => `
          <button data-deck-id="${deck.id}" ${deck.cards.length === 0 ? 'disabled' : ''}
            class="flex justify-between items-center p-4 rounded-xl border-2 border-slate-200 bg-slate-50 text-left transition cursor-pointer hover:border-indigo-300 disabled:opacity-50 disabled:cursor-not-allowed">
            <span class="font-medium text-slate-800">${escapeHtml(deck.title)}</span>
            <span class="text-sm text-slate-500">${deck.cards.length} cards</span>
          </button>`
      )
      .join('')}
      </div>
    </div>
  `;

  document.querySelectorAll<HTMLButtonElement>('[data-deck-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const deck = decks.find((d) => d.id === btn.dataset.deckId);
      if (deck) {
        currentDeck = deck;
        resetQuiz();
        render();
      }
    });
  });
}

function render() {
  if (!currentDeck) {
    renderDeckList();
    return;
  }

  const cards = currentDeck.cards;

  if (currentIndex >= cards.length) {
    app.innerHTML = `
      <div class="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 class="text-2xl font-bold text-slate-800 mb-2">Quiz Complete!</h2>
        <p class="text-slate-600 mb-6">You got <span class="font-bold text-indigo-600">${score}</span> out of ${cards.length} right.</p>
        <div class="grid gap-3">
          <button id="restart-btn" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Restart Quiz
          </button>
          <button id="sets-btn" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Back to sets
          </button>
        </div>
      </div>
    `;
    document.querySelector('#restart-btn')?.addEventListener('click', () => {
      resetQuiz();
      render();
    });
    document.querySelector('#sets-btn')?.addEventListener('click', goToDeckList);
    return;
  }

  const card = cards[currentIndex];

  app.innerHTML = `
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <div class="flex justify-between text-sm text-slate-500 mb-4">
        <button id="back-btn" class="cursor-pointer hover:text-indigo-600">← Sets</button>
        <span>Card ${currentIndex + 1} of ${cards.length}</span>
        <span>Score: ${score}</span>
      </div>

      <div id="card-box" class="min-h-48 flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-center cursor-pointer hover:border-indigo-300 transition mb-6">
        ${!isFlipped && card.image
      ? `<img src="${import.meta.env.BASE_URL}${card.image}" alt="" loading="lazy" class="max-h-64 w-full rounded-lg object-contain" />`
      : ''
    }
        <p class="text-lg font-medium text-slate-800">
          ${escapeHtml(isFlipped ? card.answer : card.question)}
        </p>
                ${isFlipped && card.details
      ? `<p class="text-sm text-slate-500">${escapeHtml(card.details)}</p>`
      : ''
    }
        ${isFlipped && card.description
      ? `<p class="text-sm text-slate-600 text-left leading-relaxed mt-2">${escapeHtml(card.description)}</p>`
      : ''
    }
      </div>

      <p class="text-xs text-center text-slate-400 mb-4">Click the card to flip</p>

      <div class="grid grid-cols-2 gap-3">
        <button id="missed-btn" class="bg-rose-100 hover:bg-rose-200 text-rose-700 font-medium py-2.5 px-4 rounded-xl transition cursor-pointer">
          Need Practice
        </button>
        <button id="got-it-btn" class="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-xl transition cursor-pointer">
          Got It!
        </button>
      </div>
    </div>
  `;

  document.querySelector('#back-btn')?.addEventListener('click', goToDeckList);
  document.querySelector('#card-box')?.addEventListener('click', () => {
    isFlipped = !isFlipped;
    render();
  });
  document.querySelector('#missed-btn')?.addEventListener('click', () => next(false));
  document.querySelector('#got-it-btn')?.addEventListener('click', () => next(true));
}

render();