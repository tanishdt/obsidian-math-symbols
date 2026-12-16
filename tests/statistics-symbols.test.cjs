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

test('probability slash autocomplete shows and inserts Unicode or LaTeX via the editor handlers', async () => {
  const plugin = new Plugin();
  plugin.settings = { trigger: '/', slashEnabled: true, mergeEnabled: false, maxResults: 8, latexInMath: true, recent: [], custom: [] };
  plugin.remember = () => {};
  const suggester = new SymbolSuggest(plugin);

  const cases = [
    ["n choose k","C(n,k)","\\binom{n}{k}"],
    ["Binomial Coefficient","C(n,k)","\\binom{n}{k}"],
    ["probability of complement","P(Aᶜ)","\\Pr(A^{\\mathrm{c}})"],
    ["pcomplement","P(Aᶜ)","\\Pr(A^{\\mathrm{c}})"],
    ["joint probability","P(A∩B)","\\Pr(A\\cap B)"],
    ["joint","P(A∩B)","\\Pr(A\\cap B)"],
    ["union probability","P(A∪B)","\\Pr(A\\cup B)"],
    ["unionprob","P(A∪B)","\\Pr(A\\cup B)"],
    ["mutually exclusive events","P(A∩B) = 0","\\Pr(A\\cap B)=0"],
    ["disjoint","P(A∩B) = 0","\\Pr(A\\cap B)=0"],
    ["independence condition","P(A∩B) = P(A)P(B)","\\Pr(A\\cap B)=\\Pr(A)\\Pr(B)"],
    ["independencerule","P(A∩B) = P(A)P(B)","\\Pr(A\\cap B)=\\Pr(A)\\Pr(B)"],
    ["exact probability","P(X = x)","\\Pr(X=x)"],
    ["pointprobability","P(X = x)","\\Pr(X=x)"],
    ["at or below probability","P(X ≤ x)","\\Pr(X\\leq x)"],
    ["atmost","P(X ≤ x)","\\Pr(X\\leq x)"],
    ["at or above probability","P(X ≥ x)","\\Pr(X\\geq x)"],
    ["atleast","P(X ≥ x)","\\Pr(X\\geq x)"],
    ["interval probability","P(a ≤ X ≤ b)","\\Pr(a\\leq X\\leq b)"],
    ["between","P(a ≤ X ≤ b)","\\Pr(a\\leq X\\leq b)"],
    ["Poisson distribution","X ∼ Poi(λ)","X\\sim\\operatorname{Poi}(\\lambda)"],
    ["poisson","X ∼ Poi(λ)","X\\sim\\operatorname{Poi}(\\lambda)"],
    ["Bernoulli distribution","X ∼ Bern(p)","X\\sim\\operatorname{Bern}(p)"],
    ["bernoulli","X ∼ Bern(p)","X\\sim\\operatorname{Bern}(p)"],
    ["uniform distribution","X ∼ U(a,b)","X\\sim\\operatorname{U}(a,b)"],
    ["uniform","X ∼ U(a,b)","X\\sim\\operatorname{U}(a,b)"],
    ["standard normal distribution","Z ∼ N(0,1)","Z\\sim\\mathcal{N}(0,1)"],
    ["standardnormal","Z ∼ N(0,1)","Z\\sim\\mathcal{N}(0,1)"],
    ["lognormal distribution","X ∼ Lognormal(μ,σ²)","X\\sim\\operatorname{Lognormal}(\\mu,\\sigma^{2})"],
    ["lognormal","X ∼ Lognormal(μ,σ²)","X\\sim\\operatorname{Lognormal}(\\mu,\\sigma^{2})"],
    ["standard normal CDF","Φ(z)","\\Phi(z)"],
    ["normalcdf","Φ(z)","\\Phi(z)"],
    ["standard normal PDF","φ(z)","\\phi(z)"],
    ["normalpdf","φ(z)","\\phi(z)"],
    ["correlation coefficient","ρ(X,Y)","\\rho(X,Y)"],
    ["correlation","ρ(X,Y)","\\rho(X,Y)"],
    ["event cardinality","#A","\\lvert A\\rvert"],
    ["cardinality","#A","\\lvert A\\rvert"],
    ["ordered selections with repetition","nʳ","n^{r}"],
    ["orderedrepeat","nʳ","n^{r}"],
    ["combinations with repetition","C(n+r−1,r)","\\binom{n+r-1}{r}"],
    ["multichoose","C(n+r−1,r)","\\binom{n+r-1}{r}"],
    ["multinomial coefficient","n!/(n₁!⋯nₖ!)","\\frac{n!}{n_{1}!\\cdots n_{k}!}"],
    ["multinomial","n!/(n₁!⋯nₖ!)","\\frac{n!}{n_{1}!\\cdots n_{k}!}"],
    ["circular permutations","(n−1)!","\\left(n-1\\right)!"],
    ["circularpermutation","(n−1)!","\\left(n-1\\right)!"],
  [
    "probability",
    "P(A)",
    "\\Pr(A)"
  ],
  [
    "conditional probability",
    "P(A∣B)",
    "\\Pr(A\\mid B)"
  ],
  [
    "given",
    "∣",
    "\\mid"
  ],
  [
    "event complement",
    "Aᶜ",
    "A^{\\mathrm{c}}"
  ],
  [
    "independent events",
    "A ⫫ B",
    "A\\perp\\!\\!\\perp B"
  ],
  [
    "event indicator",
    "𝟙(A)",
    "\\mathbf{1}_{A}"
  ],
  [
    "expectation",
    "𝔼[X]",
    "\\mathbb{E}[X]"
  ],
  [
    "conditional expectation",
    "𝔼[X∣Y]",
    "\\mathbb{E}[X\\mid Y]"
  ],
  [
    "variance",
    "Var(X)",
    "\\operatorname{Var}(X)"
  ],
  [
    "covariance",
    "Cov(X,Y)",
    "\\operatorname{Cov}(X,Y)"
  ],
  [
    "probability mass function",
    "p(x)",
    "p(x)"
  ],
  [
    "probability density function",
    "f(x)",
    "f(x)"
  ],
  [
    "cumulative distribution function",
    "F(x)",
    "F(x)"
  ],
  [
    "normal distribution",
    "X ∼ 𝒩(μ,σ²)",
    "X\\sim\\mathcal{N}(\\mu,\\sigma^{2})"
  ],
  [
    "binomial distribution",
    "X ∼ Bin(n,p)",
    "X\\sim\\operatorname{Bin}(n,p)"
  ],
  [
    "combinations",
    "nCr",
    "\\binom{n}{r}"
  ],
  [
    "permutations",
    "nPr",
    "{}_{n}P_{r}"
  ],
  [
    "factorial",
    "n!",
    "n!"
  ],
  [
    "pmf",
    "p(x)",
    "p(x)"
  ],
  [
    "pdf",
    "f(x)",
    "f(x)"
  ],
  [
    "cdf",
    "F(x)",
    "F(x)"
  ],
  [
    "sample space",
    "Ω",
    "\\Omega"
  ],
  [
    "ncr",
    "nCr",
    "\\binom{n}{r}"
  ],
  [
    "npr",
    "nPr",
    "{}_{n}P_{r}"
  ],
  [
    "indicator",
    "𝟙(A)",
    "\\mathbf{1}_{A}"
  ],
  [
    "union",
    "∪",
    "\\cup"
  ],
  [
    "intersection",
    "∩",
    "\\cap"
  ]
];
  assert.equal(BUILTINS.filter(item => item.category === 'Probability').length, 41);
  for (const [shortcut, plain, latex] of cases) {
    for (const [prefix, settingsOn] of [['', true], ['Inside a sentence: ', true], ['$a + ', true], ['$$\na + ', true], ['$a + ', false]]) {
      let value = prefix + '/' + shortcut, caret;
      const line = value.includes('\n') ? 1 : 0;
      const offset = line ? value.indexOf('\n') + 1 : 0;
      const pos = (p) => p.line === 0 ? p.ch : offset + p.ch;
      const editor = {
        getLine: (n) => value.split('\n')[n],
        getRange: (a, b) => value.slice(pos(a), pos(b)),
        replaceRange: (inserted, a, b) => { value = value.slice(0, pos(a)) + inserted + value.slice(pos(b)); },
        posToOffset: pos, offsetToPos: (n) => ({ line, ch: n - offset }),
        setCursor: (p) => { caret = pos(p); },
      };
      plugin.settings.latexInMath = settingsOn;
      const ctx = suggester.onTrigger({line, ch: value.length - offset}, editor, null);
      assert.ok(ctx, shortcut);
      suggester.context = { ...ctx, editor };
      const [suggestion] = await suggester.getSuggestions(suggester.context);
      assert.equal(suggestion.item.symbol, plain, shortcut);
      if (shortcut === "n choose k") assert.equal(suggestion.item.name, "Binomial Coefficient");
      const preview = [];
      suggester.renderSuggestion(suggestion, {addClass() {}, createSpan(o) { preview.push(o.text); }});
      assert.equal(preview[0], plain, shortcut);
      assert.equal(preview[2], latex, shortcut);
      suggester.selectSuggestion(suggestion, {});
      const commandSpace = /[A-Za-z]$/.test(latex) ? ' ' : '';
      assert.equal(value, prefix + (settingsOn && prefix.startsWith('$') ? latex + commandSpace : plain), shortcut);
      assert.equal(caret, value.length);
    }
  }
});

