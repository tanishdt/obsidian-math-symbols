'use strict';
const { Plugin, EditorSuggest, Modal, PluginSettingTab, Setting, Notice, MarkdownView, prepareFuzzySearch } = require('obsidian');

// Format: symbol | name | LaTeX | search keywords
const RAW = {
  'Logic': `
∴|therefore|\\therefore|hence so
∵|because|\\because|since
⇒|implies|\\Rightarrow|then
⇔|if and only if|\\Leftrightarrow|iff equivalent
¬|not|\\neg|negation
∧|and|\\land|conjunction
∨|or|\\lor|disjunction
⊕|xor|\\oplus|exclusive
∀|for all|\\forall|forall every
∃|there exists|\\exists|exist
∄|does not exist|\\nexists|
∎|end of proof|\\blacksquare|qed`,
  'Relations': `
≈|approximately|\\approx|approx almost equal
≠|not equal|\\neq|unequal
≡|identical|\\equiv|congruent equivalent
≅|congruent|\\cong|isomorphic
∼|similar|\\sim|tilde
∝|proportional|\\propto|varies
≤|less than or equal|\\leq|lte
≥|greater than or equal|\\geq|gte
≪|much less than|\\ll|
≫|much greater than|\\gg|
≜|defined as|\\triangleq|definition`,
  'Operators': `
±|plus minus|\\pm|
∓|minus plus|\\mp|
×|times|\\times|multiply cross
÷|divide|\\div|division
·|dot|\\cdot|multiply
√|square root|\\sqrt{}|sqrt
∛|cube root|\\sqrt[3]{}|
∑|summation|\\sum|sum sigma
∏|product|\\prod|
∫|integral|\\int|integration
∬|double integral|\\iint|
∮|contour integral|\\oint|
∂|partial derivative|\\partial|
∇|nabla|\\nabla|del gradient
∞|infinity|\\infty|infinite
°|degree|^\\circ|
′|prime|'|derivative
‰|per mille|\\permil|thousand
%|percent|\\%|
|𝑥|absolute value|\\lvert x \\rvert|modulus
∘|compose|\\circ|composition`,
  'Sets': `
∈|element of|\\in|belongs
∉|not element of|\\notin|
⊂|proper subset|\\subset|
⊆|subset or equal|\\subseteq|
⊃|superset|\\supset|
⊇|superset or equal|\\supseteq|
∪|union|\\cup|
∩|intersection|\\cap|
∅|empty set|\\emptyset|null
∖|set difference|\\setminus|
ℕ|natural numbers|\\mathbb{N}|
ℤ|integers|\\mathbb{Z}|
ℚ|rationals|\\mathbb{Q}|
ℝ|real numbers|\\mathbb{R}|
ℂ|complex numbers|\\mathbb{C}|`,
  'Greek': `
α|alpha|\\alpha|
β|beta|\\beta|
γ|gamma|\\gamma|
δ|delta small|\\delta|
Δ|delta|\\Delta|change capital
ε|epsilon|\\epsilon|
ζ|zeta|\\zeta|
η|eta|\\eta|
θ|theta|\\theta|
Θ|theta capital|\\Theta|
κ|kappa|\\kappa|
λ|lambda|\\lambda|
Λ|lambda capital|\\Lambda|
μ|mu|\\mu|mean micro
ν|nu|\\nu|
ξ|xi|\\xi|
π|pi|\\pi|
Π|pi capital|\\Pi|
ρ|rho|\\rho|correlation
σ|sigma small|\\sigma|standard deviation
Σ|sigma capital|\\Sigma|
τ|tau|\\tau|
φ|phi|\\phi|
Φ|phi capital|\\Phi|
χ|chi|\\chi|
ψ|psi|\\psi|
ω|omega small|\\omega|
Ω|omega|\\Omega|ohm capital`,
  'Arrows': `
→|right arrow|\\rightarrow|to
←|left arrow|\\leftarrow|
↔|left right arrow|\\leftrightarrow|
↑|up arrow|\\uparrow|increase
↓|down arrow|\\downarrow|decrease
↦|maps to|\\mapsto|
⟶|long right arrow|\\longrightarrow|
⇐|implied by|\\Leftarrow|`,
  'Geometry': `
∠|angle|\\angle|
⊥|perpendicular|\\perp|orthogonal
∥|parallel|\\parallel|
△|triangle|\\triangle|
□|square|\\square|`,
  'Fractions and powers': `
½|one half|\\frac{1}{2}|
⅓|one third|\\frac{1}{3}|
¼|one quarter|\\frac{1}{4}|
¾|three quarters|\\frac{3}{4}|
²|squared|^2|superscript
³|cubed|^3|superscript
ⁿ|power n|^n|superscript
₁|subscript one|_1|
₂|subscript two|_2|`,
  'Finance': `
₹|rupee|\\text{₹}|inr
$|dollar|\\$|usd
€|euro|\\text{€}|eur
£|pound|\\pounds|gbp
¥|yen|\\yen|jpy yuan`
};

