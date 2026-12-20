import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://resources.dtribe.cn',
  vite: { plugins: [tailwind()] },
});