test('literal comparisons own their slash dropdown and replace only the shortcut on selection', async () => {
  const plugin = new Plugin();
  const config = {trigger:'/',slashEnabled:true,mergeEnabled:true,maxResults:8,latexInMath:true,recent:[],custom:[]};
  plugin.settings = config;
  plugin.remember = () => {};
  plugin.otherSuggests = () => { throw new Error('A comparison must not call another slash menu'); };
  const suggest = new SymbolSuggest(plugin);
  for (const [tokens, glyph, latex] of [[['<','<=','≤'],'≤','\\leq '],[['>','>=','≥'],'≥','\\geq ']]) {
    for (const token of tokens) for (const prefix of ['', 'Return is ', '$x ', '$']) for (const preferLatex of [false,true]) {
      config.latexInMath = preferLatex;
      let value = prefix + '/' + token + ' tail';
      let caret;
      const editor = {
        getLine:() => value,
        getRange:(a,b) => value.slice(a.ch,b.ch),
        replaceRange:(s,a,b) => { value=value.slice(0,a.ch)+s+value.slice(b.ch); },
        posToOffset:p=>p.ch, offsetToPos:ch=>({line:0,ch}),
        setCursor:p=>{caret=p.ch;},
      };
      const ctx = suggest.onTrigger({line:0,ch:prefix.length+1+token.length},editor,null);
      assert(ctx, 'Comparison trigger must open');
      assert.equal(ctx.query,token);
      assert.equal(ctx.start.ch,prefix.length);
      suggest.context = {...ctx,editor};
      const options=await suggest.getSuggestions(suggest.context);
      assert.equal(options.length,1);
      assert.equal(options[0].item.symbol,glyph);
      const displayed=[];
      suggest.renderSuggestion(options[0],{addClass(){},createSpan(o){displayed.push(o);}});
      assert.equal(displayed[0].text,glyph);
      suggest.selectSuggestion(options[0],{key:'Enter'});
      const inserted = prefix.startsWith('$') && preferLatex ? latex : glyph;
      assert.equal(value,prefix+inserted+' tail');
      assert.equal(caret,prefix.length+inserted.length);
    }
  }
});

