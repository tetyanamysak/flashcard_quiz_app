import './style.css';
import { decks } from './data';
import type { Deck } from './types';

type Card = Deck['cards'][number];

function loadMySets(): Deck[] {
  try {
    const saved = localStorage.getItem('my-sets');
    if (saved) return JSON.parse(saved);

    const oldCards: Card[] = JSON.parse(localStorage.getItem('my-cards') ?? '[]');
    return oldCards.length ? [{ id: 'mine', title: 'My Cards', cards: oldCards }] : [];
  } catch {
    return [];
  }
}

let mySets: Deck[] = loadMySets();

function saveMySets() {
  localStorage.setItem('my-sets', JSON.stringify(mySets));
}

function isMySet(deck: Deck | null): deck is Deck {
  return deck !== null && mySets.includes(deck);
}

function allDecks(): Deck[] {
  return [...decks, ...mySets];
}

function imageSrc(image: string) {
  return image.startsWith('http') ? image : `${import.meta.env.BASE_URL}${image}`;
}

let currentDeck: Deck | null = null;
let currentIndex = 0;
let isFlipped = false;
let answers: boolean[] = [];
let order: Card[] = [];

function shuffle(cards: Card[]): Card[] {
  const result = [...cards];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getScore(): number {
  return answers.filter(Boolean).length;
}

const app = document.querySelector<HTMLElement>('#app')!;
const modal = document.querySelector<HTMLElement>('#modal')!;
const BACKDROP = 'bg-amber-900/[0.03] backdrop-blur-sm';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resetQuiz() {
  order = shuffle(currentDeck?.cards ?? []);
  currentIndex = 0;
  answers = [];
  isFlipped = false;
}

function openDeck(deck: Deck) {
  (document.activeElement as HTMLElement | null)?.blur();
  currentDeck = deck;
  resetQuiz();
  document.body.classList.add('overflow-hidden');

  modal.innerHTML = `
    <div id="overlay" class="fixed inset-0 z-50 flex items-center justify-center p-4 ${BACKDROP}">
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
    <div class="mx-auto grid w-80 max-w-full md:w-full grid-cols-1 gap-6 md:max-w-2xl md:grid-cols-2 lg:max-w-5xl lg:grid-cols-3">
      ${allDecks()
      .map((deck) => {
        const cover = deck.cards[0]?.image;
        const trash = isMySet(deck)
          ? `<button data-delete-set="${deck.id}" aria-label="Delete set ${escapeHtml(deck.title)}" title="Delete set"
              class="absolute right-2 top-2 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/50 text-amber-900/60 shadow hover:bg-rose-100 hover:text-rose-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
              </svg>
            </button>`
          : '';
        return `
        <div class="relative grid transition hover:-translate-y-1">
        ${trash}
        <button data-deck-id="${deck.id}" ${deck.cards.length === 0 ? 'disabled' : ''}
            class="flex flex-col overflow-hidden rounded-xl bg-white/80 shadow-lg text-left transition cursor-pointer hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg">
          <div class="h-40 w-full bg-orange-100">
            ${cover
            ? `<img src="${escapeHtml(imageSrc(cover))}" alt="" loading="lazy" class="h-full w-full object-cover" />`
            : ''
          }
          </div>
          <div class="flex items-center justify-between p-4">
            <span class="font-medium text-amber-950">${escapeHtml(deck.title)}</span>
            <span class="text-sm text-amber-900/60">${deck.cards.length} ${deck.cards.length === 1 ? 'card' : 'cards'}</span>
          </div>
        </button>
        </div>`;
      })
      .join('')}
      <button id="add-card-btn" aria-label="Add card"
        class="flex min-h-54 items-center justify-center rounded-xl border border-amber-900/15 text-6xl font-thin text-amber-900/20 transition cursor-pointer hover:-translate-y-1 hover:border-amber-900/30 hover:text-amber-900/40">
        +
      </button>
    </div>
  `;

  document.querySelectorAll<HTMLButtonElement>('[data-deck-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const deck = allDecks().find((d) => d.id === btn.dataset.deckId);
      if (deck) openDeck(deck);
    });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-delete-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const set = mySets.find((s) => s.id === btn.dataset.deleteSet);
      if (!set) return;

      askToDelete(`Delete "${set.title}"?`, 'All cards in this set will be deleted.', () => {
        mySets = mySets.filter((s) => s !== set);
        saveMySets();
        renderDeckList();
      });
    });
  });
  document.querySelector('#add-card-btn')?.addEventListener('click', () => openCardForm());
}

