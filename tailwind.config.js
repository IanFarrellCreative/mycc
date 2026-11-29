import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/*.twig",
    "./views/**/*.twig",
    "../ifc-lucario/views/**/*.twig"
  ],
  theme: {
    extend: {
      fontSize: {
        '28' : '28px',
        '40' : '40px',
      },
      borderRadius: {
        '40' : '40px',
      },
      borderColor: {
        'light' : '#F8F8F6',
      },
      colors: {
        'blue' : '#374DF3',
        'green' : '#92FCDD',
        'coral' : '#F1A185',
        'navy' : '#0F172A',
        'light' : '#F8F8F6',
      }
    },
  },
  plugins: [
    forms,
    typography
  ],
}