test('comparison prefixes do not recognize paths, mixed punctuation or bare operators', () => {
  const {matchTrigger}=Plugin._test;
  for (const input of ['x<=','path/<=','https://example.test/<=','/<=x','/<<','/>==']) {
    assert.equal(matchTrigger(input,'/'),null,input);
  }
  assert.equal(matchTrigger('A !>=','!').query,'>=');
  assert.equal(matchTrigger(' /conditional probability','/').query,'conditional probability');
});

test('square root slash aliases select the existing root symbol with Enter in text or math', async () => {
  const plugin = new Plugin();
  plugin.settings = {trigger:'/',slashEnabled:true,mergeEnabled:true,symbolsFirst:false,maxResults:8,latexInMath:true,recent:[],custom:[]};
  plugin.remember = () => {};
  plugin.otherSuggests = () => { throw Error('An exact root shortcut must not open another menu'); };
  assert.equal(BUILTINS.filter(item => item.symbol === '√').length, 1);
  const suggest = new SymbolSuggest(plugin);
  for (const alias of ['sqrt', 'root', 'ROOT', '√']) for (const prefix of ['', 'A sentence ', '$', '$x + ']) for (const preferLatex of [false, true]) {
    let value = prefix + '/' + alias + ' tail', caret;
    plugin.settings.latexInMath = preferLatex;
    const editor = {
      getLine: () => value,
      getRange: (a, b) => value.slice(a.ch,b.ch),
      replaceRange: (s,a,b) => { value = value.slice(0,a.ch)+s+value.slice(b.ch); },
      posToOffset: p => p.ch, offsetToPos: ch => ({line:0,ch}),
      setCursor: p => { caret = p.ch; },
    };
    const ctx = suggest.onTrigger({line:0,ch:prefix.length+1+alias.length},editor,null);
    assert.ok(ctx, alias);
    assert.equal(ctx.start.ch,prefix.length);
    suggest.context = {...ctx,editor};
    const options = await suggest.getSuggestions(suggest.context);
    assert.equal(options.length,1);
    assert.equal(options[0].item.symbol,'√');
    suggest.selectSuggestion(options[0],{key:'Enter'});
    const inserted = prefix.startsWith('$') && preferLatex ? '\\sqrt{}' : '√';
    assert.equal(value,prefix+inserted+' tail');
    assert.equal(caret,prefix.length+inserted.length);
  }
  assert.equal(Plugin._test.matchTrigger('https://example.com/√','/'),null);
  assert.equal(Plugin._test.matchTrigger(' !√','!').query,'√');
});
