'use strict';
const { Plugin, EditorSuggest, Modal, PluginSettingTab, Setting, Notice, MarkdownView, prepareFuzzySearch, renderMath, finishRenderMath } = require('obsidian');
const { StateField } = require('@codemirror/state');
const { showTooltip } = require('@codemirror/view');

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
≤|less than or equal|\\leq|lte <=
≥|greater than or equal|\\geq|gte >=
≪|much less than|\\ll|
≫|much greater than|\\gg|
≜|defined as|\\triangleq|definition`,
  'Operators': `
±|plus minus|\\pm|
∓|minus plus|\\mp|
×|times|\\times|multiply cross
÷|divide|\\div|division
·|dot|\\cdot|multiply
√|square root|\\sqrt{}|sqrt root radical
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
∪|union|\\cup|eventunion
∩|intersection|\\cap|eventintersection
∅|empty set|\\emptyset|null impossibleevent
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
ω|omega small|\\omega|outcome
Ω|omega|\\Omega|ohm capital sample samplespace`,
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
  'Statistics': `
x̄|x bar|\\bar{x}|xbar x-bar sample mean average
ȳ|y bar|\\bar{y}|ybar y-bar sample mean average`,
  'Probability': `
P(A)|probability|\\Pr(A)|event chance probability notation
P(A∣B)|conditional probability|\\Pr(A\\mid B)|conditional given pconditional
∣|given|\\mid|condition conditioning conditionalbar
Aᶜ|event complement|A^{\\mathrm{c}}|complement not inverseevent
A ⫫ B|independent events|A\\perp\\!\\!\\perp B|independence independent mutuallyindependent
𝟙(A)|event indicator|\\mathbf{1}_{A}|indicator eventindicator indicatorfunction
𝔼[X]|expectation|\\mathbb{E}[X]|mean expectedvalue expected value
𝔼[X∣Y]|conditional expectation|\\mathbb{E}[X\\mid Y]|conditionalexpectation conditionalmean
Var(X)|variance|\\operatorname{Var}(X)|var dispersion
Cov(X,Y)|covariance|\\operatorname{Cov}(X,Y)|cov comovement
p(x)|probability mass function|p(x)|pmf discrete mass
f(x)|probability density function|f(x)|pdf continuous density
F(x)|cumulative distribution function|F(x)|cdf cumulative distribution
X ∼ 𝒩(μ,σ²)|normal distribution|X\\sim\\mathcal{N}(\\mu,\\sigma^{2})|normal gaussian distribution
X ∼ Bin(n,p)|binomial distribution|X\\sim\\operatorname{Bin}(n,p)|binomial bernoullitrials distribution
nCr|combinations|\\binom{n}{r}|choose combination ncr binomialcoefficient
C(n,k)|Binomial Coefficient|\\binom{n}{k}|nchoosek choosek
nPr|permutations|{}_{n}P_{r}|permutation arrange npr
n!|factorial|n!|factorial counting factorialnotation
P(Aᶜ)|probability of complement|\\Pr(A^{\\mathrm{c}})|pcomplement complementrule
P(A∩B)|joint probability|\\Pr(A\\cap B)|joint both pand intersectionprobability
P(A∪B)|union probability|\\Pr(A\\cup B)|unionprob por either
P(A∩B) = 0|mutually exclusive events|\\Pr(A\\cap B)=0|disjoint exclusive impossibleintersection
P(A∩B) = P(A)P(B)|independence condition|\\Pr(A\\cap B)=\\Pr(A)\\Pr(B)|independencerule independentproduct
P(X = x)|exact probability|\\Pr(X=x)|pointprobability discreteexact
P(X ≤ x)|at or below probability|\\Pr(X\\leq x)|atmost lefttail lowerprobability cumulativeprobability
P(X ≥ x)|at or above probability|\\Pr(X\\geq x)|atleast righttail upperprobability
P(a ≤ X ≤ b)|interval probability|\\Pr(a\\leq X\\leq b)|between probabilityrange
X ∼ Poi(λ)|Poisson distribution|X\\sim\\operatorname{Poi}(\\lambda)|poisson countdistribution
X ∼ Bern(p)|Bernoulli distribution|X\\sim\\operatorname{Bern}(p)|bernoulli binarytrial
X ∼ U(a,b)|uniform distribution|X\\sim\\operatorname{U}(a,b)|uniform continuousuniform
Z ∼ N(0,1)|standard normal distribution|Z\\sim\\mathcal{N}(0,1)|standardnormal zdistribution
X ∼ Lognormal(μ,σ²)|lognormal distribution|X\\sim\\operatorname{Lognormal}(\\mu,\\sigma^{2})|lognormal lognormaldistribution
Φ(z)|standard normal CDF|\\Phi(z)|normalcdf ztable
φ(z)|standard normal PDF|\\phi(z)|normalpdf zdensity
ρ(X,Y)|correlation coefficient|\\rho(X,Y)|correlation rho xycorrelation
#A|event cardinality|\\lvert A\\rvert|cardinality countoutcomes eventcount
nʳ|ordered selections with repetition|n^{r}|orderedrepeat repetitionpermutation withreplacementpermutation
C(n+r−1,r)|combinations with repetition|\\binom{n+r-1}{r}|multichoose starsandbars combinationwithrepetition nchr
n!/(n₁!⋯nₖ!)|multinomial coefficient|\\frac{n!}{n_{1}!\\cdots n_{k}!}|multinomial repeateditems distinguishablepermutations
(n−1)!|circular permutations|\\left(n-1\\right)!|circularpermutation roundtable rotations`,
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
  popupArrow: true,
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
  if (words.some(w => w.startsWith(q) || w.startsWith(q.replace(/\s+/g, '')))) return 70;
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

const COMPARISONS = new Map([['<', '≤'], ['<=', '≤'], ['≤', '≤'], ['>', '≥'], ['>=', '≥'], ['≥', '≥']]);

const ROOT_ALIASES = new Set(['sqrt', 'root', '√']);

function matchTrigger(before, trigger) {
  const esc = trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const comparison = before.match(new RegExp('(?:^|\\s|\\$)' + esc + '([<>]=?|[≤≥])$'));
  const root = before.match(new RegExp('(?:^|\\s|\\$)' + esc + '(sqrt|root|√)$', 'i'));
  const m = comparison || root || before.match(new RegExp('(?:^|\\s)' + esc + '([A-Za-z0-9][A-Za-z0-9 \\-]{0,48}|)$'));
  if (!m) return null;
  return { query: m[1], startCh: before.length - m[1].length - trigger.length };
}

// ---------- Equation blocks ----------

const QUOTE = /^\s*(?:>\s*)*/;
const LIST = /^(?:[-*+]|\d+[.)])\s+(?:\[.\]\s+)?/;
const HEADING = /^#{1,6}\s+/;

// first: what stays before the opening $$, rest: what every following line needs
function parsePrefix(line) {
  const quote = line.match(QUOTE)[0];
  let after = line.slice(quote.length);
  const list = after.match(LIST);
  if (list) return { first: quote + list[0], rest: quote + ' '.repeat(list[0].length), body: after.slice(list[0].length) };
  after = after.replace(HEADING, '');
  return { first: quote, rest: quote, body: after };
}

function toLatex(text, symbols) {
  let t = text.trim();
  const wrapped = t.match(/^\$([^$]+)\$$/);
  if (wrapped) t = wrapped[1].trim();
  const map = new Map();
  for (const i of symbols) {
    if (i.latex && !i.latex.includes('{}') && Array.from(i.symbol).length === 1 && i.symbol.charCodeAt(0) > 127 && !map.has(i.symbol)) map.set(i.symbol, i.latex);
  }
  // % starts a comment in LaTeX and a lone $ would break the block
  t = t.replace(/(?<!\\)([%$])/g, '\\$1');
  // x̄ has no precomposed Unicode character; also accept a decomposed ȳ.
  t = t.replace(/([xy])\u0304/g, (_, variable) => '\\bar{' + variable + '}');
  const chars = Array.from(t);
  return chars.map((c, n) => {
    const latex = map.get(c);
    if (!latex) return c;
    return latex + (/[A-Za-z]$/.test(latex) && /[A-Za-z0-9]/.test(chars[n + 1] || '') ? ' ' : '');
  }).join('');
}

function buildBlock(sources, prefix, symbols) {
  let body = sources.map(l => toLatex(l, symbols)).filter(Boolean);
  let cursorLine = 0;
  if (body.length > 1) {
    body = body.map((l, n) => l.replace('=', '&=') + (n < body.length - 1 ? ' \\\\' : ''));
    cursorLine = body.length;
    body = ['\\begin{aligned}', ...body, '\\end{aligned}'];
  }
  if (!body.length) body = [''];
  const lines = [prefix.first + '$$', ...body.map(l => prefix.rest + l), prefix.rest + '$$'];
  return { lines, cursor: { line: cursorLine + 1, ch: prefix.rest.length + body[cursorLine].length } };
}

function inCode(textBefore) {
  const fences = textBefore.match(/^\s*(?:>\s*)*(```|~~~)/gm);
  return !!fences && fences.length % 2 === 1;
}