function renderModal() {
  if (!currentDeck) return;

  const cards = order;
  let content: string;

  if (currentIndex >= cards.length) {
    content = `
      <div class="text-center py-4">
        <h2 class="text-2xl font-bold text-amber-950 mb-2">Quiz Complete!</h2>
        <p class="text-amber-900/80 mb-6">You got <span class="font-bold text-orange-700">${getScore()}</span> out of ${cards.length} right.</p>
        <div class="grid gap-3">
          ${answers.includes(false)
        ? `<button id="practice-btn" class="w-full bg-orange-200 hover:bg-orange-300 text-orange-900 font-medium py-3 px-4 rounded-xl transition cursor-pointer">
                Practice tricky cards · P (${answers.filter((a) => a === false).length})
                <span class="hidden sm:inline"> · P</span>
              </button>`
        : ''}
          <button id="restart-btn" class="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Restart Quiz · R
            <span class="hidden sm:inline">· R</span>
          </button>
          <button id="done-btn" class="w-full bg-orange-100 hover:bg-orange-200 text-amber-900 font-medium py-3 px-4 rounded-xl transition cursor-pointer">
            Back to sets · B
            <span class="hidden sm:inline">· B</span>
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
        ? `<img src="${escapeHtml(imageSrc(card.image))}" alt="" class="min-h-0 w-full flex-1 rounded-lg object-contain" />`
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

        <p class="text-xs text-center text-slate-400 mb-4">
         <span class="[@media(pointer:fine)]:hidden">Tap the card to flip</span>
         <span class="hidden [@media(pointer:fine)]:inline">Click or press Space to flip · → got it · ↓ practice · ← back</span>
        </p>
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
        ${isMySet(currentDeck)
        ? `<div class="flex items-center justify-center gap-3">
            <button id="add-more-btn" aria-label="Add card" title="Add card" class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-orange-100 hover:text-amber-950">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button id="edit-btn" aria-label="Edit card" title="Edit card" class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-orange-100 hover:text-amber-950">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
            <button id="delete-btn" aria-label="Delete card" title="Delete card" class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-rose-100 hover:text-rose-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
              </svg>
            </button>
          </div>`
        : ''
      }
      </div>
    `;

    const upcoming = cards[currentIndex + 1];
    if (upcoming?.image) {
      new Image().src = imageSrc(upcoming.image);
    }
  }

  document.querySelector('#dialog-content')!.innerHTML = content;

  document.querySelector('#practice-btn')?.addEventListener('click', () => {
    if (!currentDeck) return;
    openDeck({
      id: `${currentDeck.id}-practice`,
      title: `${currentDeck.title.replace(' · Practice', '')} · Practice`,
      cards: order.filter((_, i) => answers[i] === false),
    });
  });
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
  document.querySelector('#edit-btn')?.addEventListener('click', () => openCardForm(cards[currentIndex]));
  document.querySelector('#delete-btn')?.addEventListener('click', () =>
    askToDelete('Delete this card?', "This can't be undone.", deleteCard),
  );
  document.querySelector('#add-more-btn')?.addEventListener('click', () => openCardForm());
}

function askToDelete(title: string, message: string, onDelete: () => void) {
  modal.insertAdjacentHTML('beforeend', `
    <div id="confirm" class="fixed inset-0 z-60 flex items-center justify-center p-4 ${BACKDROP}">
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"
        class="w-full max-w-xs rounded-2xl bg-orange-50 p-6 text-center shadow-2xl">
        <h2 id="confirm-title" class="text-lg font-bold text-amber-950">${escapeHtml(title)}</h2>
        <p class="mt-1 mb-5 text-sm text-amber-900/70">${escapeHtml(message)}</p>
        <div class="grid grid-cols-2 gap-3">
          <button id="confirm-no" class="cursor-pointer rounded-xl bg-orange-100 py-2.5 text-amber-900 hover:bg-orange-200">Cancel</button>
          <button id="confirm-yes" class="cursor-pointer rounded-xl bg-rose-600 py-2.5 font-medium text-white hover:bg-rose-700">Delete</button>
        </div>
      </div>
    </div>
  `);

  document.querySelector('#confirm-no')?.addEventListener('click', closeConfirm);
  document.querySelector('#confirm-yes')?.addEventListener('click', () => {
    closeConfirm();
    onDelete();
  });
  document.querySelector<HTMLButtonElement>('#confirm-no')?.focus();
}

function closeConfirm() {
  document.querySelector('#confirm')?.remove();
}

function deleteCard() {
  if (!isMySet(currentDeck)) return;

  const [removed] = order.splice(currentIndex, 1);
  currentDeck.cards.splice(currentDeck.cards.indexOf(removed), 1);
  answers.splice(currentIndex, 1);
  isFlipped = false;

  const isEmpty = currentDeck.cards.length === 0;
  if (isEmpty) mySets = mySets.filter((set) => set !== currentDeck);
  saveMySets();
  renderDeckList();

  if (isEmpty) closeDeck();
  else renderModal();
}

