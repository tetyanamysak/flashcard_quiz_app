# Flashcard Quiz App

A flashcard quiz about art and famous places. Pick a set, flip the cards
and track how many you got right.

**Live demo:**
https://github.com/tetyanamysak/flashcard_quiz_app

## Features

- Several card sets (sculpture, paintings, natural and man-made places)
- Card flip with image on the front, answer and description on the back
- Score tracking and restart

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