function paragraphRange(editor, line) {
  const plain = n => {
    const l = editor.getLine(n);
    const after = l.slice(l.match(QUOTE)[0].length);
    return after.trim() !== '' && !LIST.test(after) && !HEADING.test(after) && !/^(\||```|~~~|\$\$|---)/.test(after);
  };
  const depth = n => editor.getLine(n).match(QUOTE)[0].replace(/\s/g, '').length;
  let a = line, b = line;
  if (plain(line)) {
    while (a > 0 && plain(a - 1) && depth(a - 1) === depth(line) && !inMath(editor.getRange({ line: 0, ch: 0 }, { line: a, ch: 0 }))) a--;
    while (b < editor.lineCount() - 1 && plain(b + 1) && depth(b + 1) === depth(line)) b++;
  }
  return [a, b];
}

// Returns the $$ block surrounding the offset, or null
function findEquation(text, pos) {
  const lines = text.split('\n');
  let offset = 0, fence = false, open = null;
  for (const line of lines) {
    const quote = line.match(QUOTE)[0];
    const list = line.slice(quote.length).match(LIST);
    const start = quote.length + (list ? list[0].length : 0);
    const after = line.slice(start);
    const trimmed = after.trimEnd();
    if (!open) {
      if (/^(```|~~~)/.test(after)) fence = !fence;
      else if (!fence && after.startsWith('$$')) {
        const from = offset + start;
        const rest = quote + ' '.repeat(start - quote.length);
        if (trimmed.length >= 4 && trimmed.endsWith('$$')) {
          const to = from + trimmed.length;
          if (pos >= from && pos <= to) return { from, to, rest, body: trimmed.slice(2, -2).trim() };
        } else open = { from, rest, parts: [after.slice(2)] };
      }
    } else {
      const inner = line.startsWith(open.rest) ? line.slice(open.rest.length) : line.slice(quote.length);
      const end = inner.trimEnd();
      if (end.endsWith('$$')) {
        const to = offset + line.trimEnd().length;
        open.parts.push(end.slice(0, -2));
        if (pos >= open.from && pos <= to) {
          return { from: open.from, to, rest: open.rest, body: open.parts.join('\n').replace(/^\s*\n|\n\s*$/g, '').trim() };
        }
        open = null;
      } else open.parts.push(inner);
    }
    offset += line.length + 1;
  }
  return null;
}