function parseBuiltins() {
  const out = [];
  for (const [category, block] of Object.entries(RAW)) {
    for (const line of block.trim().split('\n')) {
      // the absolute value row starts with a pipe, so strip it first
      const [symbol, name, latex, keywords] = line.replace(/^\|/, '').split('|');
      out.push({ symbol: symbol === '𝑥' ? '|x|' : symbol, name, latex, keywords: keywords || '', category });
    }
  }
  return out;
}
const BUILTINS = parseBuiltins();

const DEFAULTS = {
  trigger: '/',
  slashEnabled: true,
  mergeEnabled: true,
  symbolsFirst: true,
  maxResults: 8,
  latexInMath: true,
  registerCommands: false,
  custom: [],
  recent: []
};

function score(item, query, fuzzy) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const name = item.name.toLowerCase();
  const words = (item.keywords || '').toLowerCase().split(/\s+/).filter(Boolean);
  const latex = (item.latex || '').toLowerCase().replace(/^\\/, '');
  if (name === q) return 100;
  if (latex === q) return 95;
  if (name.startsWith(q)) return 80;
  if (words.some(w => w.startsWith(q))) return 70;
  if (latex.startsWith(q)) return 60;
  if (name.includes(q) || name.replace(/\s/g, '').startsWith(q)) return 50;
  if (item.symbol === query.trim()) return 90;
  if (fuzzy && q.length >= 3) { const r = fuzzy(name); if (r) return 10; }
  return 0;
}

// True when the cursor sits inside $...$ or a $$ block
function inMath(textBefore) {
  const t = textBefore
    .replace(/```[\s\S]*?(```|$)/g, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/\\\$/g, '');
  const blocks = t.split('$$');
  if (blocks.length % 2 === 0) return true;
  const line = blocks[blocks.length - 1].split('\n').pop();
  return (line.split('$').length - 1) % 2 === 1;
}

function matchTrigger(before, trigger) {
  const esc = trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = before.match(new RegExp('(?:^|\\s)' + esc + '([A-Za-z0-9][A-Za-z0-9 \\-]{0,30}|)$'));
  if (!m) return null;
  return { query: m[1], startCh: before.length - m[1].length - trigger.length };
}

class SymbolSuggest extends EditorSuggest {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.host = null;
  }

  onTrigger(cursor, editor, file) {
    const s = this.plugin.settings;
    this.host = null;
    if (!s.slashEnabled || !s.trigger) return null;
    const m = matchTrigger(editor.getLine(cursor.line).slice(0, cursor.ch), s.trigger);
    if (!m) return null;

    if (s.mergeEnabled) this.host = this.findHost(cursor, editor, file);
    // With no host menu and nothing to show, stay out of the way
    if (!this.host && this.plugin.search(m.query).length === 0) return null;

    return { start: { line: cursor.line, ch: m.startCh }, end: cursor, query: m.query };
  }

  // Ask other editor suggesters whether they also want to open here
  findHost(cursor, editor, file) {
    for (const other of this.plugin.otherSuggests()) {
      try {
        const info = other.onTrigger(cursor, editor, file);
        if (info) return { suggest: other, context: Object.assign({}, info, { editor, file }) };
      } catch (e) { console.warn('Math Symbols: could not merge with a suggester', e); }
    }
    return null;
  }

  async getSuggestions(context) {
    const s = this.plugin.settings;
    const mine = this.plugin.search(context.query).slice(0, s.maxResults).map(item => ({ mine: true, item }));
    const host = this.host;
    if (!host) return mine;
    let theirs = [];
    try {
      host.suggest.context = host.context;
      const result = await host.suggest.getSuggestions(host.context);
      theirs = (result || []).map(item => ({ mine: false, item, host }));
    } catch (e) { console.warn('Math Symbols: other menu failed to load', e); }
    // An empty query keeps the other menu on top so your habits do not change
    const first = s.symbolsFirst && context.query.length > 0;
    return first ? mine.concat(theirs) : theirs.concat(mine);
  }

  renderSuggestion(entry, el) {
    if (!entry.mine) {
      entry.host.suggest.context = entry.host.context;
      entry.host.suggest.renderSuggestion(entry.item, el);
      return;
    }
    el.addClass('msym-suggestion');
    el.createSpan({ cls: 'msym-glyph', text: entry.item.symbol });
    el.createSpan({ cls: 'msym-name', text: entry.item.name });
    el.createSpan({ cls: 'msym-latex', text: entry.item.latex || '' });
  }

  selectSuggestion(entry, evt) {
    const ctx = this.context;
    if (!ctx) return;
    if (!entry.mine) {
      entry.host.suggest.context = entry.host.context;
      entry.host.suggest.selectSuggestion(entry.item, evt);
    } else {
      this.plugin.insert(ctx.editor, entry.item, ctx.start, ctx.end);
    }
    this.close();
  }
}

