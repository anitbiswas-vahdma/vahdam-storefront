import type { Config } from 'tailwindcss'

const config: Config = {
  prefix: 'vh-',
  content: [
    './assets/*.{liquid,js,mjs}',
    '!./assets/*.min.{js,mjs}',
    './config/*.json',
    './layout/*.liquid',
    './sections/*.liquid',
    './snippets/*.liquid',
    './templates/**/*.{liquid,json}',
    './frontend/entrypoints/*.{js,ts}',
  ],
  theme: {
    fontFamily: {
      primary: ['Roboto'],
      secondary: ['Nunito Sans'],
      heading: ['Nunito Sans'],
    },
    extend: {},
  },
  plugins: [],
}

export default config
