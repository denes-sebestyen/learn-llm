import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'learn-llm',
      description: 'Gyakorlati tananyag nagy nyelvi modellek tudatos használatához.',
      locales: {
        root: { label: 'Magyar', lang: 'hu' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/denes-sebestyen/learn-llm' },
      ],
      sidebar: [
        { label: 'Kezdőlap', link: '/' },
        {
          label: 'I. LLM-műveltség',
          items: [
            { autogenerate: { directory: 'modules' } },
          ],
        },
        { label: 'II. Fejlesztés AI-val (tervezet)', link: '/volumes/ai-assisted-development/' },
        { label: 'III. AI engineering (tervezet)', link: '/volumes/ai-engineering/' },
        { label: 'Konkrét példa: ChatGPT', link: '/chatgpt-peldak/' },
      ],
    }),
  ],
});