function formatEquation(body, rest) {
  // Blank lines would split the block
  const lines = body.split('\n').filter(l => l.trim() !== '');
  return ['$$', ...(lines.length ? lines : ['']).map(l => rest + l), rest + '$$'].join('\n');
}

const SNIPPETS = [
  ['a/b', '\\frac{¦}{}'], ['√', '\\sqrt{¦}'], ['xⁿ', '^{¦}'], ['xₙ', '_{¦}'],
  ['∑', '\\sum_{¦}^{}'], ['∫', '\\int_{¦}^{}'], ['lim', '\\lim_{¦ \\to }'], ['( )', '\\left( ¦ \\right)'],
  ['matrix', '\\begin{bmatrix} ¦ &  \\\\  &  \\end{bmatrix}'], ['aligned', '\\begin{aligned}\n¦ &= \n\\end{aligned}'],
  ['≈', '\\approx '], ['∴', '\\therefore '], ['Δ', '\\Delta ']
];

class EquationModal extends Modal {
  // target: { text(), replace(from, to, insert) }
  constructor(plugin, target, block) {
    super(plugin.app);
    this.target = target;
    this.block = block;
    this.original = target.text().slice(block.from, block.to);
  }

  onOpen() {
    this.modalEl.addClass('msym-modal');
    this.titleEl.setText('Equation editor');
    const el = this.contentEl;
    const bar = el.createDiv({ cls: 'msym-tabs' });
    this.input = el.createEl('textarea', { cls: 'msym-eq-input', attr: { rows: '6', placeholder: 'Type LaTeX, for example E = mc^2' } });
    this.input.value = this.block.body;
    this.preview = el.createDiv({ cls: 'msym-eq-preview' });
    for (const [label, snippet] of SNIPPETS) {
      const b = bar.createEl('button', { text: label });
      b.onclick = () => this.addSnippet(snippet);
    }
    const footer = el.createDiv({ cls: 'msym-footer' });
    footer.createSpan({ cls: 'msym-hint', text: 'Ctrl/Cmd + Enter to save, Esc to cancel' });
    footer.createEl('button', { text: 'Save', cls: 'mod-cta' }).onclick = () => this.save();
    this.input.oninput = () => this.render();
    this.input.onkeydown = e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.save(); }
    };
    this.render();
    this.input.focus();
  }

  addSnippet(snippet) {
    const i = this.input;
    const selected = i.value.slice(i.selectionStart, i.selectionEnd);
    const mark = snippet.indexOf('¦');
    const text = snippet.replace('¦', selected);
    const caret = i.selectionStart + (mark < 0 ? text.length : mark + selected.length);
    i.setRangeText(text, i.selectionStart, i.selectionEnd, 'end');
    i.setSelectionRange(caret, caret);
    i.focus();
    this.render();
  }

  async render() {
    this.preview.empty();
    if (!this.input.value.trim()) return;
    try {
      this.preview.appendChild(renderMath(this.input.value, true));
      await finishRenderMath();
    } catch (e) { this.preview.setText('Preview not available yet'); }
  }

  save() {
    if (this.target.text().slice(this.block.from, this.block.to) !== this.original) {
      new Notice('The note changed while the popup was open. Your LaTeX has been copied.');
      navigator.clipboard.writeText(this.input.value);
    } else {
      this.target.replace(this.block.from, this.block.to, formatEquation(this.input.value, this.block.rest));
    }
    this.close();
  }

  onClose() { this.contentEl.empty(); }
}

