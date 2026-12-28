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
  window: {setInterval() { return 1; }},
  require(id) {
    if (id === 'obsidian') return { Plugin: Stub, EditorSuggest, Modal: Stub, PluginSettingTab: Stub };
    if (id === '@codemirror/state') return {StateField:{define: obj => obj}};
    if (id === '@codemirror/view') return {};
    throw Error(id);
  },
});
const Plugin = exportsObject.exports;
const { BUILTINS, SymbolSuggest, toLatex } = Plugin._test;
const defaults = () => ({trigger:'/',slashEnabled:true,mergeEnabled:false,maxResults:8,latexInMath:true,recent:[],custom:[]});
async function select(plugin, shortcut, name, plain, latex, prefix, preferLatex) {
  let value = prefix + '/' + shortcut, caret;
  const line = prefix.includes('\n') ? 1 : 0;
  const offset = line ? value.indexOf('\n')+1 : 0;
  const pos = p => p.line === 0 ? p.ch : offset + p.ch;
  const editor = {
    getLine: n => value.split('\n')[n],
    getRange: (a,b) => value.slice(pos(a),pos(b)),
    replaceRange: (s,a,b) => {value=value.slice(0,pos(a))+s+value.slice(pos(b));},
    posToOffset: pos, offsetToPos: n => ({line,ch:n-offset}), setCursor: p => {caret=pos(p);}
  };
  plugin.settings.latexInMath=preferLatex;
  const suggest=new SymbolSuggest(plugin);
  const ctx=suggest.onTrigger({line,ch:value.length-offset},editor,null);
  assert.ok(ctx,shortcut);
  suggest.context={...ctx,editor};
  const suggestions=await suggest.getSuggestions(suggest.context);
  const first=suggestions[0];
  assert.equal(first.item.name,name,shortcut);
  assert.equal(first.item.symbol,plain,shortcut);
  assert.equal(first.item.latex,latex,shortcut);
  suggest.selectSuggestion(first,{});
  const expected=preferLatex && prefix.startsWith('$') ? latex+(/[A-Za-z]$/.test(latex)?' ':'') : plain;
  assert.equal(value,prefix+expected,shortcut);
  assert.equal(caret,value.length,shortcut);
}
test('CFA Quant default catalogue preserves unique names and all new entries insert from the live slash handlers', async () => {
  const plugin=new Plugin();
  plugin.settings=defaults();
  plugin.remember=()=>{};
  const categories=['Statistics','Hypothesis tests','Distributions','Regression','Returns and TVM','Portfolio and risk','Simulation and data'];
  assert.equal(BUILTINS.length,574);
  assert.equal(new Set(BUILTINS.map(x=>x.name.toLowerCase())).size,BUILTINS.length);
  for (const item of BUILTINS.filter(x=>categories.includes(x.category))) {
    await select(plugin,item.name,item.name,item.symbol,item.latex,'',true);
    await select(plugin,item.name,item.name,item.symbol,item.latex,'$a + ',true);
  }
});
test('common CFA Quant shortcut aliases and Unicode/LaTeX pairs insert with inline, display, text and preference-off contexts',async()=>{
  const p=new Plugin();
  p.settings=defaults();p.remember=()=>{};
  const cases=[
    ['dbar','paired mean difference','d̄','\\bar{d}'],
    ['sdd','paired difference standard deviation','s_d','s_{d}'],
    ['mud','population paired mean difference','μ_d','\\mu_{d}'],
    ['h0','null hypothesis','H₀','H_{0}'],
    ['ha','alternative hypothesis','Hₐ','H_{a}'],
    ['phat','sample proportion','p̂','\\hat{p}'],
    ['zstat','z test statistic','z_stat','z_{\\mathrm{stat}}'],
    ['zcrit','z critical value','z_crit','z_{\\mathrm{crit}}'],
    ['tstat','t test statistic','t_stat','t_{\\mathrm{stat}}'],
    ['chisquare','chi squared statistic','χ²','\\chi^{2}'],
    ['fcrit','F critical value','F_crit','F_{\\mathrm{crit}}'],
    ['sxy','sample covariance','sₓᵧ','s_{xy}'],
    ['spearman','Spearman rank correlation','rₛ','r_{s}'],
    ['yhat','predicted dependent variable','ŷ','\\hat{y}'],
    ['b1','regression slope estimate','b₁','b_{1}'],
    ['betahat','estimated beta','β̂','\\hat{\\beta}'],
    ['rsquared','coefficient of determination','R²','R^{2}'],
    ['sse','error sum of squares','SSE','\\mathrm{SSE}'],
    ['seb1','standard error of slope','SE(b₁)','\\operatorname{SE}(b_{1})'],
    ['mse','mean square error','MSE','\\mathrm{MSE}'],
    ['present value','present value','PV','\\mathrm{PV}'],
    ['indexdivisor','index divisor','D_idx','D_{\\mathrm{idx}}'],
    ['sharpe','Sharpe ratio','SR','\\mathrm{SR}'],
    ['sigmap','portfolio standard deviation','σₚ','\\sigma_{p}'],
    ['covariancematrix','covariance matrix','Σ','\\boldsymbol{\\Sigma}'],
    ['riskaversion','risk aversion coefficient','A','A'],
    ['bootstrapmean','bootstrap sample mean','x̄*','\\bar{x}^{*}'],
    ['conditionalvariance','conditional variance','Var(X∣Y)','\\operatorname{Var}(X\\mid Y)']
  ];
  for(const [shortcut,name,plain,latex] of cases)for(const [prefix,prefer] of [['',true],['Sentence: ',true],['$a + ',true],['$$\na + ',true],['$a + ',false]])await select(p,shortcut,name,plain,latex,prefix,prefer);
});
test('upgrading older saved settings never replaces custom symbols, and new default entries appear immediately',async()=>{
  const p=new Plugin();
  const old={trigger:';;',latexInMath:false,custom:[
    {name:'paired mean difference',symbol:'my d',latex:'d',keywords:'my-custom',category:'Personal'},
    {name:'own formula',symbol:'mine',latex:'M',keywords:'mine',category:'Personal'}],
    recent:['own formula']};
  p.loadData=async()=>old;
  p.app={workspace:{onLayoutReady(){},on(){}},commands:{}};
  for(const api of ['registerEditorSuggest','addSettingTab','addCommand','addRibbonIcon','registerEditorExtension','registerEvent','registerInterval'])p[api]=()=>{};
  await p.onload();
  assert.equal(p.settings.trigger,';;');
  assert.equal(p.settings.latexInMath,false);
  assert.equal(p.settings.recent[0],'own formula');
  assert.equal(p.settings.custom.length,2);
  assert.equal(p.settings.custom[0].symbol,'my d');
  const match=p.allSymbols().filter(x=>x.name.toLowerCase()==='paired mean difference');
  assert.equal(match.length,1);assert.equal(match[0].symbol,'my d');
  assert.ok(p.allSymbols().some(x=>x.name==='null hypothesis'&&x.symbol==='H₀'));
  assert.ok(p.allSymbols().some(x=>x.name==='own formula'));
  assert.equal(old.custom.length,2);
});
test('marked CFA Quant variables convert from Unicode into valid LaTeX notation',()=>{
  assert.equal(toLatex('d̄+p̂+β̂+ŷ+R²+H₀',BUILTINS),'\\bar{d}+\\hat{p}+\\hat{\\beta}+\\hat{y}+R^2+H_{0}');
});
test('natural search ranks exact and compact aliases before unrelated prefixes, supports Unicode and optional backslash',async()=>{
  const p=new Plugin();p.settings=defaults();p.remember=()=>{};
  const checks=[
    ['beta','beta','β','\\beta'],
    ['standard deviation','population standard deviation','σ','\\sigma'],
    ['population mean','population mean','μ','\\mu'],
    ['CHI__SQUARED','chi squared statistic','χ²','\\chi^{2}'],
    ['x   bar','x bar','x̄','\\bar{x}'],
    ['hat','hat accent','x̂','\\hat{x}'],
    ['right-arrow','right arrow','→','\\rightarrow'],
    ['left arrow','left arrow','←','\\leftarrow'],
    ['\\alpha','alpha','α','\\alpha'],
    ['β','beta','β','\\beta'],
    ['χ²','chi squared statistic','χ²','\\chi^{2}'],
    ['H₀','null hypothesis','H₀','H_{0}'],
    ['HA','alternative hypothesis','Hₐ','H_{a}'],
    ['linear correlation','sample Pearson correlation','rₓᵧ','r_{xy}'],
    ['sample_stdev','sample standard deviation','s','s']
  ];
  for(const [q,name,plain,latex]of checks)await select(p,q,name,plain,latex,'$a + ',true);
  assert.equal(p.search('zzqq').length,0);
  assert.ok(p.search('sta devi').some(x=>x.name==='population standard deviation'));
  // These old prefixes must continue taking precedence over generic symbols.
  assert.equal(p.search('correlation')[0].name,'correlation coefficient');
  assert.equal(p.search('ncr')[0].name,'combinations');
  assert.equal(p.search('n choose k')[0].name,'Binomial Coefficient');
});
test('configurable trigger, repeated same-line shortcuts, boundaries and Unicode remain compatible',()=>{
  const {matchTrigger}=Plugin._test;
  assert.equal(matchTrigger('before /alpha /beta','/').query,'beta');
  assert.equal(matchTrigger('$$/chi squared','/').query,'chi squared');
  assert.equal(matchTrigger('/\\alpha','/').query,'\\alpha');
  assert.equal(matchTrigger('plain ;;beta',';;').query,'beta');
  assert.equal(matchTrigger('math \\beta','\\').query,'beta');
  assert.equal(matchTrigger('text /χ²','/').query,'χ²');
  for(const q of ['URL https://example.test/alpha','path/beta','/<=x','/<<','/>=='])assert.equal(matchTrigger(q,'/'),null,q);
});
test('linear regression lookup handles core CFA notation, model forms, assumptions and inference',async()=>{
  const p=new Plugin();p.settings=defaults();p.remember=()=>{};
  const cases=[
    ['regression','simple linear regression model','Yᵢ = β₀ + β₁Xᵢ + εᵢ','Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}'],
    ['linear regression','simple linear regression model','Yᵢ = β₀ + β₁Xᵢ + εᵢ','Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}'],
    ['fitted line','fitted regression equation','ŷᵢ = b₀ + b₁Xᵢ','\\hat{y}_{i}=b_{0}+b_{1}X_{i}'],
    ['residual formula','residual calculation','eᵢ = Yᵢ − ŷᵢ','e_{i}=Y_{i}-\\hat{y}_{i}'],
    ['sb0','intercept standard error subscript notation','s_b₀','s_{b_{0}}'],
    ['s_b1','slope standard error subscript notation','s_b₁','s_{b_{1}}'],
    ['tb0','intercept t statistic','t_b₀','t_{b_{0}}'],
    ['tb1','slope t statistic','t_b₁','t_{b_{1}}'],
    ['regressionfdf','simple regression F distribution','F(1,n−2)','F_{1,n-2}'],
    ['regression f statistic','F test statistic','F_stat','F_{\\mathrm{stat}}'],
    ['anova','analysis of variance','ANOVA','\\mathrm{ANOVA}'],
    ['anovaidentity','ANOVA sum of squares identity','SST = SSR + SSE','\\mathrm{SST}=\\mathrm{SSR}+\\mathrm{SSE}'],
    ['residual sum of squares','error sum of squares','SSE','\\mathrm{SSE}'],
    ['regression standard error','standard error of estimate','SEE','\\mathrm{SEE}'],
    ['regressionfratio','regression F ratio','F = MSR/MSE','F=\\frac{\\mathrm{MSR}}{\\mathrm{MSE}}'],
    ['r2formula','regression R squared identity','R² = SSR/SST','R^{2}=\\frac{\\mathrm{SSR}}{\\mathrm{SST}}'],
    ['seeformula','standard error of estimate formula','SEE = √(SSE/(n−2))','\\mathrm{SEE}=\\sqrt{\\frac{\\mathrm{SSE}}{n-2}}'],
    ['forecast','predicted response forecast','ŷ_f','\\hat{y}_{f}'],
    ['yhat_f','predicted response forecast','ŷ_f','\\hat{y}_{f}'],
    ['s_f','forecast standard error','s_f','s_{f}'],
    ['forecast interval','prediction interval','PI','\\mathrm{PI}'],
    ['forecastformula','regression forecast equation','ŷ_f = b₀ + b₁X_f','\\hat{y}_{f}=b_{0}+b_{1}X_{f}'],
    ['forecast interval formula','regression prediction interval formula','ŷ_f ± t_crit·s_f','\\hat{y}_{f}\\pm t_{\\mathrm{crit}}s_{f}'],
    ['slope confidence interval','regression coefficient confidence interval','bⱼ ± t_crit·SE(bⱼ)','b_{j}\\pm t_{\\mathrm{crit}}\\operatorname{SE}(b_{j})'],
    ['log linear','log-linear regression model','ln Yᵢ = β₀ + β₁Xᵢ + εᵢ','\\ln Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}'],
    ['linear-log','linear-log regression model','Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ','Y_{i}=\\beta_{0}+\\beta_{1}\\ln X_{i}+\\epsilon_{i}'],
    ['log log','log-log regression model','ln Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ','\\ln Y_{i}=\\beta_{0}+\\beta_{1}\\ln X_{i}+\\epsilon_{i}'],
    ['zero conditional mean','regression zero conditional error mean','E(εᵢ∣Xᵢ) = 0','\\mathbb{E}(\\epsilon_{i}\\mid X_{i})=0'],
    ['homoscedasticity','constant conditional error variance','Var(εᵢ∣Xᵢ) = σ_ε²','\\operatorname{Var}(\\epsilon_{i}\\mid X_{i})=\\sigma_{\\epsilon}^{2}'],
    ['no autocorrelation','uncorrelated regression errors','Cov(εᵢ,εⱼ) = 0, i ≠ j','\\operatorname{Cov}(\\epsilon_{i},\\epsilon_{j})=0,\\quad i\\ne j'],
    ['normal errors','normal regression error distribution','εᵢ ∼ N(0,σ_ε²)','\\epsilon_{i}\\sim\\mathcal{N}(0,\\sigma_{\\epsilon}^{2})'],
    ['market model','market model regression','Rᵢ = αᵢ + βᵢRₘ + εᵢ','R_{i}=\\alpha_{i}+\\beta_{i}R_{m}+\\epsilon_{i}'],
    ['capm regression','excess-return market regression','Rᵢ − R_f = αᵢ + βᵢ(Rₘ − R_f) + εᵢ','R_{i}-R_{f}=\\alpha_{i}+\\beta_{i}(R_{m}-R_{f})+\\epsilon_{i}'],
    ['capm','capital asset pricing model','CAPM','\\mathrm{CAPM}']
  ];
  assert.equal(BUILTINS.filter(i=>i.category==='Regression').length,139);
  for(const [q,name,plain,latex] of cases)for(const [prefix,prefer] of [['',true],['Sentence: ',true],['$a + ',true],['$$\na + ',true],['$a + ',false]]) await select(p,q,name,plain,latex,prefix,prefer);
  assert.ok(p.search('regression').some(i=>i.name==='regression slope estimate'));
  assert.ok(p.search('forecast').some(i=>i.name==='forecast standard error'));
});
test('custom regression snippets survive a 1.4.1 upgrade and override same-name defaults',()=>{
  const p=new Plugin();p.settings=defaults();
  const custom={name:'market model regression',symbol:'my market notation',latex:'M',keywords:'my market model',category:'Personal'};
  p.settings.custom=[custom];
  assert.equal(p.search('market model regression')[0],custom);
  assert.equal(p.allSymbols().filter(x=>x.name==='market model regression').length,1);
  assert.equal(p.settings.custom[0],custom);
});

