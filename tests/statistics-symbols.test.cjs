'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const exportsObject = { exports: {} };
class Stub {}
class EditorSuggest { close() {} }
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8'), {
  module: exportsObject,
  require(id) {
    if (id === 'obsidian') return { Plugin: Stub, EditorSuggest, Modal: Stub, PluginSettingTab: Stub };
    if (id === '@codemirror/state' || id === '@codemirror/view') return {};
    throw Error(id);
  },
});
const Plugin = exportsObject.exports;
const { BUILTINS, SymbolSuggest, toLatex } = Plugin._test;

test('compact, spaced, and hyphenated statistics slash aliases insert the right text or LaTeX', async () => {
  const plugin = new Plugin();
  plugin.settings = { trigger: '/', slashEnabled: true, mergeEnabled: false, maxResults: 8, latexInMath: true, recent: [], custom: [] };
  plugin.otherSuggests = () => [];
  plugin.remember = () => {};
  const suggester = new SymbolSuggest(plugin);
  for (const [variable, glyph] of [['x', 'x̄'], ['y', 'ȳ']]) {
    for (const alias of ['bar', ' bar', '-bar']) {
      for (const prefix of ['', 'The mean is ', '$a + ']) {
        let text = prefix + '/' + variable + alias;
        let ending;
        const editor = {
          getLine: () => text,
          getRange: (a, b) => text.slice(a.ch, b.ch),
          replaceRange: (value, a, b) => { text = text.slice(0, a.ch) + value + text.slice(b.ch); },
          posToOffset: p => p.ch, offsetToPos: ch => ({ line: 0, ch }),
          setCursor: p => { ending = p.ch; },
        };
        const ctx = suggester.onTrigger({ line: 0, ch: text.length }, editor, null);
        assert.ok(ctx);
        suggester.context = { ...ctx, editor };
        const [suggestion] = await suggester.getSuggestions(suggester.context);
        assert.equal(suggestion.item.symbol, glyph);
        assert.equal(suggestion.item.category, 'Statistics');
        suggester.selectSuggestion(suggestion, {});
        assert.equal(text, prefix + (prefix.startsWith('$') ? '\\bar{' + variable + '}' : glyph));
        assert.equal(ending, text.length);
      }
    }
  }
});

test('existing marked letters convert correctly when turning notes into equations', () => {
  assert.equal(toLatex('x̄+ȳ+ȳ+α', BUILTINS), '\\bar{x}+\\bar{y}+\\bar{y}+\\alpha');
});