function equationArrow(plugin) {
  const create = view => {
    const dom = document.createElement('button');
    dom.className = 'msym-eq-arrow';
    dom.textContent = '↗';
    dom.setAttribute('aria-label', 'Open equation in popup');
    dom.onmousedown = e => e.preventDefault();
    dom.onclick = () => {
      const block = findEquation(view.state.doc.toString(), view.state.selection.main.head);
      if (!block) return;
      new EquationModal(plugin, {
        text: () => view.state.doc.toString(),
        replace: (from, to, insert) => { view.dispatch({ changes: { from, to, insert } }); view.focus(); }
      }, block).open();
    };
    return { dom };
  };
  const compute = state => {
    if (!plugin.settings.popupArrow) return null;
    const block = findEquation(state.doc.toString(), state.selection.main.head);
    return block ? { pos: block.from, above: true, create } : null;
  };
  return StateField.define({
    create: compute,
    update: (value, tr) => (tr.docChanged || tr.selection ? compute(tr.state) : value),
    provide: field => showTooltip.from(field)
  });
}

const EQUATIONS = [
  { equation: 'line', symbol: '∑=', name: 'equation', hint: 'turn this line into an equation' },
  { equation: 'block', symbol: '∑≡', name: 'equation block', hint: 'turn this paragraph into an equation' }
];

