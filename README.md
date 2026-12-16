# Math Symbols for Obsidian

**Type the name, pick the symbol, keep writing.** Start a line with `/therefore` and press Enter for **∴**. Use it inside a math block and the same shortcut inserts `\therefore` instead. Or add your own notation once and give it a shortcut you’ll remember.

Math Symbols gives you **157 built-in entries**, a **searchable symbol picker**, **custom symbols and snippets**, and tools to **turn a line or paragraph into a LaTeX equation**. It inserts notation and templates; it doesn’t calculate the answer.

- [Start here](#start-here)
- [Add your own symbols](#add-your-own-symbols)
- [Write and edit equations](#write-and-edit-equations)
- [Every built-in symbol](#every-built-in-symbol)
- [Commands and hotkeys](#commands-and-hotkeys)
- [Every setting](#every-setting)
- [Installation](#installation)
- [Troubleshooting and compatibility](#troubleshooting-and-compatibility)

## Latest release

[1.3.1](https://github.com/tanishdt/obsidian-math-symbols/releases/tag/1.3.1)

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

3. Type `/portfolio return` and choose **Portfolio return**. You get **ℛ** in text, or `\mathcal{R}` inside math. Use letters, numbers, spaces or hyphens in the shortcut name if you want to type it after the slash.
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

When converting a line or selection, recognized glyphs such as **∴**, **≈**, **α**, **x̄** and **ȳ** are converted to LaTeX. The converter recognizes single Unicode symbols and the marked x/y forms; it isn’t a general converter for pasted, multi-character expressions. For those, use the shortcut directly inside math.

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

**Topics:** Logic · Relations · Operators · Sets · Greek · Arrows · Geometry · Fractions and powers · Statistics · Probability · Finance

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
<summary><strong>Statistics</strong> (2)</summary>

| Slash shortcut | Plain text | LaTeX inside math | Other search terms |
|---|---|---|---|
| `/x bar` | `x̄` | `\bar{x}` | `xbar`, `x-bar`, `sample`, `mean`, `average` |
| `/y bar` | `ȳ` | `\bar{y}` | `ybar`, `y-bar`, `sample`, `mean`, `average` |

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

**Useful short searches:** `/xbar` and `/ybar` find the two Statistics symbols; `/pmf`, `/pdf`, `/cdf`, `/ncr` and `/npr` find Probability entries. Related event symbols already appear under Sets (`/union`, `/intersection`, `/empty set`) or Greek (`/sample space` finds **Ω**).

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
