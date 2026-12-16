import './style.css';
import { flashcards } from './data';

let currentIndex = 0;
let isFlipped = false;
let score = 0;

const app = document.querySelector<HTMLElement>('#app')!;

function render() {
    const card = flashcards[currentIndex];
    const isFinished = currentIndex >= flashcards.length;

    if (isFinished) {
        app.innerHTML = `
      <div class="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 class="text-2xl font-bold text-slate-800 mb-2">Quiz Complete!</h2>
        <p class="text-slate-600 mb-6">You got <span class="font-bold text-indigo-600">${score}</span> out of ${flashcards.length} right.</p>
        <button id="restart-btn" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition cursor-pointer">
          Restart Quiz
        </button>
      </div>
    `;
        document.querySelector('#restart-btn')?.addEventListener('click', () => {
            currentIndex = 0;
            score = 0;
            isFlipped = false;
            render();
        });
        return;
    }

    app.innerHTML = `
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <div class="flex justify-between text-sm text-slate-500 mb-4">
        <span>Card ${currentIndex + 1} of ${flashcards.length}</span>
        <span>Score: ${score}</span>
      </div>

      <div id="card-box" class="min-h-48 flex items-center justify-center p-6 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-center cursor-pointer hover:border-indigo-300 transition mb-6">
        <p class="text-lg font-medium text-slate-800">
          ${isFlipped ? card.answer : card.question}
        </p>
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

    document.querySelector('#card-box')?.addEventListener('click', () => {
        isFlipped = !isFlipped;
        render();
    });

    document.querySelector('#missed-btn')?.addEventListener('click', () => {
        currentIndex++;
        isFlipped = false;
        render();
    });

    document.querySelector('#got-it-btn')?.addEventListener('click', () => {
        score++;
        currentIndex++;
        isFlipped = false;
        render();
    });
}

render();