function matchEquations(query) {
  const q = query.toLowerCase().replace(/\s+/g, ' ').trim();
  return EQUATIONS.filter(e => e.name.startsWith(q));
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

    const above = editor.getRange({ line: 0, ch: 0 }, { line: cursor.line, ch: m.startCh });
    this.canEquation = !inMath(above) && !inCode(above);

    // Exact symbol shortcuts own their dropdown, so Enter can't run another slash command.
    if (s.mergeEnabled && !COMPARISONS.has(m.query) && !ROOT_ALIASES.has(m.query.toLowerCase())) this.host = this.findHost(cursor, editor, file);
    // With no host menu and nothing to show, stay out of the way
    if (!this.host && this.plugin.search(m.query).length === 0 && !(this.canEquation && matchEquations(m.query).length)) return null;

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
    const equations = this.canEquation ? matchEquations(context.query) : [];
    const mine = equations.concat(this.plugin.search(context.query).slice(0, s.maxResults)).map(item => ({ mine: true, item }));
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
    if (entry.item.equation) {
      el.createSpan({ cls: 'msym-glyph', text: entry.item.symbol });
      el.createSpan({ cls: 'msym-name', text: entry.item.name });
      el.createSpan({ cls: 'msym-latex', text: entry.item.hint });
      el.createSpan({ cls: 'msym-pop', text: '↗', attr: { 'aria-label': 'Open in popup' } });
      return;
    }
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
    } else if (entry.item.equation) {
      const target = evt && evt.target;
      const popup = !!(target && target.closest && target.closest('.msym-pop'));
      this.plugin.makeEquation(ctx.editor, { mode: entry.item.equation, from: ctx.start, to: ctx.end, popup });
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

    toggle('Popup arrow in equations', 'Show a small arrow while the cursor is inside a $$ block. Reopen the note after changing this, or move the cursor.', 'popupArrow');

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

    this.registerEditorExtension(equationArrow(this));
    this.addCommand({ id: 'make-equation', name: 'Convert line or selection to equation', editorCallback: editor => this.makeEquation(editor, { mode: 'line' }) });
    this.addCommand({ id: 'make-equation-block', name: 'Convert paragraph to equation', editorCallback: editor => this.makeEquation(editor, { mode: 'block' }) });
    this.addCommand({ id: 'edit-equation', name: 'Open equation in popup editor', editorCallback: editor => this.editEquation(editor) });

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
    const comparison = COMPARISONS.get(query.trim());
    if (comparison) return BUILTINS.filter(item => item.category === 'Relations' && item.symbol === comparison);
    if (ROOT_ALIASES.has(query.trim().toLowerCase())) return BUILTINS.filter(item => item.symbol === '√');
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

  // from and to mark the typed "/equation", which is removed
  makeEquation(editor, { mode, from, to, popup }) {
    const selected = !from && editor.somethingSelected();
    const cursor = from || editor.getCursor(selected ? 'from' : 'head');
    const above = editor.getRange({ line: 0, ch: 0 }, cursor);
    if (inMath(above) || inCode(above)) { new Notice('Already inside math or code'); return; }

    let first = cursor.line, last = cursor.line;
    if (selected) {
      const end = editor.getCursor('to');
      last = end.ch === 0 && end.line > first ? end.line - 1 : end.line;
    } else if (mode === 'block') [first, last] = paragraphRange(editor, cursor.line);

    const lines = [];
    for (let n = first; n <= last; n++) {
      let l = editor.getLine(n);
      if (from && n === from.line) l = (l.slice(0, from.ch).trimEnd() + ' ' + l.slice(to.ch).trimStart()).trimEnd();
      lines.push(l);
    }
    const prefix = parsePrefix(lines[0]);
    if (lines.some(l => l.includes('$$') || /^\s*(?:>\s*)*(```|~~~)/.test(l))) { new Notice('This text already has a math or code block'); return; }
    if (prefix.body.startsWith('|')) {
      // A block cannot live inside a table, so use inline math there
      const a = from || editor.getCursor('from'), b = to || editor.getCursor('to');
      editor.replaceRange('$$', a, b);
      editor.setCursor({ line: a.line, ch: a.ch + 1 });
      return;
    }
    const sources = [prefix.body, ...lines.slice(1).map(l => parsePrefix(l).body)];
    const block = buildBlock(sources, prefix, this.allSymbols());
    // Leave a line below so the cursor can get out of the block
    const tail = last === editor.lineCount() - 1 ? '\n' + prefix.rest : '';
    editor.replaceRange(block.lines.join('\n') + tail, { line: first, ch: 0 }, { line: last, ch: editor.getLine(last).length });
    editor.setCursor({ line: first + block.cursor.line, ch: block.cursor.ch });
    if (popup) this.editEquation(editor);
  }

  editEquation(editor) {
    const block = findEquation(editor.getValue(), editor.posToOffset(editor.getCursor()));
    if (!block) { new Notice('Put the cursor inside a $$ equation first'); return; }
    new EquationModal(this, {
      text: () => editor.getValue(),
      replace: (from, to, insert) => { editor.replaceRange(insert, editor.offsetToPos(from), editor.offsetToPos(to)); editor.focus(); }
    }, block).open();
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
module.exports._test = { BUILTINS, score, inMath, matchTrigger, SymbolSuggest, toLatex, findEquation, formatEquation, equationArrow };
