'use strict';
/* Das Spiel ist eine einzige Datei und lädt nichts nach. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('index.html bindet keine weiteren Dateien ein', () => {
  assert.doesNotMatch(html, /<(?:script|img|source|audio|video|iframe)\b[^>]*\bsrc\s*=/i);
  assert.doesNotMatch(html, /<link\b[^>]*\bhref\s*=\s*["']?(?!data:)/i);
  assert.doesNotMatch(html, /@import/i);
  for (const m of html.matchAll(/url\(\s*["']?([^"')]{0,40})/g)) assert.match(m[1], /^(data:|#)/, m[0]);
});

test('Der Code ruft keine fremden Server auf', () => {
  assert.doesNotMatch(html, /(\.src\s*=|\b(?:fetch|import|importScripts|WebSocket|EventSource|sendBeacon)\s*\()\s*["'`](?:(?:https?|wss?):)?\/\//);
});
