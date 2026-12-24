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
  assert.equal(BUILTINS.length,477);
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