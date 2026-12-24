import './style.css';
import { decks } from './data';
import type { Deck } from './types';

let currentDeck: Deck | null = null;
let currentIndex = 0;
let isFlipped = false;
let answers: boolean[] = [];

function getScore(): number {
  return answers.filter(Boolean).length;
}

const app = document.querySelector<HTMLElement>('#app')!;
const modal = document.querySelector<HTMLElement>('#modal')!;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resetQuiz() {
  currentIndex = 0;
  answers = [];
  isFlipped = false;
}

function openDeck(deck: Deck) {
  currentDeck = deck;
  resetQuiz();
  document.body.classList.add('overflow-hidden');

  modal.innerHTML = `
    <div id="overlay" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-900/[0.03] backdrop-blur-sm">
      <div role="dialog" aria-modal="true"
        class="relative w-full max-w-md max-h-full overflow-y-auto rounded-2xl bg-orange-50 p-6 shadow-2xl">
        <button id="close-btn" aria-label="Close"
          class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-amber-900/60 transition cursor-pointer hover:bg-orange-100 hover:text-amber-950">
          ✕
        </button>
        <div id="dialog-content"></div>
      </div>
    </div>
  `;

  document.querySelector('#close-btn')?.addEventListener('click', closeDeck);
  document.querySelector('#overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDeck();
  });

  renderModal();
}

function closeDeck() {
  currentDeck = null;
  resetQuiz();
  document.body.classList.remove('overflow-hidden');
  modal.innerHTML = '';
}

function next(correct: boolean) {
  answers[currentIndex] = correct;
  currentIndex++;
  isFlipped = false;
  renderModal();
}

function prev() {
  if (currentIndex === 0) return;
  currentIndex--;
  isFlipped = false;
  renderModal();
}

function renderDeckList() {
  app.innerHTML = `
    <h1 class="text-3xl font-bold text-amber-950 mb-6 text-center">Choose a set</h1>
     <div class="mx-auto grid w-80 max-w-full md:w-full  grid-cols-1 gap-6 md:max-w-2xl md:grid-cols-2 lg:max-w-5xl lg:grid-cols-3">
      ${decks
      .map((deck) => {
        const cover = deck.cards[0]?.image;
        return `
        <button data-deck-id="${deck.id}" ${deck.cards.length === 0 ? 'disabled' : ''}
            class="flex flex-col overflow-hidden rounded-xl bg-white/80 shadow-lg text-left transition cursor-pointer hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg">
          <div class="h-40 w-full bg-orange-100">
            ${cover
            ? `<img src="${import.meta.env.BASE_URL}${cover}" alt="" loading="lazy" class="h-full w-full object-cover" />`
            : ''
          }
          </div>
          <div class="flex items-center justify-between p-4">
            <span class="font-medium text-amber-950">${escapeHtml(deck.title)}</span>
            <span class="text-sm text-amber-900/60">${deck.cards.length} cards</span>
          </div>
        </button>`;
      })
      .join('')}
    </div>
  `;

  document.querySelectorAll<HTMLButtonElement>('[data-deck-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const deck = decks.find((d) => d.id === btn.dataset.deckId);
      if (deck) openDeck(deck);
    });
  });
}

function renderModal() {
  if (!currentDeck) return;

  const cards = currentDeck.cards;
  let content: string;

  if (currentIndex >= cards.length) {
    content = `
      <div class="text-center py-4">
        <h2 class="text-2xl font-bold text-amber-950 mb-2">Quiz Complete!</h2>
        <p class="text-amber-900/80 mb-6">You got <span class="font-bold text-orange-700">${getScore()}</span> out of ${cards.length} right.</p>
        <div class="grid gap-3">
          <button id="restart-btn" class="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Restart Quiz
          </button>
          <button id="done-btn" class="w-full bg-orange-100 hover:bg-orange-200 text-amber-900 font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Back to sets
          </button>
        </div>
      </div>
    `;
  } else {
    const card = cards[currentIndex];
    content = `
      <p class="text-xs uppercase tracking-wide text-amber-800/60 mb-1">${escapeHtml(currentDeck.title)}</p>
      <div class="flex justify-between text-sm text-amber-900/70 mb-4 pr-8">
        <span>Card ${currentIndex + 1} of ${cards.length}</span>
        <span>Score: ${getScore()}</span>
      </div>

      <div id="card-box" class="h-96 mb-6 cursor-pointer [perspective:1200px]">
        <div id="card-inner" class="relative size-full transition-transform duration-500 [transform-style:preserve-3d]">
          <div class="absolute shadow-md shadow-orange-900/10 inset-0 flex flex-col items-center gap-3 p-4 rounded-xl border border-orange-200 bg-white/70 text-center [backface-visibility:hidden]">
            ${card.image
        ? `<img src="${import.meta.env.BASE_URL}${card.image}" alt="" class="min-h-0 w-full flex-1 rounded-lg object-contain" />`
        : ''
      }
            <p class="text-lg font-medium text-amber-950">${escapeHtml(card.question)}</p>
          </div>

          <div class="absolute shadow-md shadow-orange-900/10 inset-0 flex flex-col overflow-y-auto p-4 rounded-xl border border-orange-200 bg-white/70 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div class="my-auto text-center">
              <p class="text-lg font-medium text-amber-950">${escapeHtml(card.answer)}</p>
              ${card.details ? `<p class="text-sm text-amber-900/70">${escapeHtml(card.details)}</p>` : ''}
              ${card.description ? `<p class="mt-2 text-left text-sm leading-relaxed text-amber-900/80">${escapeHtml(card.description)}</p>` : ''}
            </div>
          </div>
        </div>
      </div>

      <p class="text-xs text-center text-slate-400 mb-4">Click the card to flip</p>

      <div class="grid grid-cols-2 gap-3">
        <button id="missed-btn" class="bg-rose-100 hover:bg-rose-200 text-rose-700 font-medium py-2.5 px-4 rounded-xl transition cursor-pointer">
          Need Practice
        </button>
        <button id="got-it-btn" class="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-xl transition cursor-pointer">
          Got It!
        </button>
        <button id="prev-btn" ${currentIndex === 0 ? 'disabled' : ''}
          class="rounded-xl py-2 text-sm font-medium text-slate-500 transition cursor-pointer hover:bg-slate-100 hover:text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent">
          ← Previous card
        </button>
      </div>
    `;

    const upcoming = cards[currentIndex + 1];
    if (upcoming?.image) {
      new Image().src = `${import.meta.env.BASE_URL}${upcoming.image}`;
    }
  }

  document.querySelector('#dialog-content')!.innerHTML = content;

  document.querySelector('#done-btn')?.addEventListener('click', closeDeck);
  document.querySelector('#restart-btn')?.addEventListener('click', () => {
    resetQuiz();
    renderModal();
  });
  document.querySelector('#card-box')?.addEventListener('click', () => {
    isFlipped = !isFlipped;
    document
      .querySelector('#card-inner')
      ?.classList.toggle('[transform:rotateY(180deg)]', isFlipped);
  });
  document.querySelector('#missed-btn')?.addEventListener('click', () => next(false));
  document.querySelector('#got-it-btn')?.addEventListener('click', () => next(true));
  document.querySelector('#prev-btn')?.addEventListener('click', prev);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && currentDeck) closeDeck();
});

renderDeckList();