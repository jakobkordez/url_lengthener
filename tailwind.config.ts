import type { Config } from 'tailwindcss';

// The values for light and dark mode are in src/app.css
export default {
	content: ['./src/**/*.{html,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				canvas: 'oklch(var(--canvas) / <alpha-value>)',
				content: 'rgb(var(--content) / <alpha-value>)',
				brand: 'oklch(var(--brand) / <alpha-value>)',
				'brand-content': 'oklch(var(--brand-content) / <alpha-value>)'
			}
		}
	}
} satisfies Config;
