# Flashcard Quiz App

A flashcard quiz about art and famous places. Pick a set, flip the cards
and track how many you got right.

**Live demo:**
https://tetyanamysak.github.io/flashcard_quiz_app/

## Features

- Several card sets (sculpture, paintings, natural and man-made places)
- Card flip with image on the front, answer and description on the back
- Score tracking and restart
- Review only the cards you marked "Need Practice"
- Create your own named card sets, saved in your browser
- Add, edit and delete your own cards, or delete a whole set
- Cards are shuffled on every attempt
- Keyboard controls:
    * Space – Flip card
    * → – Mark as "Got It!"
    * ↓ – Mark as "Need Practice"
    * ← – Go to previous card
    * R – Restart quiz (results screen)
    * P – Practice tricky cards (results screen)
    * B – Back to sets (results screen)

## Adding cards

In the app, click the ** + ** tile to create your own cards.

Built-in cards live in `src/data.ts`. Put images in `public/images/<set>/`
and reference them as `images/<set>/file.webp`.

## Tests

Quiz logic is covered with Vitest:

`npm test`

## Tech stack

TypeScript, Vite, Tailwind CSS v4, GitHub Actions + GitHub Pages

## Run locally

​```bash
npm install
npm run dev
​```

## Adding cards

Cards live in `src/data.ts`. Put images in `public/images/<set>/`
and reference them as `images/<set>/file.webp`.