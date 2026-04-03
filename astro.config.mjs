// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            title: 'Aero3',
            logo: {
                src: './src/assets/Aero3_Logo.svg'
            },
            customCss: [
                // Path to your Tailwind base styles:
                './src/styles/global.css',
            ],
            sidebar: [
                {
                    label: 'Getting Started',
                    autogenerate: { directory: 'getting_started' },
                },
                {
                    label: 'Windowing',
                    autogenerate: { directory: 'windowing' },
                },
                {
                    label: 'Keyboard Events',
                    autogenerate: { directory: 'keyboard_events' },
                },
                {
                    label: 'Mouse Events',
                    autogenerate: { directory: 'mouse_events' },
                },
                {
                    label: 'Graphics',
                    autogenerate: { directory: 'graphics' },
                },
            ],
        }),
    ],
    vite: { plugins: [tailwindcss()] },
});