class PickerModal extends Modal {
  constructor(plugin, editor) {
    super(plugin.app);
    this.plugin = plugin;
    this.editor = editor;
    this.category = 'All';
    this.index = 0;
    this.items = [];
  }

  onOpen() {
    this.modalEl.addClass('msym-modal');
    this.titleEl.setText('Math symbols');
    const el = this.contentEl;
    this.input = el.createEl('input', { type: 'text', cls: 'msym-search', attr: { placeholder: 'Search: therefore, approx, delta...' } });
    this.tabs = el.createDiv({ cls: 'msym-tabs' });
    this.grid = el.createDiv({ cls: 'msym-grid' });
    const footer = el.createDiv({ cls: 'msym-footer' });
    this.hint = footer.createSpan({ cls: 'msym-hint' });
    const add = footer.createEl('button', { text: '+ Add symbol' });
    add.onclick = () => new EditModal(this.plugin, null, () => this.draw()).open();

    this.input.oninput = () => { this.index = 0; this.draw(); };
    this.input.onkeydown = e => {
      const cells = this.grid.children;
      if (!cells.length) return;
      const cols = Array.from(cells).filter(c => c.offsetTop === cells[0].offsetTop).length || 1;
      const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (step) { e.preventDefault(); this.highlight(this.index + step); }
      else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); this.choose(this.items[this.index]); }
    };
    this.draw();
    this.input.focus();
  }

  draw() {
    const all = this.plugin.allSymbols();
    const cats = ['All', 'Recent', ...new Set(all.map(i => i.category))];
    this.tabs.empty();
    for (const c of cats) {
      const b = this.tabs.createEl('button', { text: c, cls: c === this.category ? 'mod-cta' : '' });
      b.onclick = () => { this.category = c; this.index = 0; this.draw(); this.input.focus(); };
    }
    const q = this.input.value;
    let items = this.plugin.search(q);
    if (!q && this.category === 'Recent') items = this.plugin.settings.recent.map(n => all.find(i => i.name === n)).filter(Boolean);
    else if (!q && this.category !== 'All') items = items.filter(i => i.category === this.category);
    this.items = items;
    this.grid.empty();
    items.forEach((item, i) => {
      const cell = this.grid.createEl('button', { cls: 'msym-cell', text: item.symbol, attr: { 'aria-label': item.name } });
      cell.onmouseenter = () => this.highlight(i, true);
      cell.onclick = () => this.choose(item);
    });
    this.highlight(this.index);
  }

  highlight(i, noScroll) {
    const cells = this.grid.children;
    if (!cells.length) { this.hint.setText('No match. Add it with the button.'); return; }
    this.index = Math.max(0, Math.min(i, cells.length - 1));
    Array.from(cells).forEach((c, n) => c.classList.toggle('is-selected', n === this.index));
    if (!noScroll) cells[this.index].scrollIntoView({ block: 'nearest' });
    const item = this.items[this.index];
    this.hint.setText(item.symbol + '  ' + item.name + (item.latex ? '  ' + item.latex : ''));
  }

  choose(item) {
    if (!item) return;
    this.close();
    if (this.editor) {
      this.plugin.insert(this.editor, item);
      this.editor.focus();
    } else {
      navigator.clipboard.writeText(item.symbol);
      this.plugin.remember(item);
      new Notice('Copied ' + item.symbol);
    }
  }

  onClose() { this.contentEl.empty(); }
}

