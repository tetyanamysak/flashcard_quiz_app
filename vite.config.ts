import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    base: '/flashcard_quiz_app/',
    plugins: [tailwindcss()],
});