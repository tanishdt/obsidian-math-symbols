# Math Symbols for Obsidian

**Type the name, pick the symbol, keep writing.** Start a line with `/therefore` and press Enter for **∴**. Use it inside a math block and the same shortcut inserts `\therefore` instead. Or add your own notation once and give it a shortcut you’ll remember.

Math Symbols gives you **574 built-in entries**, a **searchable symbol picker**, **custom symbols and snippets**, and tools to **turn a line or paragraph into a LaTeX equation**. It inserts notation and templates; it doesn’t calculate the answer.

- [Start here](#start-here)
- [Add your own symbols](#add-your-own-symbols)
- [Write and edit equations](#write-and-edit-equations)
- [Every built-in symbol](#every-built-in-symbol)
- [Commands and hotkeys](#commands-and-hotkeys)
- [Every setting](#every-setting)
- [Installation](#installation)
- [Troubleshooting and compatibility](#troubleshooting-and-compatibility)

## Latest release

[1.4.2](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.4.2)

Adds 74 notation entries after a page-by-page review of CFA Level I simple regression notation, including uppercase hats and bars, forecast variance, hatted standard errors, hypothesized coefficients, matrix notation, and time-indexed CAPM returns. Try `/capital yhat`, `/capital xbar`, `/sbhat1`, `/sf2`, `/capital b1`, and `/rit`. Existing lowercase shortcuts, custom symbols and prior catalogue entries are retained.

Previous: [1.4.1](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.4.1)

Added 23 distinct regression notation and model templates (500 built-ins total), plus search aliases for regression fit, ANOVA, inference, prediction, error assumptions, and market-model notation. Try `/linear regression`, `/fitted line`, `/sb1`, `/log linear`, `/linear log`, `/log log`, `/forecast interval formula`, and `/market model`. Existing shortcuts, custom symbols and insertion behavior are preserved.

Previous: [1.4.0](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.4.0)

Added 320 study-ready notation entries for financial returns, benchmarks and index calculations, time value of money, statistics, probability distributions and conditional expectations, hypothesis tests, portfolio risk and return, simulation, and regression/ANOVA. These are notation shortcuts, not a calculator or a reproduced curriculum. Try `/dbar`, `/h0`, `/ha`, `/zcrit`, `/phat`, `/yhat`, `/b1`, `/sse`, `/rsquared`, `/portfolio variance` or `/index divisor`. New defaults appear automatically on upgrade, and an existing custom entry with the same name takes precedence. Search now handles case, spacing, hyphens, underscores, Unicode glyphs and an optional LaTeX backslash in the query (`/\alpha`); exact matches and aliases rank before broader matches, and fuzzy matching is used only when there is no direct match.

Previous: [1.3.1](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.3.1)

Type `/n choose k` and choose **Binomial Coefficient** to insert `C(n,k)` in plain text or `\binom{n}{k}` inside math. The existing `/ncr` shortcut is unchanged.

Previous: [1.3.0](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.3.0)

Added 22 probability and counting entries. Try `/joint`, `/atmost`, `/poisson`, `/multichoose`, `/multinomial` or `/circularpermutation`. The original `/npr`, `/ncr` and `/factorial` still work. Symbols insert as readable text in a normal note, or as LaTeX inside math when enabled.

Previous: [1.2.2](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.2.2)

Type `/sqrt`, `/root` or `/√`, then press **Enter** to insert **√**. Inside math, the same shortcuts insert `\sqrt{}` when **Use LaTeX inside math** is on.

Type `/<=` or `/>=` after whitespace or at the start of a line, then press **Enter**. `/≤` and `/≥` also work. The dropdown inserts Unicode in ordinary text and LaTeX in math when that option is enabled. For probability notation and the existing `/xbar` and `/ybar` shortcuts, see [the quick start](#start-here).

## Start here

The screenshots below use the plugin’s own menus in a browser demo, not a personal vault.

1. **Type a shortcut in an editable note.** At the start of a line or after whitespace, type `/` and a name, keyword or LaTeX command name (without the backslash). Use ↑/↓ and Enter to choose, or click a result. The menu shows the glyph, its name and its LaTeX form. For example:

   | You type | In ordinary text | In math |
   |---|---|---|
   | `/therefore` | ∴ | `\therefore` |
   | `/xbar` | x̄ | `\bar{x}` |
   | `/ybar` | ȳ | `\bar{y}` |
   | `/<=` or `/≤` | ≤ | `\leq` |
   | `/>=` or `/≥` | ≥ | `\geq` |
   | `/conditional probability` | P(A∣B) | `\Pr(A\mid B)` |
   | `/ncr` | nCr | `\binom{n}{r}` |

   **Use LaTeX inside math** is on by default and applies inside inline `$...$` and display `$$...$$` math. Leave a space before the shortcut, including just after an opening math delimiter. If an entry has no LaTeX value, the plugin inserts its plain-text value. A slash in the middle of a word or URL won’t trigger the menu.

   ![Typing /conditional brings up conditional probability, conditional expectation, and the given symbol, with glyphs and LaTeX side by side](docs/screenshots/slash-probability.webp)

2. **Browse if you don’t know the name.** Click the sigma ribbon icon (**Math symbols**) or run **Math Symbols: Open symbol picker**. Use **All**, any category tab, or **Recent** to revisit up to 16 entries. Search spans all categories while the search box contains text. Hover to see the symbol’s name and LaTeX; use all four arrow keys to move through the grid, then Enter or click to choose. The picker inserts at the cursor (or replaces the selection) in an editable note. If it was opened without an editable note, it copies the plain-text symbol to the clipboard.

   ![Math Symbols picker with the Greek tab open, alpha selected, and category tabs and Add symbol visible](docs/screenshots/symbol-picker.webp)

3. **Keep your own notation.** Add a custom entry for a symbol, a recurring expression, or a whole short text snippet. It becomes searchable in the same dropdown and picker as the built-ins. [See the example below](#add-your-own-symbols).

## Add your own symbols

**Math Symbols is the plugin that lets you add, edit and delete your own entries.** For example, create a shortcut for a stylized portfolio return:

1. Open the picker and choose **+ Add symbol**, go to **Settings → Math Symbols → Your symbols → Add symbol**, or run **Math Symbols: Add a new symbol** from the command palette.
2. Fill in the fields below and click **Save**.

   | Field | Required? | Example | What it does |
   |---|---|---|---|
   | **Symbol** | Yes | ℛ | Text to insert in a regular note. This can be one glyph or several characters. |
   | **Name** | Yes | Portfolio return | The name you search for. It must be unique, ignoring capitalization. |
   | **LaTeX** | No | `\mathcal{R}` | What to insert inside math when LaTeX insertion is enabled. |
   | **Keywords** | No | `portfolio return script-r` | Space-separated search words. |
   | **Category** | No | My Finance | The picker tab. Leave it blank for **Custom**, or reuse a built-in category. |

   ![Custom Portfolio return symbol editor with the script R glyph, LaTeX, search keywords, category and Save button](docs/screenshots/custom-symbol-editor.webp)

3. Type `/portfolio return` and choose **Portfolio return**. You get **ℛ** in text, or `\mathcal{R}` inside math. Use letters, numbers, spaces, underscores or hyphens in the shortcut name if you want to type it after the slash.
4. Return to **Your symbols** to **Edit** or **Delete** an entry. That changes the shortcut, not the text you’ve already inserted in existing notes. The built-in entries stay unchanged.

> For frequently typed notation, use a memorable name and short keywords. For example, `wavg` can be a keyword for a custom **Weighted average** entry.

## Write and edit equations

**Type `E = mc^2 /equation` and press Enter.** The current line becomes:

```latex
$$
E = mc^2
$$
```

| To do this | Use this |
|---|---|
| Start a blank display equation | Type `/equation` on an empty line. The caret lands inside the new block. |
| Convert the current line | Type `/equation` after your expression, or run **Math Symbols: Convert line or selection to equation**. |
| Convert selected lines | Highlight the lines and run **Math Symbols: Convert line or selection to equation**. |
| Convert a paragraph | Type `/equation block` or run **Math Symbols: Convert paragraph to equation**. A multiline result uses an `aligned` block, aligning on the first `=` per line. |
| Start inline math in a Markdown table | Use `/equation` in the row. It inserts two dollar signs with the caret between them instead of creating a display block. |
| Create and open in one step | Click the **↗** beside the equation item in the slash dropdown. |
| Edit an existing display equation | Put the caret inside its `$$...$$` block and click **↗** above it, or run **Math Symbols: Open equation in popup editor**. |

When converting a line or selection, recognized glyphs such as **∴**, **≈**, **α**, **x̄** and **ȳ** are converted to LaTeX. The converter recognizes single Unicode symbols and marked Latin/Greek letters (for example x̄, d̄, p̂ and β̂); it isn’t a general converter for pasted, multi-character expressions. For those, use the shortcut directly inside math.

### Equation editor popup

Type LaTeX with a **live rendered preview**. The buttons below insert templates at the selection; the `▯` marks where the caret lands, or where your selected text goes. It isn’t inserted as a literal character. **Save** or **Ctrl/⌘ + Enter** applies the edit; **Esc** closes without saving. If the note has changed at the equation’s original location while you were editing, the popup copies your LaTeX to the clipboard rather than overwriting the changed text.

| Button | Inserts | Use |
|---|---|---|
| `a/b` | `\frac{▯}{}` | Fraction |
| √ | `\sqrt{▯}` | Square root |
| xⁿ | `^{▯}` | Superscript |
| xₙ | `_{▯}` | Subscript |
| ∑ | `\sum_{▯}^{}` | Sum with bounds |
| ∫ | `\int_{▯}^{}` | Integral with bounds |
| lim | `\lim_{▯ \to }` | Limit |
| ( ) | `\left( ▯ \right)` | Scalable parentheses |
| matrix | `\begin{bmatrix} ▯ &  \\  &  \end{bmatrix}` | Bracketed matrix |
| aligned | `\begin{aligned}`, new line `▯ &=`, new line `\end{aligned}` | Aligned equations |
| ≈ | `\approx` | Approximately equal |
| ∴ | `\therefore` | Therefore |
| Δ | `\Delta` | Uppercase delta |

## Every built-in symbol

Open a category for **every shipped entry**. Type the exact name in the first column to find that entry in the slash dropdown. The last column shows additional indexed search words; broad searches can match more than one entry. The LaTeX column shows the literal notation inserted inside math when enabled (the editor may add a separating space).

**Topics:** Logic · Relations · Operators · Sets · Greek · Arrows · Geometry · Fractions and powers · Statistics · Probability · Finance · Hypothesis tests · Distributions · Regression · Returns and TVM · Portfolio and risk · Simulation and data

<details>
<summary><strong>Logic</strong> (12)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/therefore` | `∴` | `\therefore` | `hence`, `so` |
| `/because` | `∵` | `\because` | `since` |
| `/implies` | `⇒` | `\Rightarrow` | `then` |
| `/if and only if` | `⇔` | `\Leftrightarrow` | `iff`, `equivalent` |
| `/not` | `¬` | `\neg` | `negation` |
| `/and` | `∧` | `\land` | `conjunction` |
| `/or` | `∨` | `\lor` | `disjunction` |
| `/xor` | `⊕` | `\oplus` | `exclusive` |
| `/for all` | `∀` | `\forall` | `forall`, `every` |
| `/there exists` | `∃` | `\exists` | `exist` |
| `/does not exist` | `∄` | `\nexists` | — |
| `/end of proof` | `∎` | `\blacksquare` | `qed` |

</details>

<details>
<summary><strong>Relations</strong> (11)</summary>

**Quick comparisons:** Type `/<=` or `/>=` and press **Enter** to insert **≤** or **≥**. Inside math, the existing LaTeX preference still applies.

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/approximately` | `≈` | `\approx` | `approx`, `almost`, `equal` |
| `/not equal` | `≠` | `\neq` | `unequal` |
| `/identical` | `≡` | `\equiv` | `congruent`, `equivalent` |
| `/congruent` | `≅` | `\cong` | `isomorphic` |
| `/similar` | `∼` | `\sim` | `tilde` |
| `/proportional` | `∝` | `\propto` | `varies` |
| `/less than or equal` | `≤` | `\leq` | `lte`, `<=` |
| `/greater than or equal` | `≥` | `\geq` | `gte`, `>=` |
| `/much less than` | `≪` | `\ll` | — |
| `/much greater than` | `≫` | `\gg` | — |
| `/defined as` | `≜` | `\triangleq` | `definition` |

</details>

<details>
<summary><strong>Operators</strong> (21)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/plus minus` | `±` | `\pm` | — |
| `/minus plus` | `∓` | `\mp` | — |
| `/times` | `×` | `\times` | `multiply`, `cross` |
| `/divide` | `÷` | `\div` | `division` |
| `/dot` | `·` | `\cdot` | `multiply` |
| `/square root` | `√` | `\sqrt{}` | `sqrt`, `root`, `radical` |
| `/cube root` | `∛` | `\sqrt[3]{}` | — |
| `/summation` | `∑` | `\sum` | `sum`, `sigma` |
| `/product` | `∏` | `\prod` | — |
| `/integral` | `∫` | `\int` | `integration` |
| `/double integral` | `∬` | `\iint` | — |
| `/contour integral` | `∮` | `\oint` | — |
| `/partial derivative` | `∂` | `\partial` | — |
| `/nabla` | `∇` | `\nabla` | `del`, `gradient` |
| `/infinity` | `∞` | `\infty` | `infinite` |
| `/degree` | `°` | `^\circ` | — |
| `/prime` | `′` | `'` | `derivative` |
| `/per mille` | `‰` | `\permil` | `thousand` |
| `/percent` | `%` | `\%` | — |
| `/absolute value` | <code>&#124;x&#124;</code> | `\lvert x \rvert` | `modulus` |
| `/compose` | `∘` | `\circ` | `composition` |

</details>

<details>
<summary><strong>Sets</strong> (15)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/element of` | `∈` | `\in` | `belongs` |
| `/not element of` | `∉` | `\notin` | — |
| `/proper subset` | `⊂` | `\subset` | — |
| `/subset or equal` | `⊆` | `\subseteq` | — |
| `/superset` | `⊃` | `\supset` | — |
| `/superset or equal` | `⊇` | `\supseteq` | — |
| `/union` | `∪` | `\cup` | `eventunion` |
| `/intersection` | `∩` | `\cap` | `eventintersection` |
| `/empty set` | `∅` | `\emptyset` | `null`, `impossibleevent` |
| `/set difference` | `∖` | `\setminus` | — |
| `/natural numbers` | `ℕ` | `\mathbb{N}` | — |
| `/integers` | `ℤ` | `\mathbb{Z}` | — |
| `/rationals` | `ℚ` | `\mathbb{Q}` | — |
| `/real numbers` | `ℝ` | `\mathbb{R}` | — |
| `/complex numbers` | `ℂ` | `\mathbb{C}` | — |

</details>

<details>
<summary><strong>Greek</strong> (28)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/alpha` | `α` | `\alpha` | — |
| `/beta` | `β` | `\beta` | — |
| `/gamma` | `γ` | `\gamma` | — |
| `/delta small` | `δ` | `\delta` | — |
| `/delta` | `Δ` | `\Delta` | `change`, `capital` |
| `/epsilon` | `ε` | `\epsilon` | — |
| `/zeta` | `ζ` | `\zeta` | — |
| `/eta` | `η` | `\eta` | — |
| `/theta` | `θ` | `\theta` | — |
| `/theta capital` | `Θ` | `\Theta` | — |
| `/kappa` | `κ` | `\kappa` | — |
| `/lambda` | `λ` | `\lambda` | — |
| `/lambda capital` | `Λ` | `\Lambda` | — |
| `/mu` | `μ` | `\mu` | `mean`, `micro` |
| `/nu` | `ν` | `\nu` | — |
| `/xi` | `ξ` | `\xi` | — |
| `/pi` | `π` | `\pi` | — |
| `/pi capital` | `Π` | `\Pi` | — |
| `/rho` | `ρ` | `\rho` | `correlation` |
| `/sigma small` | `σ` | `\sigma` | `standard`, `deviation` |
| `/sigma capital` | `Σ` | `\Sigma` | — |
| `/tau` | `τ` | `\tau` | — |
| `/phi` | `φ` | `\phi` | — |
| `/phi capital` | `Φ` | `\Phi` | — |
| `/chi` | `χ` | `\chi` | — |
| `/psi` | `ψ` | `\psi` | — |
| `/omega small` | `ω` | `\omega` | `outcome` |
| `/omega` | `Ω` | `\Omega` | `ohm`, `capital`, `sample`, `samplespace` |

</details>

<details>
<summary><strong>Arrows</strong> (8)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/right arrow` | `→` | `\rightarrow` | `to` |
| `/left arrow` | `←` | `\leftarrow` | — |
| `/left right arrow` | `↔` | `\leftrightarrow` | — |
| `/up arrow` | `↑` | `\uparrow` | `increase` |
| `/down arrow` | `↓` | `\downarrow` | `decrease` |
| `/maps to` | `↦` | `\mapsto` | — |
| `/long right arrow` | `⟶` | `\longrightarrow` | — |
| `/implied by` | `⇐` | `\Leftarrow` | — |

</details>

<details>
<summary><strong>Geometry</strong> (5)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/angle` | `∠` | `\angle` | — |
| `/perpendicular` | `⊥` | `\perp` | `orthogonal` |
| `/parallel` | `∥` | `\parallel` | — |
| `/triangle` | `△` | `\triangle` | — |
| `/square` | `□` | `\square` | — |

</details>

<details>
<summary><strong>Fractions and powers</strong> (9)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/one half` | `½` | `\frac{1}{2}` | — |
| `/one third` | `⅓` | `\frac{1}{3}` | — |
| `/one quarter` | `¼` | `\frac{1}{4}` | — |
| `/three quarters` | `¾` | `\frac{3}{4}` | — |
| `/squared` | `²` | `^2` | `superscript` |
| `/cubed` | `³` | `^3` | `superscript` |
| `/power n` | `ⁿ` | `^n` | `superscript` |
| `/subscript one` | `₁` | `_1` | — |
| `/subscript two` | `₂` | `_2` | — |

</details>

<details>
<summary><strong>Statistics</strong> (46)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/x bar` | `x̄` | `\bar{x}` | `xbar`, `x-bar`, `sample`, `mean`, `average`, `meanx`, `xwithbar`, `xbarlowercase` |
| `/y bar` | `ȳ` | `\bar{y}` | `ybar`, `y-bar`, `sample`, `mean`, `average`, `meany`, `ywithbar`, `ybarlowercase` |
| `/hypothesized population mean` | `μ₀` | `\mu_{0}` | `mu0`, `nullmean` |
| `/population mean one` | `μ₁` | `\mu_{1}` | `mu1`, `mean1`, `firstmean` |
| `/population mean two` | `μ₂` | `\mu_{2}` | `mu2`, `mean2`, `secondmean` |
| `/sample standard deviation` | `s` | `s` | `samplestdev`, `samplestandarddeviation` |
| `/sample variance` | `s²` | `s^{2}` | `samplevariance`, `s2` |
| `/population variance` | `σ²` | `\sigma^{2}` | `populationvariance`, `sigmasquared` |
| `/sample size` | `n` | `n` | `samplecount`, `numberofobservations` |
| `/population size` | `N` | `N` | `populationcount` |
| `/observation x sub i` | `xᵢ` | `x_{i}` | `xi`, `x-i`, `ithx` |
| `/observation y sub i` | `yᵢ` | `y_{i}` | `yi`, `y-i`, `ithy` |
| `/median x` | `x̃` | `\tilde{x}` | `xmedian`, `median` |
| `/order statistic` | `x₍ₖ₎` | `x_{(k)}` | `orderstatistic`, `kthobservation` |
| `/first quartile` | `Q₁` | `Q_{1}` | `q1`, `lowerquartile` |
| `/second quartile` | `Q₂` | `Q_{2}` | `q2`, `medianquartile` |
| `/third quartile` | `Q₃` | `Q_{3}` | `q3`, `upperquartile` |
| `/interquartile range` | `IQR` | `\mathrm{IQR}` | `iqr` |
| `/percentile k` | `Pₖ` | `P_{k}` | `percentile`, `kthpercentile` |
| `/mean absolute deviation` | `MAD` | `\mathrm{MAD}` | `mad` |
| `/coefficient of variation` | `CV` | `\mathrm{CV}` | `cv` |
| `/target downside deviation` | `s_T` | `s_{T}` | `targetsemideviation`, `downsidesd`, `downsidevolatility` |
| `/sample covariance` | `sₓᵧ` | `s_{xy}` | `sxy`, `samplecov`, `regressioncovariance` |
| `/sample Pearson correlation` | `rₓᵧ` | `r_{xy}` | `rxy`, `pearson`, `linearcorrelation`, `linearassociation`, `regressioncorrelation` |
| `/Spearman rank correlation` | `rₛ` | `r_{s}` | `rs`, `spearman`, `rankcorrelation` |
| `/population correlation` | `ρₓᵧ` | `\rho_{xy}` | `rhoxy`, `populationcorrelation` |
| `/population covariance` | `σₓᵧ` | `\sigma_{xy}` | `sigmaxy`, `populationcovariance` |
| `/observation weight` | `wᵢ` | `w_{i}` | `wi`, `weight`, `ithweight` |
| `/arithmetic mean` | `x̄ₐ` | `\bar{x}_{A}` | `arithmeticmean` |
| `/geometric mean` | `x̄_G` | `\bar{x}_{G}` | `geometricmean` |
| `/harmonic mean` | `x̄ₕ` | `\bar{x}_{H}` | `harmonicmean` |
| `/weighted mean` | `x̄w` | `\bar{x}_{w}` | `weightedmean` |
| `/first sample mean` | `x̄₁` | `\bar{x}_{1}` | `xbar1`, `meanone` |
| `/second sample mean` | `x̄₂` | `\bar{x}_{2}` | `xbar2`, `meantwo` |
| `/first sample variance` | `s₁²` | `s_{1}^{2}` | `s1squared`, `varianceone` |
| `/second sample variance` | `s₂²` | `s_{2}^{2}` | `s2squared`, `variancetwo` |
| `/natural logarithm` | `ln(x)` | `\ln(x)` | `ln`, `natural`, `loge` |
| `/logarithm` | `log(x)` | `\log(x)` | `log`, `logarithm` |
| `/exponential function` | `eˣ` | `e^{x}` | `exponential`, `exponent` |
| `/skewness` | `skew` | `\operatorname{Skew}` | `skewness` |
| `/kurtosis` | `kurt` | `\operatorname{Kurt}` | `kurtosis` |
| `/excess kurtosis` | `excess kurt` | `\operatorname{Kurt}-3` | `excesskurtosis` |
| `/population mean` | `μ` | `\mu` | `populationmean`, `popmean` |
| `/population standard deviation` | `σ` | `\sigma` | `populationstandarddeviation`, `standarddeviation`, `popstdev`, `sigma` |
| `/hat accent` | `x̂` | `\hat{x}` | `hat`, `circumflex`, `accent`, `estimated` |
| `/bar accent` | `x̄` | `\bar{x}` | `bar`, `overbar`, `meanaccent` |

</details>

<details>
<summary><strong>Probability</strong> (41)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/probability` | `P(A)` | `\Pr(A)` | `event`, `chance`, `probability`, `notation` |
| `/conditional probability` | `P(A∣B)` | `\Pr(A\mid B)` | `conditional`, `given`, `pconditional` |
| `/given` | `∣` | `\mid` | `condition`, `conditioning`, `conditionalbar` |
| `/event complement` | `Aᶜ` | `A^{\mathrm{c}}` | `complement`, `not`, `inverseevent` |
| `/independent events` | `A ⫫ B` | `A\perp\!\!\perp B` | `independence`, `independent`, `mutuallyindependent` |
| `/event indicator` | `𝟙(A)` | `\mathbf{1}_{A}` | `indicator`, `eventindicator`, `indicatorfunction` |
| `/expectation` | `𝔼[X]` | `\mathbb{E}[X]` | `mean`, `expectedvalue`, `expected`, `value` |
| `/conditional expectation` | `𝔼[X∣Y]` | `\mathbb{E}[X\mid Y]` | `conditionalexpectation`, `conditionalmean` |
| `/variance` | `Var(X)` | `\operatorname{Var}(X)` | `var`, `dispersion` |
| `/covariance` | `Cov(X,Y)` | `\operatorname{Cov}(X,Y)` | `cov`, `comovement` |
| `/probability mass function` | `p(x)` | `p(x)` | `pmf`, `discrete`, `mass` |
| `/probability density function` | `f(x)` | `f(x)` | `pdf`, `continuous`, `density` |
| `/cumulative distribution function` | `F(x)` | `F(x)` | `cdf`, `cumulative`, `distribution` |
| `/normal distribution` | `X ∼ 𝒩(μ,σ²)` | `X\sim\mathcal{N}(\mu,\sigma^{2})` | `normal`, `gaussian`, `distribution` |
| `/binomial distribution` | `X ∼ Bin(n,p)` | `X\sim\operatorname{Bin}(n,p)` | `binomial`, `bernoullitrials`, `distribution` |
| `/combinations` | `nCr` | `\binom{n}{r}` | `choose`, `combination`, `ncr`, `binomialcoefficient` |
| `/n choose k` | `C(n,k)` | `\binom{n}{k}` | `nchoosek`, `choosek` |
| `/permutations` | `nPr` | `{}_{n}P_{r}` | `permutation`, `arrange`, `npr` |
| `/factorial` | `n!` | `n!` | `factorial`, `counting`, `factorialnotation` |
| `/probability of complement` | `P(Aᶜ)` | `\Pr(A^{\mathrm{c}})` | `pcomplement`, `complementrule` |
| `/joint probability` | `P(A∩B)` | `\Pr(A\cap B)` | `joint`, `both`, `pand`, `intersectionprobability` |
| `/union probability` | `P(A∪B)` | `\Pr(A\cup B)` | `unionprob`, `por`, `either` |
| `/mutually exclusive events` | `P(A∩B) = 0` | `\Pr(A\cap B)=0` | `disjoint`, `exclusive`, `impossibleintersection` |
| `/independence condition` | `P(A∩B) = P(A)P(B)` | `\Pr(A\cap B)=\Pr(A)\Pr(B)` | `independencerule`, `independentproduct` |
| `/exact probability` | `P(X = x)` | `\Pr(X=x)` | `pointprobability`, `discreteexact` |
| `/at or below probability` | `P(X ≤ x)` | `\Pr(X\leq x)` | `atmost`, `lefttail`, `lowerprobability`, `cumulativeprobability` |
| `/at or above probability` | `P(X ≥ x)` | `\Pr(X\geq x)` | `atleast`, `righttail`, `upperprobability` |
| `/interval probability` | `P(a ≤ X ≤ b)` | `\Pr(a\leq X\leq b)` | `between`, `probabilityrange` |
| `/Poisson distribution` | `X ∼ Poi(λ)` | `X\sim\operatorname{Poi}(\lambda)` | `poisson`, `countdistribution` |
| `/Bernoulli distribution` | `X ∼ Bern(p)` | `X\sim\operatorname{Bern}(p)` | `bernoulli`, `binarytrial` |
| `/uniform distribution` | `X ∼ U(a,b)` | `X\sim\operatorname{U}(a,b)` | `uniform`, `continuousuniform` |
| `/standard normal distribution` | `Z ∼ N(0,1)` | `Z\sim\mathcal{N}(0,1)` | `standardnormal`, `zdistribution` |
| `/lognormal distribution` | `X ∼ Lognormal(μ,σ²)` | `X\sim\operatorname{Lognormal}(\mu,\sigma^{2})` | `lognormal`, `lognormaldistribution` |
| `/standard normal CDF` | `Φ(z)` | `\Phi(z)` | `normalcdf`, `ztable` |
| `/standard normal PDF` | `φ(z)` | `\phi(z)` | `normalpdf`, `zdensity` |
| `/correlation coefficient` | `ρ(X,Y)` | `\rho(X,Y)` | `correlation`, `rho`, `xycorrelation` |
| `/event cardinality` | `#A` | `\lvert A\rvert` | `cardinality`, `countoutcomes`, `eventcount` |
| `/ordered selections with repetition` | `nʳ` | `n^{r}` | `orderedrepeat`, `repetitionpermutation`, `withreplacementpermutation` |
| `/combinations with repetition` | `C(n+r−1,r)` | `\binom{n+r-1}{r}` | `multichoose`, `starsandbars`, `combinationwithrepetition`, `nchr` |
| `/multinomial coefficient` | `n!/(n₁!⋯nₖ!)` | `\frac{n!}{n_{1}!\cdots n_{k}!}` | `multinomial`, `repeateditems`, `distinguishablepermutations` |
| `/circular permutations` | `(n−1)!` | `\left(n-1\right)!` | `circularpermutation`, `roundtable`, `rotations` |

</details>

<details>
<summary><strong>Finance</strong> (5)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/rupee` | `₹` | `\text{₹}` | `inr` |
| `/dollar` | `$` | `\$` | `usd` |
| `/euro` | `€` | `\text{€}` | `eur` |
| `/pound` | `£` | `\pounds` | `gbp` |
| `/yen` | `¥` | `\yen` | `jpy`, `yuan` |

</details>

<details>
<summary><strong>Hypothesis tests</strong> (59)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/null hypothesis` | `H₀` | `H_{0}` | `h0`, `h-zero`, `nullhypothesis` |
| `/alternative hypothesis` | `Hₐ` | `H_{a}` | `ha`, `h1`, `alternativehypothesis` |
| `/alternative hypothesis one` | `H₁` | `H_{1}` | `hone`, `alternative1` |
| `/significance level` | `α` | `\alpha` | `significance`, `typeone`, `typei` |
| `/Type II error probability` | `β` | `\beta` | `typeii`, `typetwo` |
| `/statistical power` | `1−β` | `1-\beta` | `power`, `testpower` |
| `/p value` | `p-value` | `p\text{-value}` | `pvalue`, `significancep` |
| `/confidence interval` | `CI` | `\mathrm{CI}` | `ci`, `confidenceinterval` |
| `/confidence level` | `1−α` | `1-\alpha` | `confidencelevel`, `confidencecoefficient` |
| `/standard error` | `SE` | `\mathrm{SE}` | `se`, `standarderror` |
| `/standard error of sample mean` | `SE(x̄)` | `\operatorname{SE}(\bar{x})` | `sexbar`, `meanstandarderror` |
| `/standard error of sample proportion` | `SE(p̂)` | `\operatorname{SE}(\hat{p})` | `sephat`, `proportionstandarderror` |
| `/degrees of freedom` | `df` | `\mathrm{df}` | `df`, `dof`, `degreesfreedom` |
| `/single sample degrees of freedom` | `n−1` | `n-1` | `dfonesample`, `totaldf`, `anovatotaldf` |
| `/pooled degrees of freedom` | `n₁+n₂−2` | `n_{1}+n_{2}-2` | `dfpooled` |
| `/first sample size` | `n₁` | `n_{1}` | `n1`, `firstsample` |
| `/second sample size` | `n₂` | `n_{2}` | `n2`, `secondsample` |
| `/paired difference` | `dᵢ` | `d_{i}` | `di`, `pairedobservation`, `difference` |
| `/paired mean difference` | `d̄` | `\bar{d}` | `dbar`, `pairedmean`, `meandifference` |
| `/population paired mean difference` | `μ_d` | `\mu_{d}` | `mud`, `populationdifference` |
| `/paired difference standard deviation` | `s_d` | `s_{d}` | `sd-d`, `sdd`, `pairedstdev` |
| `/paired difference variance` | `s_d²` | `s_{d}^{2}` | `sdvariance`, `sd-squared` |
| `/standard error of paired differences` | `SE(d̄)` | `\operatorname{SE}(\bar{d})` | `sedbar`, `pairedse` |
| `/hypothesized difference` | `d₀` | `d_{0}` | `d0`, `nulldifference` |
| `/pooled sample variance` | `sₚ²` | `s_{p}^{2}` | `sp2`, `pooledvariance` |
| `/pooled standard deviation` | `sₚ` | `s_{p}` | `sp`, `pooledstdev` |
| `/sample proportion` | `p̂` | `\hat{p}` | `phat`, `sampleproportion` |
| `/hypothesized proportion` | `p₀` | `p_{0}` | `p0`, `nullproportion` |
| `/first sample proportion` | `p̂₁` | `\hat{p}_{1}` | `phat1`, `proportionone` |
| `/second sample proportion` | `p̂₂` | `\hat{p}_{2}` | `phat2`, `proportiontwo` |
| `/pooled proportion` | `p̂ₚ` | `\hat{p}_{p}` | `phatp`, `pooledproportion` |
| `/z test statistic` | `z_stat` | `z_{\mathrm{stat}}` | `zstat`, `zscore`, `z-stat` |
| `/z critical value` | `z_crit` | `z_{\mathrm{crit}}` | `zcrit`, `z-critical` |
| `/one sided z critical value` | `z_(1−α)` | `z_{1-\alpha}` | `zonecritical`, `criticalz` |
| `/two sided z critical value` | `z_(1−α/2)` | `z_{1-\alpha/2}` | `ztwocritical` |
| `/t test statistic` | `t_stat` | `t_{\mathrm{stat}}` | `tstat`, `t-score`, `t-stat`, `regressionttest`, `regressiontstatistic` |
| `/t critical value` | `t_crit` | `t_{\mathrm{crit}}` | `tcrit`, `t-critical`, `regressiontcritical`, `slopecriticalt` |
| `/one sided t critical value` | `t_(1−α,df)` | `t_{1-\alpha,\mathrm{df}}` | `tonecritical` |
| `/two sided t critical value` | `t_(1−α/2,df)` | `t_{1-\alpha/2,\mathrm{df}}` | `ttwocritical` |
| `/chi squared statistic` | `χ²` | `\chi^{2}` | `chisquared`, `chisquare`, `chi-square` |
| `/chi squared critical value` | `χ²_crit` | `\chi^{2}_{\mathrm{crit}}` | `chi2crit`, `chisquarecritical` |
| `/F test statistic` | `F_stat` | `F_{\mathrm{stat}}` | `fstat`, `f-test`, `regressionftest`, `regressionfstatistic`, `anovafstatistic` |
| `/F critical value` | `F_crit` | `F_{\mathrm{crit}}` | `fcrit`, `fcritical`, `regressionfcritical`, `anovafcritical` |
| `/observed frequency` | `Oᵢ` | `O_{i}` | `oi`, `observedcount` |
| `/expected frequency` | `Eᵢ` | `E_{i}` | `ei`, `expectedcount` |
| `/rank i` | `Rᵢ` | `R_{i}` | `ri`, `rankstatistic` |
| `/squared rank difference` | `dᵢ²` | `d_{i}^{2}` | `di2`, `rankdifference` |
| `/Wilcoxon statistic` | `W` | `W` | `wilcoxon`, `signedrank` |
| `/Mann Whitney statistic` | `U` | `U` | `mannwhitney`, `ranksum` |
| `/parameter estimate` | `θ̂` | `\hat{\theta}` | `thetahat`, `estimator` |
| `/hypothesized parameter` | `θ₀` | `\theta_{0}` | `theta0`, `nullparameter` |
| `/margin of error` | `ME` | `\mathrm{ME}` | `marginoferror` |
| `/observed contingency frequency` | `Oᵢⱼ` | `O_{ij}` | `oij`, `observedfrequency`, `contingency` |
| `/expected contingency frequency` | `Eᵢⱼ` | `E_{ij}` | `eij`, `expectedfrequency`, `contingency` |
| `/contingency degrees of freedom` | `(R−1)(C−1)` | `(R-1)(C-1)` | `dfindependence`, `contingencydf` |
| `/variance of paired differences` | `s²_d` | `s_{d}^{2}` | `paireddifferencevariance` |
| `/estimated sample correlation` | `r̂` | `\hat{r}` | `rhat` |
| `/Type II error function` | `β(θ)` | `\beta(\theta)` | `betaofparameter`, `typeiierrorfunction` |
| `/power function` | `π(θ)` | `\pi(\theta)` | `powerfunction` |

</details>

<details>
<summary><strong>Distributions</strong> (24)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/Student t distribution` | `T ∼ t(df)` | `T\sim t_{\mathrm{df}}` | `studentt`, `tdistribution` |
| `/chi squared distribution` | `X ∼ χ²(df)` | `X\sim\chi^{2}_{\mathrm{df}}` | `chisquaredistribution`, `chi-square-distribution` |
| `/F distribution` | `X ∼ F(df₁,df₂)` | `X\sim F_{\mathrm{df}_{1},\mathrm{df}_{2}}` | `fdist`, `fdistribution` |
| `/logistic distribution` | `X ∼ Logistic(μ,s)` | `X\sim\operatorname{Logistic}(\mu,s)` | `logistic`, `logisticdistribution` |
| `/failure probability` | `q` | `q` | `failureprobability` |
| `/scenario probability` | `πᵢ` | `\pi_{i}` | `scenario`, `scenario`, `probabilityweight` |
| `/prior probability` | `P(A₁)` | `\Pr(A_{1})` | `prior`, `bayesprior` |
| `/posterior probability` | `P(A₁∣B)` | `\Pr(A_{1}\mid B)` | `posterior`, `bayesposterior` |
| `/likelihood` | `P(B∣A₁)` | `\Pr(B\mid A_{1})` | `likelihood`, `conditional`, `likelihood` |
| `/evidence probability` | `P(B)` | `\Pr(B)` | `evidence`, `marginalprobability` |
| `/inverse CDF` | `F⁻¹(p)` | `F^{-1}(p)` | `inversecdf`, `quantile`, `percentilefunction` |
| `/inverse standard normal CDF` | `Φ⁻¹(p)` | `\Phi^{-1}(p)` | `inversephi`, `normalquantile` |
| `/Poisson period mean` | `λt` | `\lambda t` | `poissonmean` |
| `/log transformed value` | `log X` | `\log X` | `logtransform` |
| `/simulation draw` | `δᵢ` | `\delta_{i}` | `simulationdraw` |
| `/resampled observation` | `X*` | `X^{*}` | `bootstrap`, `resampling` |
| `/conditional mean` | `E(X∣Y)` | `\mathbb{E}(X\mid Y)` | `conditionalmean` |
| `/conditional variance` | `Var(X∣Y)` | `\operatorname{Var}(X\mid Y)` | `conditionalvariance` |
| `/conditional covariance` | `Cov(X,Y∣Z)` | `\operatorname{Cov}(X,Y\mid Z)` | `conditionalcovariance` |
| `/joint mass function` | `p(x,y)` | `p(x,y)` | `jointpmf` |
| `/joint density function` | `f(x,y)` | `f(x,y)` | `jointpdf` |
| `/joint distribution function` | `F(x,y)` | `F(x,y)` | `jointcdf` |
| `/joint CDF notation` | `F_XY` | `F_{XY}` | `fxycdf`, `jointcdfnotation` |
| `/joint PDF notation` | `f_XY` | `f_{XY}` | `fxypdf`, `jointpdfnotation` |

</details>

<details>
<summary><strong>Regression</strong> (139)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/predicted dependent variable` | `ŷ` | `\hat{y}` | `yhat`, `y-hat`, `predictedvalue`, `fittedvalue`, `predictedy`, `fittedy`, `regressionprediction`, `yhatlowercase`, `yhataccent`, `ywithhat`, `y-hat-symbol` |
| `/fitted observation` | `ŷᵢ` | `\hat{y}_{i}` | `yhati`, `fittedobservation`, `fittedobs`, `predictedi`, `yhat_i`, `yhatlowercasei` |
| `/independent variable` | `Xᵢ` | `X_{i}` | `independentvariable`, `explanatoryvariable`, `predictor`, `regressionpredictor`, `regressor` |
| `/dependent variable` | `Yᵢ` | `Y_{i}` | `dependentvariable`, `responsevariable`, `regressionresponse`, `outcomevariable` |
| `/regression intercept estimate` | `b₀` | `b_{0}` | `b0`, `intercept`, `constant`, `sampleintercept`, `olsintercept`, `populationb0`, `unaccentedb0` |
| `/regression slope estimate` | `b₁` | `b_{1}` | `b1`, `slope`, `slopeestimate`, `sampleslope`, `olsslope`, `populationb1`, `unaccentedb1` |
| `/population regression intercept` | `β₀` | `\beta_{0}` | `beta0`, `populationintercept` |
| `/population regression slope` | `β₁` | `\beta_{1}` | `beta1`, `populationslope` |
| `/estimated beta` | `β̂` | `\hat{\beta}` | `betahat`, `coefficientestimate` |
| `/estimated intercept beta` | `β̂₀` | `\hat{\beta}_{0}` | `betahat0`, `beta0hat`, `hatbeta0` |
| `/estimated slope beta` | `β̂₁` | `\hat{\beta}_{1}` | `betahat1`, `beta1hat`, `hatbeta1` |
| `/regression error term` | `εᵢ` | `\epsilon_{i}` | `epsiloni`, `regressionerror`, `disturbance`, `errorterm`, `regressiondisturbance` |
| `/regression residual` | `eᵢ` | `e_{i}` | `residual`, `ei`, `regressionresidual`, `actualresidual`, `fittedresidual` |
| `/estimated regression error` | `ε̂ᵢ` | `\hat{\epsilon}_{i}` | `epsilonhati` |
| `/centered x sum of squares` | `Sₓₓ` | `S_{xx}` | `sxx`, `predictorsumsquares`, `xss` |
| `/centered y sum of squares` | `Sᵧᵧ` | `S_{yy}` | `syy`, `responsesumsquares`, `yss` |
| `/centered cross products` | `Sₓᵧ` | `S_{xy}` | `crossproducts`, `centeredcrossproducts` |
| `/total sum of squares` | `SST` | `\mathrm{SST}` | `sst`, `tss`, `totalss`, `totalsumsquares` |
| `/regression sum of squares` | `SSR` | `\mathrm{SSR}` | `ssr`, `explainedss`, `explainedsumsquares`, `explainedsumofsquares`, `modelsumsquares` |
| `/error sum of squares` | `SSE` | `\mathrm{SSE}` | `sse`, `rss`, `residualss`, `residualsumsquares`, `residualsumofsquares`, `sumofsquarederrors` |
| `/mean square regression` | `MSR` | `\mathrm{MSR}` | `msr`, `regressionmeansquare`, `explainedmeansquare` |
| `/mean square error` | `MSE` | `\mathrm{MSE}` | `mse`, `residualmeansquare`, `meansquareresidual`, `errormeansquare` |
| `/coefficient of determination` | `R²` | `R^{2}` | `rsquared`, `r2`, `determination`, `goodnessoffit`, `coefficientdetermination` |
| `/adjusted coefficient of determination` | `R̄²` | `\bar{R}^{2}` | `adjustedrsquared`, `adjustedr2` |
| `/standard error of estimate` | `SEE` | `\mathrm{SEE}` | `see`, `residualstdev`, `regressionstandarderror`, `residualstandarderror`, `standarderrorofregression` |
| `/standard error of intercept` | `SE(b₀)` | `\operatorname{SE}(b_{0})` | `seb0`, `interceptse`, `interceptstandarderror` |
| `/standard error of slope` | `SE(b₁)` | `\operatorname{SE}(b_{1})` | `seb1`, `slopese`, `slopestandarderror` |
| `/slope t statistic` | `t_b₁` | `t_{b_{1}}` | `tb1`, `slopetest`, `slopetstat`, `tstatisticforslope`, `regressionslopetest` |
| `/forecast independent variable` | `X_f` | `X_{f}` | `xf`, `forecastx`, `forecastpredictor`, `forecastxvalue`, `forecastxnotation` |
| `/predicted response forecast` | `ŷ_f` | `\hat{y}_{f}` | `yhatf`, `predictedresponse`, `forecastvalue`, `forecasty`, `forecastprediction`, `forecast` |
| `/prediction interval` | `PI` | `\mathrm{PI}` | `piinterval`, `predictioninterval`, `forecastinterval`, `predictionband` |
| `/forecast standard error` | `s_f` | `s_{f}` | `sf`, `forecastse`, `predictionstandarderror`, `standarderrorofforecast` |
| `/analysis of variance` | `ANOVA` | `\mathrm{ANOVA}` | `anova` |
| `/ordinary least squares` | `OLS` | `\mathrm{OLS}` | `ols`, `leastsquares`, `olsregression`, `leastsquaresestimator` |
| `/matrix transpose` | `Xᵀ` | `X^{\mathsf{T}}` | `transpose`, `xt` |
| `/matrix inverse` | `X⁻¹` | `X^{-1}` | `matrixinverse`, `xinverse` |
| `/coefficient vector` | `β⃗` | `\boldsymbol{\beta}` | `betavector`, `boldbeta`, `regressioncoefficientvector` |
| `/intercept estimate with hat` | `b̂₀` | `\hat{b}_{0}` | `bhat0`, `hatb0`, `cfainterceptestimate` |
| `/slope estimate with hat` | `b̂₁` | `\hat{b}_{1}` | `bhat1`, `hatb1`, `cfaslopeestimate` |
| `/predicted uppercase dependent variable` | `Ŷ` | `\hat{Y}` | `uppercaseyhat`, `capitalyhat`, `yhatcapital`, `yhatuppercase` |
| `/regression degrees of freedom` | `n−2` | `n-2` | `dfregression`, `residualdf`, `errordf`, `regressiondenominatordf` |
| `/residual standard deviation` | `sₑ` | `s_{e}` | `residualsd`, `residualstandarddeviation`, `residualstandarderrornotation` |
| `/error variance` | `σ_ε²` | `\sigma_{\epsilon}^{2}` | `errorvariance`, `sigmaepsilon2`, `sigmaepsilonsquared` |
| `/simple linear regression model` | `Yᵢ = β₀ + β₁Xᵢ + εᵢ` | `Y_{i}=\beta_{0}+\beta_{1}X_{i}+\epsilon_{i}` | `regressionmodel`, `populationregression`, `populationmodel`, `linearregression`, `regression` |
| `/fitted regression equation` | `ŷᵢ = b₀ + b₁Xᵢ` | `\hat{y}_{i}=b_{0}+b_{1}X_{i}` | `regressionequation`, `fittedline`, `estimatedregression`, `fittedregression`, `regressionequationformula` |
| `/residual calculation` | `eᵢ = Yᵢ − ŷᵢ` | `e_{i}=Y_{i}-\hat{y}_{i}` | `residualformula`, `residualcalculation`, `actualminusfitted` |
| `/intercept standard error subscript notation` | `s_b₀` | `s_{b_{0}}` | `sb0`, `interceptstderrnotation` |
| `/slope standard error subscript notation` | `s_b₁` | `s_{b_{1}}` | `sb1`, `slopestderrnotation` |
| `/intercept t statistic` | `t_b₀` | `t_{b_{0}}` | `tb0`, `intercepttest`, `tintercept` |
| `/simple regression F distribution` | `F(1,n−2)` | `F_{1,n-2}` | `regressionfdistribution`, `anovafdistribution`, `regressionfdf` |
| `/ANOVA sum of squares identity` | `SST = SSR + SSE` | `\mathrm{SST}=\mathrm{SSR}+\mathrm{SSE}` | `sstidentity`, `anovaidentity`, `sumsquaresdecomposition` |
| `/regression F ratio` | `F = MSR/MSE` | `F=\frac{\mathrm{MSR}}{\mathrm{MSE}}` | `regressionfratio`, `anovafratio`, `fstatformula` |
| `/regression R squared identity` | `R² = SSR/SST` | `R^{2}=\frac{\mathrm{SSR}}{\mathrm{SST}}` | `r2formula`, `rsquaredformula`, `determinationformula` |
| `/standard error of estimate formula` | `SEE = √(SSE/(n−2))` | `\mathrm{SEE}=\sqrt{\frac{\mathrm{SSE}}{n-2}}` | `seeformula`, `regressionstandarderrorformula` |
| `/regression forecast equation` | `ŷ_f = b₀ + b₁X_f` | `\hat{y}_{f}=b_{0}+b_{1}X_{f}` | `forecastformula`, `predictresponse`, `forecastresponseformula` |
| `/regression prediction interval formula` | `ŷ_f ± t_crit·s_f` | `\hat{y}_{f}\pm t_{\mathrm{crit}}s_{f}` | `forecastintervalformula`, `predictionintervalformula`, `predictionlimits` |
| `/regression coefficient confidence interval` | `bⱼ ± t_crit·SE(bⱼ)` | `b_{j}\pm t_{\mathrm{crit}}\operatorname{SE}(b_{j})` | `coefficientinterval`, `regressioncoefficientci`, `slopeconfidenceinterval`, `interceptconfidenceinterval` |
| `/log-linear regression model` | `ln Yᵢ = β₀ + β₁Xᵢ + εᵢ` | `\ln Y_{i}=\beta_{0}+\beta_{1}X_{i}+\epsilon_{i}` | `loglinear`, `semilogresponse`, `logdependentvariable`, `loglin` |
| `/linear-log regression model` | `Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ` | `Y_{i}=\beta_{0}+\beta_{1}\ln X_{i}+\epsilon_{i}` | `linearlog`, `semilogpredictor`, `logindependentvariable`, `linlog` |
| `/log-log regression model` | `ln Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ` | `\ln Y_{i}=\beta_{0}+\beta_{1}\ln X_{i}+\epsilon_{i}` | `loglog`, `doublelog`, `elasticitymodel` |
| `/regression zero conditional error mean` | `E(εᵢ∣Xᵢ) = 0` | `\mathbb{E}(\epsilon_{i}\mid X_{i})=0` | `zeroconditionalmean`, `regressionzeromean`, `exogeneity` |
| `/constant conditional error variance` | `Var(εᵢ∣Xᵢ) = σ_ε²` | `\operatorname{Var}(\epsilon_{i}\mid X_{i})=\sigma_{\epsilon}^{2}` | `homoskedasticity`, `homoscedasticity`, `constantvariance`, `homoskedasticity` |
| `/uncorrelated regression errors` | `Cov(εᵢ,εⱼ) = 0, i ≠ j` | `\operatorname{Cov}(\epsilon_{i},\epsilon_{j})=0,\quad i\ne j` | `uncorrelatederrors`, `noautocorrelation`, `serialuncorrelated`, `regressionerrorcovariance` |
| `/normal regression error distribution` | `εᵢ ∼ N(0,σ_ε²)` | `\epsilon_{i}\sim\mathcal{N}(0,\sigma_{\epsilon}^{2})` | `normalerrors`, `regressionnormality`, `normalresiduals` |
| `/market model regression` | `Rᵢ = αᵢ + βᵢRₘ + εᵢ` | `R_{i}=\alpha_{i}+\beta_{i}R_{m}+\epsilon_{i}` | `marketmodel`, `singleindexmodel`, `marketregression` |
| `/excess-return market regression` | `Rᵢ − R_f = αᵢ + βᵢ(Rₘ − R_f) + εᵢ` | `R_{i}-R_{f}=\alpha_{i}+\beta_{i}(R_{m}-R_{f})+\epsilon_{i}` | `capmregression`, `jensenregression`, `excessreturnmodel` |
| `/uppercase x bar` | `X̄` | `\\bar{X}` | `capitalxbar`, `uppercasexbar`, `meanpredictor` |
| `/uppercase y bar` | `Ȳ` | `\\bar{Y}` | `capitalybar`, `uppercaseybar`, `meanresponse` |
| `/uppercase fitted observation` | `Ŷᵢ` | `\\hat{Y}_{i}` | `capitalyhati`, `uppercaseyhati`, `fittedyi` |
| `/uppercase response forecast` | `Ŷ_f` | `\\hat{Y}_{f}` | `capitalyhatf`, `uppercaseyhatf`, `cfaforecasty` |
| `/squared regression residual` | `eᵢ²` | `e_{i}^{2}` | `eisquared`, `squaredresidual`, `esquaredi` |
| `/regression bounded summation` | `∑ᵢ₌₁ⁿ` | `\\sum_{i=1}^{n}` | `sumifrom1ton`, `summationlimits`, `boundedsum` |
| `/CFA covariance X Y` | `σ_X,Y` | `\\sigma_{X,Y}` | `sigmaxcomma`, `sigmaxycomma`, `cfacovariance` |
| `/CFA variance of X` | `σ_X²` | `\\sigma_{X}^{2}` | `sigmaxsquared`, `predictorvariance`, `cfavariancex` |
| `/sample predictor variance` | `s_X²` | `s_{X}^{2}` | `sxsquared`, `sx2`, `samplevariancex` |
| `/residual variance estimate` | `sₑ²` | `s_{e}^{2}` | `sesquared`, `se2`, `residualvariance`, `estimatederrorvariance` |
| `/forecast error variance` | `s_f²` | `s_{f}^{2}` | `sfsquared`, `sf2`, `predictionerrorvariance`, `forecastvariance` |
| `/CFA intercept standard error` | `s_b̂₀` | `s_{\\hat{b}_{0}}` | `sbhat0`, `interceptstderrhat` |
| `/CFA slope standard error` | `s_b̂₁` | `s_{\\hat{b}_{1}}` | `sbhat1`, `slopestderrhat` |
| `/hypothesized intercept value` | `B₀` | `B_{0}` | `capitalb0`, `hypothesizedintercept`, `nullintercept` |
| `/hypothesized slope value` | `B₁` | `B_{1}` | `capitalb1`, `hypothesizedslope`, `nullslope` |
| `/lunate epsilon` | `ϵ` | `\\epsilon` | `epsilonvariant`, `lunateepsilon`, `variantepsilon` |
| `/CFA epsilon error term` | `ϵᵢ` | `\\epsilon_{i}` | `lunatesubiepsilon`, `cfaepsilonerror` |
| `/squared regression error term` | `ϵᵢ²` | `\\epsilon_{i}^{2}` | `epsiloni2`, `squarederror`, `epsilonsquaredi` |
| `/number of predictors` | `k` | `k` | `predictorcount`, `regressork`, `explanatoryvariablecount` |
| `/general regression residual degrees of freedom` | `n−k−1` | `n-k-1` | `dfregressiongeneral`, `generalresidualdf` |
| `/squared sample correlation` | `r²` | `r^{2}` | `pearsonrsquared`, `correlationrsquared`, `lowercasersquared` |
| `/regression t statistic variable` | `t` | `t` | `regressiontvariable`, `slopetvariable` |
| `/regression F statistic variable` | `F` | `F` | `regressionfvariable`, `anovafvariable` |
| `/two-sided regression t critical notation` | `t_crit,α/2` | `t_{\\mathrm{crit},\\alpha/2}` | `regressioncriticaltalphaover2`, `tcriticalalphaover2` |
| `/natural log operator` | `ln` | `\\ln` | `lnoperator`, `naturallogoperator`, `bareln` |
| `/forecast log response change` | `ΔŶ` | `\\Delta\\hat{Y}` | `deltayhat`, `logresponsechange` |
| `/log response percentage change` | `e^(ΔŶ)−1` | `e^{\\Delta\\hat{Y}}-1` | `logresponsepercentchange`, `exponentialchange`, `backtransformchange` |
| `/CFA dummy indicator function` | `I(A)` | `I(A)` | `dummyindicator`, `indicatoria`, `eventindicatoria` |
| `/indexed forecast predictor` | `X_f,i` | `X_{f,i}` | `xfi`, `indexedpredictorforecast` |
| `/asset return at time t` | `r_i,t` | `r_{i,t}` | `rit`, `assetreturnattime`, `assetreturnindexed` |
| `/market return at time t` | `r_m,t` | `r_{m,t}` | `rmt`, `marketreturnattime`, `marketreturnindexed` |
| `/risk free rate at time t` | `r_f,t` | `r_{f,t}` | `rft`, `riskfreerateattime`, `riskfreeindexed` |
| `/asset excess return at time t` | `Z_i,t` | `Z_{i,t}` | `zit`, `assetexcessreturnindexed` |
| `/market excess return at time t` | `Z_m,t` | `Z_{m,t}` | `zmt`, `marketexcessreturnindexed` |
| `/expected asset return at time t` | `E[r_i,t]` | `\\mathbb{E}[r_{i,t}]` | `erit`, `expectedassetreturnattime` |
| `/expected market return at time t` | `E[r_m,t]` | `\\mathbb{E}[r_{m,t}]` | `ermt`, `expectedmarketreturnattime` |
| `/estimated coefficient vector` | `𝛃̂` | `\\hat{\\boldsymbol{\\beta}}` | `betahatvector`, `coefficientestimatevector` |
| `/response vector` | `𝐲` | `\\mathbf{y}` | `yvector`, `responsecolumnvector` |
| `/fitted response vector` | `𝐲̂` | `\\hat{\\mathbf{y}}` | `yhatvector`, `fittedvector` |
| `/regression error vector` | `𝛜` | `\\boldsymbol{\\epsilon}` | `epsilonvector`, `disturbancevector` |
| `/inverse regression crossproduct matrix` | `(XᵀX)⁻¹` | `(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}` | `inversextx`, `xtxinverse` |
| `/subscript n` | `ₙ` | `_{n}` | `subscriptn` |
| `/subscript t` | `ₜ` | `_{t}` | `subscriptt` |
| `/subscript k` | `ₖ` | `_{k}` | `subscriptk` |
| `/subscript e` | `ₑ` | `_{e}` | `subscripte` |
| `/subscript x` | `ₓ` | `_{x}` | `subscriptx` |
| `/subscript y` | `ᵧ` | `_{y}` | `subscripty` |
| `/subscript m` | `ₘ` | `_{m}` | `subscriptm` |
| `/inverse superscript` | `⁻¹` | `^{-1}` | `powernegativeone`, `inversesuperscript` |
| `/subscript f` | `_{f}` | `_{f}` | `subscriptf` |
| `/time indexed subscript` | `_{i,t}` | `_{i,t}` | `subscriptit`, `timeindexedsubscript` |
| `/minus sign` | `−` | `-` | `minus`, `subtraction`, `negativesign` |
| `/mathematical equality sign` | `=` | `=` | `equals`, `equality` |
| `/first regression error` | `ϵ₁` | `\\epsilon_{1}` | `epsilon1`, `firsterror` |
| `/second regression error` | `ϵ₂` | `\\epsilon_{2}` | `epsilon2`, `seconderror` |
| `/third regression error` | `ϵ₃` | `\\epsilon_{3}` | `epsilon3`, `thirderror` |
| `/last regression error` | `ϵₙ` | `\\epsilon_{n}` | `epsilonn`, `lasterror` |
| `/CFA regression intercept equation` | `b̂₀ = Ȳ − b̂₁X̄` | `\\hat{b}_{0}=\\bar{Y}-\\hat{b}_{1}\\bar{X}` | `cfainterceptformula`, `olsinterceptformula` |
| `/CFA regression slope equation` | `b̂₁ = σ_X,Y/σ_X²` | `\\hat{b}_{1}=\\frac{\\sigma_{X,Y}}{\\sigma_{X}^{2}}` | `cfaslopeformula`, `olsslopeformula` |
| `/CFA fitted regression equation` | `Ŷᵢ = b̂₀ + b̂₁Xᵢ` | `\\hat{Y}_{i}=\\hat{b}_{0}+\\hat{b}_{1}X_{i}` | `cfafittedline`, `cfafittedregression` |
| `/CFA forecast regression equation` | `Ŷ_f = b̂₀ + b̂₁X_f` | `\\hat{Y}_{f}=\\hat{b}_{0}+\\hat{b}_{1}X_{f}` | `cfaforecastformula` |
| `/OLS residual sum zero` | `∑eᵢ = 0` | `\\sum_{i=1}^{n}e_i=0` | `residualsumzero` |
| `/regression slope null hypothesis` | `H₀: b₁ = 0` | `H_0:b_1=0` | `slopenullhypothesis` |
| `/regression slope alternative hypothesis` | `Hₐ: b₁ ≠ 0` | `H_a:b_1\\ne0` | `slopealternativehypothesis` |
| `/simple regression F t identity` | `F = t²` | `F=t^2` | `ftsquared`, `ftidentity` |
| `/simple regression correlation squared identity` | `r² = R²` | `r^2=R^2` | `correlationsquaredidentity` |
| `/CFA standard error of estimate identity` | `s_e = √MSE` | `s_e=\\sqrt{\\mathrm{MSE}}` | `cfaseeformula` |
| `/CAPM expected return equation` | `E[r_i,t] = r_f,t + βᵢ(E[r_m,t]−r_f,t)` | `\\mathbb{E}[r_{i,t}]=r_{f,t}+\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})` | `capmreturnformula`, `capmexpectation` |
| `/CAPM excess expected return equation` | `E[r_i,t]−r_f,t = βᵢ(E[r_m,t]−r_f,t)` | `\\mathbb{E}[r_{i,t}]-r_{f,t}=\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})` | `capmexcessformula`, `capmexcessexpectedreturn` |
| `/CFA empirical excess return regression` | `Z_i,t = b₀ + b₁Z_m,t + εᵢ` | `Z_{i,t}=b_0+b_1Z_{m,t}+\\epsilon_i` | `cfaempiricalcapm`, `empiricalexcessreturnmodel` |
| `/matrix OLS coefficient estimator` | `𝛃̂ = (XᵀX)⁻¹Xᵀ𝐲` | `\\hat{\\boldsymbol{\\beta}}=(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}\\mathbf{X}^{\\mathsf{T}}\\mathbf{y}` | `matrixols`, `normalequation`, `matrixolsestimator` |
| `/uppercase alternative hypothesis` | `H_A` | `H_{A}` | `capitalha`, `uppercaseha`, `cfaalternativehypothesis` |
| `/transpose superscript` | `ᵀ` | `^{\\mathsf{T}}` | `superscriptt`, `transposepower` |

</details>

<details>
<summary><strong>Returns and TVM</strong> (78)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/present value` | `PV` | `\mathrm{PV}` | `pv`, `presentvalue` |
| `/future value` | `FV` | `\mathrm{FV}` | `fv`, `futurevalue` |
| `/periodic payment` | `PMT` | `\mathrm{PMT}` | `pmt`, `annuity`, `cashpayment` |
| `/cash flow at time t` | `CFₜ` | `CF_{t}` | `cft`, `cashflow` |
| `/periodic interest rate` | `r` | `r` | `interestrate`, `discountrate` |
| `/compounding periods per year` | `m` | `m` | `compoundingfrequency` |
| `/effective annual rate` | `EAR` | `\mathrm{EAR}` | `ear`, `effectiverate` |
| `/annual percentage rate` | `APR` | `\mathrm{APR}` | `apr`, `nominalrate` |
| `/number of periods` | `N` | `N` | `numberofperiods`, `periods` |
| `/discount factor` | `DFₜ` | `DF_{t}` | `dft`, `discountfactor` |
| `/net present value` | `NPV` | `\mathrm{NPV}` | `npv` |
| `/internal rate of return` | `IRR` | `\mathrm{IRR}` | `irr`, `moneyweightedreturn` |
| `/holding period return` | `HPR` | `\mathrm{HPR}` | `hpr` |
| `/time weighted return` | `TWR` | `\mathrm{TWR}` | `twr`, `timeweighted` |
| `/money weighted return` | `MWR` | `\mathrm{MWR}` | `mwr`, `dollarweighted` |
| `/period return` | `Rₜ` | `R_{t}` | `rt`, `periodreturn` |
| `/annualized return` | `Rₐ` | `R_{A}` | `annualizedreturn` |
| `/geometric return` | `R_G` | `R_{G}` | `geometricreturn` |
| `/arithmetic average return` | `R̄` | `\bar{R}` | `arithmeticreturn`, `rbar` |
| `/continuously compounded return` | `r_cc` | `r_{\mathrm{cc}}` | `rcc`, `continuousreturn`, `logreturn` |
| `/nominal return` | `R_nom` | `R_{\mathrm{nom}}` | `nominalreturn` |
| `/real return` | `R_real` | `R_{\mathrm{real}}` | `realreturn` |
| `/inflation rate` | `π` | `\pi` | `inflationrate`, `inflation` |
| `/initial price` | `P₀` | `P_{0}` | `pstart`, `price0` |
| `/ending price` | `Pₜ` | `P_{t}` | `pt`, `priceend` |
| `/dividend at time t` | `Dₜ` | `D_{t}` | `dividend`, `dt` |
| `/spot rate t` | `Sₜ` | `S_{t}` | `spotrate`, `spot` |
| `/implied forward rate` | `f_(t,T)` | `f_{t,T}` | `forwardrate`, `impliedforward` |
| `/forward price` | `F₀` | `F_{0}` | `forwardprice` |
| `/growth rate` | `g` | `g` | `growthrate` |
| `/required return on equity` | `Rₑ` | `R_{e}` | `re`, `requiredreturn`, `costofequity` |
| `/gross return` | `R_gross` | `R_{\mathrm{gross}}` | `grossreturn` |
| `/net return` | `R_net` | `R_{\mathrm{net}}` | `netreturn` |
| `/after tax return` | `R_AT` | `R_{\mathrm{AT}}` | `aftertaxreturn` |
| `/excess return` | `R_excess` | `R_{\mathrm{excess}}` | `excessreturn` |
| `/leveraged return` | `R_Lvg` | `R_{\mathrm{Lvg}}` | `leveragedreturn`, `leverage` |
| `/tax rate` | `τ_tax` | `\tau_{\mathrm{tax}}` | `taxrate` |
| `/initial investment value` | `V₀` | `V_{0}` | `value0`, `initialinvestment` |
| `/investment value at time t` | `Vₜ` | `V_{t}` | `valuet`, `investmentvalue` |
| `/base index value` | `I₀` | `I_{0}` | `indexbase` |
| `/index level at time t` | `Iₜ` | `I_{t}` | `indexlevel`, `indext` |
| `/index divisor` | `D_idx` | `D_{\mathrm{idx}}` | `indexdivisor`, `divisor` |
| `/index security quantity` | `Qᵢ` | `Q_{i}` | `qi`, `indexshares` |
| `/security price` | `Pᵢ` | `P_{i}` | `securityprice`, `indexprice` |
| `/security market capitalization` | `Mᵢ` | `M_{i}` | `marketcapitalization` |
| `/free float factor` | `FFᵢ` | `FF_{i}` | `freefloat`, `floatadjustment` |
| `/index return` | `R_idx` | `R_{\mathrm{idx}}` | `indexreturn` |
| `/price return` | `PR` | `\mathrm{PR}` | `pricereturn` |
| `/total return index` | `TR_idx` | `\mathrm{TR}_{\mathrm{idx}}` | `totalreturnindex` |
| `/active return` | `R_active` | `R_{\mathrm{active}}` | `activereturn` |
| `/current dividend` | `D₀` | `D_{0}` | `d0div`, `currentdividend` |
| `/next dividend` | `D₁` | `D_{1}` | `d1div`, `nextdividend` |
| `/terminal value` | `Vₙ` | `V_{n}` | `terminalvalue` |
| `/coupon payment` | `C` | `C` | `coupon`, `bondcoupon` |
| `/bond principal` | `FV_b` | `\mathrm{FV}_{b}` | `bondprincipal`, `facevalue`, `parvalue` |
| `/yield to maturity` | `YTM` | `\mathrm{YTM}` | `ytm`, `yield` |
| `/periodic discount rate` | `r_p` | `r_{p}` | `periodicrate` |
| `/current spot price` | `S₀` | `S_{0}` | `s0`, `spotprice` |
| `/return on levered equity` | `R_lev` | `R_{\mathrm{lev}}` | `returnonleveredequity` |
| `/debt to equity` | `D/E` | `\mathrm{D/E}` | `debttoequity`, `gearing` |
| `/up state option value` | `Cᵤ` | `C_{u}` | `cu`, `optionup` |
| `/down state option value` | `C_d` | `C_{d}` | `cd`, `optiondown` |
| `/up state underlying price` | `Sᵤ` | `S_{u}` | `su`, `stockup` |
| `/down state underlying price` | `S_d` | `S_{d}` | `sd`, `stockdown` |
| `/risk neutral probability` | `q*` | `q^{*}` | `riskneutral`, `probabilityq` |
| `/binomial up factor` | `u` | `u` | `upfactor`, `binomialup` |
| `/binomial down factor` | `d` | `d` | `downfactor`, `binomialdown` |
| `/option delta` | `Δ_option` | `\Delta_{\mathrm{option}}` | `optiondelta`, `hedgeratio` |
| `/zero rate at maturity m` | `zₘ` | `z_{m}` | `zm`, `zeroratem` |
| `/zero rate at maturity n` | `zₙ` | `z_{n}` | `zn`, `zeroraten` |
| `/forward rate between maturities` | `f_(m,n)` | `f_{m,n}` | `fmn`, `forwardratemn` |
| `/domestic per foreign spot quote` | `S_(d/f)` | `S_{d/f}` | `sdf`, `fxspot`, `exchangerate` |
| `/domestic per foreign forward quote` | `F_(d/f)` | `F_{d/f}` | `fdf`, `fxforward` |
| `/domestic interest rate` | `r_d` | `r_{d}` | `rd`, `domesticrate` |
| `/foreign interest rate` | `r_f` | `r_{f}` | `foreignrate`, `rf` |
| `/profit or loss` | `P/L` | `\mathrm{P/L}` | `profitloss`, `pnl` |
| `/free float fraction` | `fᵢ` | `f_{i}` | `fi`, `freefloatfraction` |
| `/volatility scaled by time` | `σ√t` | `\sigma\sqrt{t}` | `volatilityscaling` |

</details>

<details>
<summary><strong>Portfolio and risk</strong> (47)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/portfolio return` | `Rₚ` | `R_{p}` | `rp`, `portfolioreturn` |
| `/expected portfolio return` | `E(Rₚ)` | `\mathbb{E}(R_{p})` | `erport`, `expectedportfolio` |
| `/risk free rate` | `R_f` | `R_{f}` | `rf`, `riskfree` |
| `/market return` | `Rₘ` | `R_{m}` | `rm`, `marketreturn` |
| `/expected market return` | `E(Rₘ)` | `\mathbb{E}(R_{m})` | `erm`, `expectedmarket` |
| `/individual asset return` | `Rᵢ` | `R_{i}` | `assetreturn`, `individualreturn` |
| `/benchmark return` | `R_b` | `R_{b}` | `benchmarkreturn`, `benchmark` |
| `/portfolio standard deviation` | `σₚ` | `\sigma_{p}` | `sigmap`, `portfoliorisk` |
| `/portfolio variance` | `σₚ²` | `\sigma_{p}^{2}` | `portfolio`, `varianceport` |
| `/market standard deviation` | `σₘ` | `\sigma_{m}` | `sigmam`, `marketrisk` |
| `/asset standard deviation` | `σᵢ` | `\sigma_{i}` | `sigmai`, `assetstdev` |
| `/asset variance` | `σᵢ²` | `\sigma_{i}^{2}` | `sigmai2`, `assetvariance` |
| `/asset covariance` | `σᵢⱼ` | `\sigma_{ij}` | `sigmaij`, `assetcovariance`, `covij` |
| `/asset correlation` | `ρᵢⱼ` | `\rho_{ij}` | `rhoij`, `assetcorrelation` |
| `/covariance matrix` | `Σ` | `\boldsymbol{\Sigma}` | `covariancematrix` |
| `/portfolio weight` | `wₚ` | `w_{p}` | `wp`, `portfolioweight` |
| `/asset A weight` | `w_A` | `w_{A}` | `wa`, `assetaweight` |
| `/asset B weight` | `w_B` | `w_{B}` | `wb`, `assetbweight` |
| `/weight vector` | `w⃗` | `\boldsymbol{w}` | `weightvector` |
| `/minimum variance portfolio weight` | `w_MVP` | `w_{\mathrm{MVP}}` | `mvp`, `minimumvariance` |
| `/minimum variance portfolio` | `MVP` | `\mathrm{MVP}` | `minimumvarianceportfolio` |
| `/capital allocation line` | `CAL` | `\mathrm{CAL}` | `cal`, `capitalallocationline` |
| `/capital market line` | `CML` | `\mathrm{CML}` | `cml`, `capitalmarketline` |
| `/security market line` | `SML` | `\mathrm{SML}` | `sml`, `securitymarketline` |
| `/capital asset pricing model` | `CAPM` | `\mathrm{CAPM}` | `capm` |
| `/asset market beta` | `βᵢ` | `\beta_{i}` | `betai`, `assetbeta`, `marketmodelbeta`, `capmbeta` |
| `/portfolio beta` | `βₚ` | `\beta_{p}` | `betap`, `portfoliobeta` |
| `/portfolio alpha` | `αₚ` | `\alpha_{p}` | `alphap`, `jensenalpha` |
| `/Sharpe ratio` | `SR` | `\mathrm{SR}` | `sharperatio`, `sharpe` |
| `/safety first ratio` | `SF` | `\mathrm{SF}` | `safetyfirst`, `roy` |
| `/minimum acceptable return` | `R_L` | `R_{L}` | `mar`, `minimumreturn` |
| `/tracking error` | `TE` | `\mathrm{TE}` | `trackingerror` |
| `/information ratio` | `IR` | `\mathrm{IR}` | `informationratio` |
| `/Treynor ratio` | `TR` | `\mathrm{TR}` | `treynor` |
| `/value at risk` | `VaR` | `\mathrm{VaR}` | `varrisk`, `valueatrisk` |
| `/expected shortfall` | `ES` | `\mathrm{ES}` | `expectedshortfall`, `cvar` |
| `/risk aversion coefficient` | `A` | `A` | `riskaversion` |
| `/portfolio utility` | `Uₚ` | `U_{p}` | `portfolioutility`, `utility` |
| `/risky portfolio allocation` | `y` | `y` | `riskyallocation`, `allocation` |
| `/risk free allocation` | `1−y` | `1-y` | `riskfreeallocation` |
| `/expected asset return` | `E(Rᵢ)` | `\mathbb{E}(R_{i})` | `expectedassetreturn` |
| `/market risk premium` | `RPₘ` | `RP_{m}` | `riskpremium`, `marketriskpremium` |
| `/risk free asset weight` | `w_rf` | `w_{\mathrm{rf}}` | `riskfreeweight` |
| `/portfolio variance operator` | `V(Rₚ)` | `\operatorname{Var}(R_{p})` | `varportfolio` |
| `/return volatility` | `σ_R` | `\sigma_{R}` | `returnvolatility` |
| `/conditional value at risk` | `CVaR` | `\mathrm{CVaR}` | `conditionalvar` |
| `/Pearson r` | `r` | `r` | `correlationr`, `regressionr`, `pairwisecorrelation` |

</details>

<details>
<summary><strong>Simulation and data</strong> (26)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/number of bootstrap replicates` | `B` | `B` | `replicates`, `bootstrapcount` |
| `/number of simulations` | `M` | `M` | `simulations`, `montecarlo` |
| `/bootstrap sample mean` | `x̄*` | `\bar{x}^{*}` | `bootstrapmean` |
| `/random number generator` | `RNG` | `\mathrm{RNG}` | `rng`, `randomdraw` |
| `/uniform random draw` | `U(0,1)` | `\operatorname{U}(0,1)` | `uniformdraw` |
| `/time series observation` | `xₜ` | `x_{t}` | `xt`, `time-series` |
| `/change in variable` | `Δx` | `\Delta x` | `deltax`, `firstdifference` |
| `/log difference` | `Δ ln x` | `\Delta\ln x` | `logdifference` |
| `/data matrix` | `X` | `\mathbf{X}` | `datamatrix`, `designmatrix`, `regressormatrix` |
| `/dataset` | `D` | `\mathcal{D}` | `dataset` |
| `/identity matrix` | `I` | `\mathbf{I}` | `identitymatrix` |
| `/horizontal ellipsis` | `⋯` | `\cdots` | `cdots`, `ellipsis` |
| `/vertical ellipsis` | `⋮` | `\vdots` | `vdots` |
| `/subscript zero` | `₀` | `_{0}` | `subscript0` |
| `/subscript three` | `₃` | `_{3}` | `subscript3` |
| `/subscript four` | `₄` | `_{4}` | `subscript4` |
| `/subscript i` | `ᵢ` | `_{i}` | `subscripti` |
| `/subscript j` | `ⱼ` | `_{j}` | `subscriptj` |
| `/simulation time step` | `Δt` | `\Delta t` | `deltat`, `timestep` |
| `/Wiener process` | `Wₜ` | `W_{t}` | `wt`, `brownian` |
| `/Brownian increment` | `dWₜ` | `dW_{t}` | `dwt`, `wienerincrement` |
| `/asset price increment` | `dSₜ` | `dS_{t}` | `dst`, `priceincrement` |
| `/mean scaled by time` | `μΔt` | `\mu\Delta t` | `meandrift`, `timescale` |
| `/volatility of time step` | `σ√Δt` | `\sigma\sqrt{\Delta t}` | `diffusion` |
| `/standard normal random draw` | `Zᵢ` | `Z_{i}` | `zi`, `standardnormalsimulation` |
| `/geometric Brownian motion` | `GBM` | `\mathrm{GBM}` | `gbm`, `brownianmotion` |

</details>

**Useful short searches:** `/xbar` and `/ybar` find the original Statistics mean symbols; `/dbar`, `/phat`, `/h0`, `/ha`, `/zcrit`, `/chisquare`, `/yhat`, `/betahat`, `/rsquared`, `/sse` find CFA Quant notation; `/pmf`, `/pdf`, `/cdf`, `/ncr` and `/npr` find Probability entries. Related event symbols already appear under Sets (`/union`, `/intersection`, `/empty set`) or Greek (`/sample space` finds **Ω**).

## Commands and hotkeys

Open the Obsidian command palette and search **Math Symbols**. Add your own keyboard shortcuts in **Settings → Hotkeys**.

| Command | Effect |
|---|---|
| **Open symbol picker** | Browse, search, insert or copy symbols. |
| **Add a new symbol** | Open the custom symbol editor. |
| **Convert line or selection to equation** | Convert the current line, or selected lines when there’s a selection. |
| **Convert paragraph to equation** | Convert the surrounding paragraph when there’s no selection. |
| **Open equation in popup editor** | Preview and edit the display equation under the caret. |
| **[glyph] [symbol name]** | Optional per-entry command for every built-in and custom entry. Enable **Add every symbol as a command** to use these in the palette or assign individual hotkeys. |

## Every setting

Go to **Settings → Math Symbols**.

| Setting | Default | Effect |
|---|---|---|
| **Slash dropdown** | On | Show the symbol and equation menu as you type the trigger. The picker and palette commands still work when off. |
| **Trigger** | `/` | Change the trigger, for example to `;;` for an independent menu. Clearing this field resets it to `/`. |
| **Merge with other menus** | On | Combine results with the first compatible editor suggestion menu that responds. |
| **Symbols first while searching** | On | Put Math Symbols items first when there’s a nonempty query; opening the menu without a query keeps the other menu first. Turn it off to keep other items first while searching too. |
| **Maximum symbols in dropdown** | 8 | Show 3–30 matching symbols; equation actions and merged results are separate. This does not limit the popup picker. |
| **Use LaTeX inside math** | On | Insert the entry’s LaTeX value in math or fall back to plain text when no LaTeX is set. |
| **Add every symbol as a command** | Off | Register built-in and custom symbol commands. Useful for keyboard shortcuts or slash plugins that list palette commands but can’t merge. |
| **Popup arrow in equations** | On | Show ↗ when editing a display equation. After changing this setting, move the caret or reopen the note. |
| **Your symbols** | Empty on a fresh install | Add, edit or delete custom entries. |

## Installation

**With BRAT:** In Obsidian, enable BRAT and run **BRAT: Add a beta plugin for testing**. Paste `https://github.com/tanishdt/obsidian-math-symbols`, select the current release if prompted, and enable **Math Symbols** under **Settings → Community plugins**. Use BRAT to get future updates.

**Manual install:**

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest GitHub release](https://github.com/tanishdt/obsidian-math-symbols/releases/latest).
2. Put those three files in `.obsidian/plugins/math-symbols-slash/` in your vault. Create the folder if needed.
3. In Obsidian, open **Settings → Community plugins**, allow community plugins if you choose, reload the plugin list and enable **Math Symbols**.

The plugin manifest specifies Obsidian **1.4.0 or later** and does not restrict installation to desktop.

## Troubleshooting and compatibility

| Problem | What to check |
|---|---|
| No slash suggestions | Make sure the note is editable, the plugin and **Slash dropdown** are enabled, and the trigger is at the start of a line or after whitespace. |
| A symbol appears twice | Try turning **Add every symbol as a command** off; another slash menu may include those commands as well. |
| Another plugin’s menu items don’t appear | Turn off **Merge with other menus** and use `;;` for Math Symbols, or turn on the per-symbol commands if the other menu supports them. |
| Plain text appears where you expected LaTeX | Check that the caret is inside a math block, the shortcut starts after whitespace, **Use LaTeX inside math** is on, and the entry has a LaTeX value. |
| No ↗ arrow on an equation | Move the caret into a display equation and check **Popup arrow in equations**. The popup command works without the arrow. |
| A probability formula is missing | Math Symbols supplies notation and some expression templates. For example, it inserts `P(A∣B)` as notation; it doesn’t compute the probability or expand it into Bayes’ theorem. |

Merge mode uses Obsidian’s internal editor suggestion list. It merges only the first compatible suggester that answers, not every slash menu. Other menu frameworks and future Obsidian changes may not be compatible. You can always use the separate picker, rename the trigger, or use palette commands instead.

## Privacy, help and license

The plugin makes no network requests. Custom entries, settings and recent symbols are stored in the plugin’s local `data.json` in your vault.

- [Usage guide: Type math symbols and Greek letters](https://tools.tanish.digital/blog/obsidian/obsidian-math-symbols/type-math-symbols-and-greek-letters/)
- By Tanish Vijay · [tanish.digital](https://tanish.digital)
- [MIT license](LICENSE)

## Reuse and attribution

This plugin was created by [Tanish Vijay](https://tanish.digital/). Under the [MIT License](LICENSE), retain the original copyright and license notices in copies and substantial portions of the software.
