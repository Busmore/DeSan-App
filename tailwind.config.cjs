/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  safelist: [
    { pattern: /(bg|text|border)-(bg|surface|surface2|borderc|textmain|muted|cobalt|crimson|emerald|gold)(\/(5|10|15|20|25|30|40|50|60|70|80|90))?/ },
    { pattern: /(bg|text|border)-(slate|gray|red|green|blue|yellow|emerald|amber|indigo|purple|rose|orange)-(50|100|200|300|400|500|600|700|800|900)(\/(5|10|15|20|25|30|40|50|60|70|80|90))?/ }
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surface2: 'rgb(var(--surface2) / <alpha-value>)',
        borderc: 'rgb(var(--borderc) / <alpha-value>)',
        textmain: 'rgb(var(--textmain) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        cobalt: 'rgb(var(--cobalt) / <alpha-value>)',
        crimson: 'rgb(var(--crimson) / <alpha-value>)',
        emerald: 'rgb(var(--emerald) / <alpha-value>)',
        gold: 'rgb(var(--gold) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        de: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace']
      }
    }
  },
  plugins: []
};