test('source-audited regression entries: exact first alias inserts in all editor contexts', async()=>{
 const p=new Plugin();p.settings=defaults();p.remember=()=>{};
 const rows=[
  [
    "capitalxbar",
    "uppercase x bar",
    "X̄",
    "\\bar{X}"
  ],
  [
    "capitalybar",
    "uppercase y bar",
    "Ȳ",
    "\\bar{Y}"
  ],
  [
    "capitalyhati",
    "uppercase fitted observation",
    "Ŷᵢ",
    "\\hat{Y}_{i}"
  ],
  [
    "capitalyhatf",
    "uppercase response forecast",
    "Ŷ_f",
    "\\hat{Y}_{f}"
  ],
  [
    "eisquared",
    "squared regression residual",
    "eᵢ²",
    "e_{i}^{2}"
  ],
  [
    "sumifrom1ton",
    "regression bounded summation",
    "∑ᵢ₌₁ⁿ",
    "\\sum_{i=1}^{n}"
  ],
  [
    "sigmaxcomma",
    "CFA covariance X Y",
    "σ_X,Y",
    "\\sigma_{X,Y}"
  ],
  [
    "sigmaxsquared",
    "CFA variance of X",
    "σ_X²",
    "\\sigma_{X}^{2}"
  ],
  [
    "sxsquared",
    "sample predictor variance",
    "s_X²",
    "s_{X}^{2}"
  ],
  [
    "sesquared",
    "residual variance estimate",
    "sₑ²",
    "s_{e}^{2}"
  ],
  [
    "sfsquared",
    "forecast error variance",
    "s_f²",
    "s_{f}^{2}"
  ],
  [
    "sbhat0",
    "CFA intercept standard error",
    "s_b̂₀",
    "s_{\\hat{b}_{0}}"
  ],
  [
    "sbhat1",
    "CFA slope standard error",
    "s_b̂₁",
    "s_{\\hat{b}_{1}}"
  ],
  [
    "capitalb0",
    "hypothesized intercept value",
    "B₀",
    "B_{0}"
  ],
  [
    "capitalb1",
    "hypothesized slope value",
    "B₁",
    "B_{1}"
  ],
  [
    "epsilonvariant",
    "lunate epsilon",
    "ϵ",
    "\\epsilon"
  ],
  [
    "lunatesubiepsilon",
    "CFA epsilon error term",
    "ϵᵢ",
    "\\epsilon_{i}"
  ],
  [
    "epsiloni2",
    "squared regression error term",
    "ϵᵢ²",
    "\\epsilon_{i}^{2}"
  ],
  [
    "predictorcount",
    "number of predictors",
    "k",
    "k"
  ],
  [
    "dfregressiongeneral",
    "general regression residual degrees of freedom",
    "n−k−1",
    "n-k-1"
  ],
  [
    "correlationr",
    "Pearson r",
    "r",
    "r"
  ],
  [
    "pearsonrsquared",
    "squared sample correlation",
    "r²",
    "r^{2}"
  ],
  [
    "regressiontvariable",
    "regression t statistic variable",
    "t",
    "t"
  ],
  [
    "regressionfvariable",
    "regression F statistic variable",
    "F",
    "F"
  ],
  [
    "regressioncriticaltalphaover2",
    "two-sided regression t critical notation",
    "t_crit,α/2",
    "t_{\\mathrm{crit},\\alpha/2}"
  ],
  [
    "lnoperator",
    "natural log operator",
    "ln",
    "\\ln"
  ],
  [
    "deltayhat",
    "forecast log response change",
    "ΔŶ",
    "\\Delta\\hat{Y}"
  ],
  [
    "logresponsepercentchange",
    "log response percentage change",
    "e^(ΔŶ)−1",
    "e^{\\Delta\\hat{Y}}-1"
  ],
  [
    "dummyindicator",
    "CFA dummy indicator function",
    "I(A)",
    "I(A)"
  ],
  [
    "xfi",
    "indexed forecast predictor",
    "X_f,i",
    "X_{f,i}"
  ],
  [
    "rit",
    "asset return at time t",
    "r_i,t",
    "r_{i,t}"
  ],
  [
    "rmt",
    "market return at time t",
    "r_m,t",
    "r_{m,t}"
  ],
  [
    "rft",
    "risk free rate at time t",
    "r_f,t",
    "r_{f,t}"
  ],
  [
    "zit",
    "asset excess return at time t",
    "Z_i,t",
    "Z_{i,t}"
  ],
  [
    "zmt",
    "market excess return at time t",
    "Z_m,t",
    "Z_{m,t}"
  ],
  [
    "erit",
    "expected asset return at time t",
    "E[r_i,t]",
    "\\mathbb{E}[r_{i,t}]"
  ],
  [
    "ermt",
    "expected market return at time t",
    "E[r_m,t]",
    "\\mathbb{E}[r_{m,t}]"
  ],
  [
    "betahatvector",
    "estimated coefficient vector",
    "𝛃̂",
    "\\hat{\\boldsymbol{\\beta}}"
  ],
  [
    "yvector",
    "response vector",
    "𝐲",
    "\\mathbf{y}"
  ],
  [
    "yhatvector",
    "fitted response vector",
    "𝐲̂",
    "\\hat{\\mathbf{y}}"
  ],
  [
    "epsilonvector",
    "regression error vector",
    "𝛜",
    "\\boldsymbol{\\epsilon}"
  ],
  [
    "inversextx",
    "inverse regression crossproduct matrix",
    "(XᵀX)⁻¹",
    "(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}"
  ],
  [
    "subscriptn",
    "subscript n",
    "ₙ",
    "_{n}"
  ],
  [
    "subscriptt",
    "subscript t",
    "ₜ",
    "_{t}"
  ],
  [
    "subscriptk",
    "subscript k",
    "ₖ",
    "_{k}"
  ],
  [
    "subscripte",
    "subscript e",
    "ₑ",
    "_{e}"
  ],
  [
    "subscriptx",
    "subscript x",
    "ₓ",
    "_{x}"
  ],
  [
    "subscripty",
    "subscript y",
    "ᵧ",
    "_{y}"
  ],
  [
    "subscriptm",
    "subscript m",
    "ₘ",
    "_{m}"
  ],
  [
    "powernegativeone",
    "inverse superscript",
    "⁻¹",
    "^{-1}"
  ],
  [
    "subscriptf",
    "subscript f",
    "_{f}",
    "_{f}"
  ],
  [
    "subscriptit",
    "time indexed subscript",
    "_{i,t}",
    "_{i,t}"
  ],
  [
    "minus",
    "minus sign",
    "−",
    "-"
  ],
  [
    "equals",
    "mathematical equality sign",
    "=",
    "="
  ],
  [
    "epsilon1",
    "first regression error",
    "ϵ₁",
    "\\epsilon_{1}"
  ],
  [
    "epsilon2",
    "second regression error",
    "ϵ₂",
    "\\epsilon_{2}"
  ],
  [
    "epsilon3",
    "third regression error",
    "ϵ₃",
    "\\epsilon_{3}"
  ],
  [
    "epsilonn",
    "last regression error",
    "ϵₙ",
    "\\epsilon_{n}"
  ],
  [
    "cfainterceptformula",
    "CFA regression intercept equation",
    "b̂₀ = Ȳ − b̂₁X̄",
    "\\hat{b}_{0}=\\bar{Y}-\\hat{b}_{1}\\bar{X}"
  ],
  [
    "cfaslopeformula",
    "CFA regression slope equation",
    "b̂₁ = σ_X,Y/σ_X²",
    "\\hat{b}_{1}=\\frac{\\sigma_{X,Y}}{\\sigma_{X}^{2}}"
  ],
  [
    "cfafittedline",
    "CFA fitted regression equation",
    "Ŷᵢ = b̂₀ + b̂₁Xᵢ",
    "\\hat{Y}_{i}=\\hat{b}_{0}+\\hat{b}_{1}X_{i}"
  ],
  [
    "cfaforecastformula",
    "CFA forecast regression equation",
    "Ŷ_f = b̂₀ + b̂₁X_f",
    "\\hat{Y}_{f}=\\hat{b}_{0}+\\hat{b}_{1}X_{f}"
  ],
  [
    "residualsumzero",
    "OLS residual sum zero",
    "∑eᵢ = 0",
    "\\sum_{i=1}^{n}e_i=0"
  ],
  [
    "slopenullhypothesis",
    "regression slope null hypothesis",
    "H₀: b₁ = 0",
    "H_0:b_1=0"
  ],
  [
    "slopealternativehypothesis",
    "regression slope alternative hypothesis",
    "Hₐ: b₁ ≠ 0",
    "H_a:b_1\\ne0"
  ],
  [
    "ftsquared",
    "simple regression F t identity",
    "F = t²",
    "F=t^2"
  ],
  [
    "correlationsquaredidentity",
    "simple regression correlation squared identity",
    "r² = R²",
    "r^2=R^2"
  ],
  [
    "cfaseeformula",
    "CFA standard error of estimate identity",
    "s_e = √MSE",
    "s_e=\\sqrt{\\mathrm{MSE}}"
  ],
  [
    "capmreturnformula",
    "CAPM expected return equation",
    "E[r_i,t] = r_f,t + βᵢ(E[r_m,t]−r_f,t)",
    "\\mathbb{E}[r_{i,t}]=r_{f,t}+\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})"
  ],
  [
    "capmexcessformula",
    "CAPM excess expected return equation",
    "E[r_i,t]−r_f,t = βᵢ(E[r_m,t]−r_f,t)",
    "\\mathbb{E}[r_{i,t}]-r_{f,t}=\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})"
  ],
  [
    "cfaempiricalcapm",
    "CFA empirical excess return regression",
    "Z_i,t = b₀ + b₁Z_m,t + εᵢ",
    "Z_{i,t}=b_0+b_1Z_{m,t}+\\epsilon_i"
  ],
  [
    "matrixols",
    "matrix OLS coefficient estimator",
    "𝛃̂ = (XᵀX)⁻¹Xᵀ𝐲",
    "\\hat{\\boldsymbol{\\beta}}=(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}\\mathbf{X}^{\\mathsf{T}}\\mathbf{y}"
  ],
  [
    "capitalha",
    "uppercase alternative hypothesis",
    "H_A",
    "H_{A}"
  ],
  [
    "superscriptt",
    "transpose superscript",
    "ᵀ",
    "^{\\mathsf{T}}"
  ]
];
 for(const [q,name,sym,latex] of rows)for(const [prefix,prefer] of [['',true],['Sentence: ',true],['$a + ',true],['$$\na + ',true],['$a + ',false]])await select(p,q,name,sym,latex,prefix,prefer);
 const extra=[
  ['capital yhat','predicted uppercase dependent variable','Ŷ','\\hat{Y}'],
  ['capital xbar','uppercase x bar','X̄','\\bar{X}'],
  ['capital ybar','uppercase y bar','Ȳ','\\bar{Y}'],
  ['capital b1','hypothesized slope value','B₁','B_{1}'],
  ['y hat','predicted dependent variable','ŷ','\\hat{y}'],
  ['x bar','x bar','x̄','\\bar{x}'],
  ['y bar','y bar','ȳ','\\bar{y}'],
  ['indicator','event indicator','𝟙(A)','\\mathbf{1}_{A}'],
  ['regression','simple linear regression model','Yᵢ = β₀ + β₁Xᵢ + εᵢ','Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}'],
  ['B₁','hypothesized slope value','B₁','B_{1}'],
  ['Ŷ','predicted uppercase dependent variable','Ŷ','\\hat{Y}'],
  ['Ŷᵢ','uppercase fitted observation','Ŷᵢ','\\hat{Y}_{i}'],
  ['σ_X,Y','CFA covariance X Y','σ_X,Y','\\sigma_{X,Y}'],
  ['sf2','forecast error variance','s_f²','s_{f}^{2}']
 ];
 for(const [q,name,sym,latex] of extra)await select(p,q,name,sym,latex,'$a + ',true);
 assert.equal(p.search('ln')[0].name,'natural logarithm');
 assert.equal(p.search('equal')[0].name,'approximately');
 assert.equal(p.search('change')[0].name,'change in variable');
 assert.equal(toLatex('Ŷ + X̄ + Ȳ',BUILTINS),'\\hat{Y} + \\bar{X} + \\bar{Y}');
});
test('actual picker search and selection use CFA regression glyph and insert it in math',()=>{
 const {PickerModal}=Plugin._test;
 const p=new Plugin();p.settings=defaults();p.remember=()=>{};
 let value='$x + ',cursor=value.length,focused=false;
 const editor={getCursor:()=>({line:0,ch:cursor}),getRange:(a,b)=>value.slice(a.ch,b.ch),replaceRange:(s,a,b)=>{value=value.slice(0,a.ch)+s+value.slice(b.ch);},posToOffset:p=>p.ch,offsetToPos:ch=>({line:0,ch}),setCursor:p=>cursor=p.ch,focus:()=>focused=true};
 const picker=new PickerModal(p,editor);
 picker.close=()=>{};picker.input={value:'capital yhat',focus(){}};
 const element=()=>({children:[],empty(){this.children=[];},createEl(tag,attrs){const el={attrs,classList:{toggle(){}},scrollIntoView(){}};this.children.push(el);return el;}});
 picker.tabs=element();picker.grid=element();picker.hint={setText(){}};
 picker.draw();assert.equal(picker.items[0].name,'predicted uppercase dependent variable');
 assert.equal(picker.grid.children[0].attrs.text,'Ŷ');
 picker.grid.children[0].onclick();assert.equal(value,'$x + \\hat{Y}');assert.equal(focused,true);assert.equal(cursor,value.length);
});