function openCardForm(card?: Card) {
  const openSet = isMySet(currentDeck) ? currentDeck : null;
  let returnSet = openSet;
  let returnCard: Card | undefined = card ?? order[currentIndex];
  const value = (text?: string) => escapeHtml(text ?? '');

  function leaveForm() {
    closeDeck();
    if (returnSet) {
      openDeck(returnSet);
      if (returnCard) {
        order = [returnCard, ...order.filter((c) => c !== returnCard)];
      }
      renderModal();
    }
  }

  const field = 'w-full rounded-lg border border-orange-200 bg-white p-3';
  document.body.classList.add('overflow-hidden');

  const setPicker = `
    <label class="grid gap-1 text-sm text-amber-900/70">Add to set
      <select name="set" class="${field}">
        ${mySets
      .map((set) => `<option value="${set.id}" ${set === openSet ? 'selected' : ''}>${escapeHtml(set.title)}</option>`)
      .join('')}
        <option value="new">+ New set</option>
      </select>
    </label>
    <input name="setName" maxlength="40" placeholder="Name of the new set" class="${field}" />
  `;

  modal.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 ${BACKDROP}">
      <form id="add-form" class="w-full max-w-md max-h-full overflow-y-auto grid gap-3 rounded-2xl bg-orange-50 p-6 shadow-2xl">
        <h2 class="text-xl font-bold text-amber-950">${card ? 'Edit card' : 'Add a card'}</h2>
        ${card ? '' : setPicker}
        <input name="question" value="${value(card?.question)}" required placeholder="Question" class="${field}" />
        <input name="answer" value="${value(card?.answer)}" required placeholder="Answer" class="${field}" />
        <input name="details" value="${value(card?.details)}" placeholder="Details (optional)" class="${field}" />
        <input name="image" value="${value(card?.image)}" type="url" placeholder="Image URL (optional)" class="${field}" />
        <button class="rounded-xl bg-orange-600 py-3 font-medium text-white cursor-pointer hover:bg-orange-700">Save</button>
        <button type="button" id="cancel-add" class="rounded-xl bg-orange-100 py-3 text-amber-900 cursor-pointer">Cancel</button>
      </form>
    </div>
  `;

  const select = document.querySelector<HTMLSelectElement>('select[name="set"]');
  const nameInput = document.querySelector<HTMLInputElement>('input[name="setName"]');
  function toggleName() {
    if (!select || !nameInput) return;
    const isNew = select.value === 'new';
    nameInput.hidden = !isNew;
    nameInput.required = isNew;
  }
  select?.addEventListener('change', toggleName);
  toggleName();

  document.querySelector('#cancel-add')?.addEventListener('click', leaveForm);
  document.querySelector<HTMLFormElement>('#add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    const text = (name: string) => String(data.get(name)).trim();

    const fields = {
      question: text('question'),
      answer: text('answer'),
      details: text('details'),
      image: text('image'),
    };

    if (card) {
      Object.assign(card, fields);
    } else {
      let target = mySets.find((set) => set.id === text('set'));
      if (!target) {
        target = { id: `mine-${Date.now()}`, title: text('setName') || 'My Cards', cards: [] };
        mySets.push(target);
      }
      const newCard = { id: Date.now(), description: '', ...fields };
      target.cards.push(newCard);

      if (openSet) {
        returnSet = target;
        returnCard = newCard;
      }
    }

    saveMySets();
    leaveForm();
    renderDeckList();
  });
}

document.addEventListener('keydown', (e) => {
  if (!modal.innerHTML) return;

  if (e.key === 'Escape') {
    if (document.querySelector('#confirm')) closeConfirm();
    else closeDeck();
    return;
  }
  if (
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(
      (document.activeElement as HTMLElement)?.tagName
    ) ||
    (document.activeElement as HTMLElement)?.isContentEditable
  ) return;
  if (document.querySelector('#restart-btn')) {
    const completionTargets: Record<string, string> = {
      r: '#restart-btn',
      b: '#done-btn',
      p: '#practice-btn',
    };
    const selector = completionTargets[e.key.toLowerCase()];
    if (selector) {
      const button = document.querySelector<HTMLButtonElement>(selector);

      if (button && !button.disabled) {
        e.preventDefault();
        button.click();
      }
    }
    return;
  }
  if (!document.querySelector('#card-box') || document.querySelector('#confirm')) return;
  const onButton =
    modal.contains(document.activeElement) &&
    document.activeElement?.tagName === 'BUTTON';
  if (e.key === ' ' && onButton) return;
  const targets: Record<string, string> = {
    ' ': '#card-box',
    ArrowRight: '#got-it-btn',
    ArrowDown: '#missed-btn',
    ArrowLeft: '#prev-btn',
  };
  const selector = targets[e.key];
  if (!selector) return;
  e.preventDefault();
  document.querySelector<HTMLElement>(selector)?.click();
});

renderDeckList();