class EditModal extends Modal {
  constructor(plugin, existing, done) {
    super(plugin.app);
    this.plugin = plugin;
    this.existing = existing;
    this.done = done;
    this.draft = Object.assign({ symbol: '', name: '', latex: '', keywords: '', category: 'Custom' }, existing);
  }

  onOpen() {
    this.titleEl.setText(this.existing ? 'Edit symbol' : 'Add symbol');
    const field = (label, desc, key) => new Setting(this.contentEl).setName(label).setDesc(desc)
      .addText(t => t.setValue(this.draft[key]).onChange(v => { this.draft[key] = v; }));
    field('Symbol', 'The character or text to insert', 'symbol');
    field('Name', 'What you type to find it', 'name');
    field('LaTeX', 'Optional, used inside $ math $', 'latex');
    field('Keywords', 'Optional, separated by spaces', 'keywords');
    field('Category', 'Tab shown in the popup', 'category');
    new Setting(this.contentEl).addButton(b => b.setButtonText('Save').setCta().onClick(() => this.save()));
  }

  async save() {
    const d = {};
    for (const k of Object.keys(this.draft)) d[k] = String(this.draft[k]).trim();
    if (!d.symbol || !d.name) { new Notice('Symbol and name are both required'); return; }
    d.category = d.category || 'Custom';
    const clash = this.plugin.allSymbols().some(i => i.name.toLowerCase() === d.name.toLowerCase() && i !== this.existing);
    if (clash) { new Notice('A symbol with this name already exists'); return; }
    const list = this.plugin.settings.custom;
    const at = list.indexOf(this.existing);
    if (at >= 0) list[at] = d; else list.push(d);
    await this.plugin.saveSettings();
    this.plugin.syncCommands();
    this.close();
    if (this.done) this.done();
  }

  onClose() { this.contentEl.empty(); }
}

class MathSettings extends PluginSettingTab {
  constructor(plugin) { super(plugin.app, plugin); this.plugin = plugin; }

  display() {
    const el = this.containerEl;
    const s = this.plugin.settings;
    el.empty();
    const toggle = (name, desc, key, after) => new Setting(el).setName(name).setDesc(desc)
      .addToggle(t => t.setValue(s[key]).onChange(async v => { s[key] = v; await this.plugin.saveSettings(); if (after) after(); }));

    toggle('Slash dropdown', 'Show symbols as you type the trigger', 'slashEnabled');
    new Setting(el).setName('Trigger').setDesc('Default is /. You could use ;; for a separate menu.')
      .addText(t => t.setValue(s.trigger).onChange(async v => { s.trigger = v.trim() || '/'; await this.plugin.saveSettings(); }));
    toggle('Merge with other menus', 'Show symbols and the other plugin items in one list', 'mergeEnabled');
    toggle('Symbols first while searching', 'Turn off to keep the other menu items on top', 'symbolsFirst');
    new Setting(el).setName('Maximum symbols in dropdown')
      .addSlider(t => t.setLimits(3, 30, 1).setValue(s.maxResults).setDynamicTooltip().onChange(async v => { s.maxResults = v; await this.plugin.saveSettings(); }));
    toggle('Use LaTeX inside math', 'Inside $ or $$, insert \\therefore instead of ∴', 'latexInMath');
    toggle('Add every symbol as a command', 'Fallback for slash menus that cannot be merged. Leave off if merging works, or you may see duplicates.', 'registerCommands', () => this.plugin.syncCommands());

    new Setting(el).setName('Your symbols').setHeading();
    new Setting(el).addButton(b => b.setButtonText('Add symbol').setCta().onClick(() => new EditModal(this.plugin, null, () => this.display()).open()));
    for (const item of s.custom) {
      new Setting(el).setName(item.symbol + '  ' + item.name).setDesc(item.category)
        .addButton(b => b.setButtonText('Edit').onClick(() => new EditModal(this.plugin, item, () => this.display()).open()))
        .addButton(b => b.setButtonText('Delete').setWarning().onClick(async () => {
          s.custom.splice(s.custom.indexOf(item), 1);
          await this.plugin.saveSettings();
          this.plugin.syncCommands();
          this.display();
        }));
    }
  }
}

