'use strict';
const js = require('@eslint/js');
const globals = require('globals');

// Holt den Code aus den <script>-Blöcken; alles andere wird zu Leerzeichen, damit Zeile und Spalte stimmen
const scriptAusHtml = {
  meta: { name: 'script-aus-html' },
  preprocess(text) {
    let code = '', ende = 0;
    for (const m of text.matchAll(/(<script\b[^>]*>)([\s\S]*?)<\/script\b[^>]*>/gi)) {
      const start = m.index + m[1].length;
      code += text.slice(ende, start).replace(/[^\r\n]/g, ' ') + m[2];
      ende = start + m[2].length;
    }
    return [{ text: code, filename: 'spiel.js' }];
  },
  postprocess: (meldungen) => meldungen.flat(),
};

module.exports = [
  js.configs.recommended,
  {
    // Das Spiel: der Code steckt in index.html
    files: ['**/*.html'],
    processor: scriptAusHtml,
  },
  {
    files: ['**/*.html/*.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
    rules: {
      // Leere catch-Blöcke sind Absicht: ohne Speicher, Ton oder Vibration läuft das Spiel weiter
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
  {
    files: ['tests/**/*.js', 'scripts/**/*.js', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
];
