import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink: '#18212f', navy: '#17243a', brand: '#4e6cf5', mist: '#f5f7fb' }, boxShadow: { card: '0 2px 9px rgba(22,34,51,.055)' } } }, plugins: [] };
export default config;