class MathSymbolsPlugin extends Plugin {
  async onload() {
    const saved = (await this.loadData()) || {};
    this.settings = Object.assign({}, DEFAULTS, saved);
    this.settings.custom = (saved.custom || []).slice();
    this.settings.recent = (saved.recent || []).slice();
    this.commandIds = [];

    this.suggest = new SymbolSuggest(this);
    this.registerEditorSuggest(this.suggest);
    this.addSettingTab(new MathSettings(this));

    this.addCommand({ id: 'open-picker', name: 'Open symbol picker', callback: () => this.openPicker() });
    this.addCommand({ id: 'add-symbol', name: 'Add a new symbol', callback: () => new EditModal(this, null).open() });
    this.addRibbonIcon('sigma', 'Math symbols', () => this.openPicker());
    this.syncCommands();

    // Other plugins may load after this one, so keep our suggester in front
    this.app.workspace.onLayoutReady(() => this.prioritise());
    this.registerEvent(this.app.workspace.on('active-leaf-change', () => this.prioritise()));
    this.registerEvent(this.app.workspace.on('layout-change', () => this.prioritise()));
    this.registerInterval(window.setInterval(() => this.prioritise(), 5000));
  }

  suggestList() {
    // Internal Obsidian list, not part of the public API, so check it exists
    const mgr = this.app.workspace.editorSuggest;
    return mgr && Array.isArray(mgr.suggests) ? mgr.suggests : null;
  }

  otherSuggests() {
    return (this.suggestList() || []).filter(x => x !== this.suggest);
  }

  prioritise() {
    const list = this.suggestList();
    if (!list || !this.settings.mergeEnabled) return;
    const at = list.indexOf(this.suggest);
    if (at > 0) { list.splice(at, 1); list.unshift(this.suggest); }
  }

  allSymbols() { return this.settings.custom.concat(BUILTINS); }

  search(query) {
    const fuzzy = query.trim() && prepareFuzzySearch ? prepareFuzzySearch(query.trim()) : null;
    const recent = this.settings.recent;
    const boost = i => { const at = recent.indexOf(i.name); return at < 0 ? 0 : (20 - at) / 4; };
    return this.allSymbols()
      .map((item, order) => ({ item, order, s: score(item, query, fuzzy) }))
      .filter(x => x.s > 0)
      .sort((a, b) => (b.s + boost(b.item)) - (a.s + boost(a.item)) || a.order - b.order)
      .map(x => x.item);
  }

  insert(editor, item, from, to) {
    const start = from || editor.getCursor('from');
    const end = to || editor.getCursor('to');
    let text = item.symbol;
    if (this.settings.latexInMath && item.latex && inMath(editor.getRange({ line: 0, ch: 0 }, start))) {
      text = item.latex + (/[A-Za-z]$/.test(item.latex) ? ' ' : '');
    }
    editor.replaceRange(text, start, end);
    const offset = editor.posToOffset(start) + text.length;
    editor.setCursor(editor.offsetToPos(offset));
    this.remember(item);
  }

  remember(item) {
    this.settings.recent = [item.name, ...this.settings.recent.filter(n => n !== item.name)].slice(0, 16);
    this.saveSettings();
  }

  openPicker() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    const editor = view && view.getMode() === 'source' ? view.editor : null;
    new PickerModal(this, editor).open();
  }

  syncCommands() {
    const remove = id => { if (this.app.commands && this.app.commands.removeCommand) this.app.commands.removeCommand(this.manifest.id + ':' + id); };
    this.commandIds.forEach(remove);
    this.commandIds = [];
    if (!this.settings.registerCommands) return;
    for (const item of this.allSymbols()) {
      const id = 'insert-' + Array.from(item.name).map(c => /[a-z0-9]/i.test(c) ? c.toLowerCase() : '-').join('');
      this.addCommand({ id, name: item.symbol + ' ' + item.name, editorCallback: editor => this.insert(editor, item) });
      this.commandIds.push(id);
    }
  }

  async saveSettings() { await this.saveData(this.settings); }
}

module.exports = MathSymbolsPlugin;
module.exports._test = { BUILTINS, score, inMath, matchTrigger, SymbolSuggest };
