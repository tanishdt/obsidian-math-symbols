# Math Symbols for Obsidian

Type `/therefore`, press Enter, get ∴. No more copying symbols from Google.

## What it does

| Feature | What you get |
|---|---|
| Slash dropdown | Type `/` and a word, pick a symbol, press Enter |
| Popup picker | A searchable grid with category tabs and recently used symbols |
| Your own symbols | Add, edit and delete custom entries |
| Merged menu | Symbols appear in the same list as other `/` menus (see limits below) |
| LaTeX aware | Inside `$...$` or `$$...$$` it inserts `\therefore` instead of ∴ |

Built-in symbols cover logic, relations, operators, sets, Greek letters, arrows, geometry, fractions and powers, statistics, probability, and currencies.

## Examples

| You type | You get |
|---|---|
| `/therefore` | ∴ |
| `/because` | ∵ |
| `/approx` | ≈ |
| `/delta` | Δ |
| `/forall` | ∀ |
| `/sum` | ∑ |
| `/rupee` | ₹ |
| `/xbar` or `/x bar` | x̄ |
| `/ybar` or `/y bar` | ȳ |

In regular text these shortcuts insert Unicode. Inside math, they insert `\bar{x}` and `\bar{y}` if **Use LaTeX inside math** is on.

The trigger works at the start of a line or after a space, so links such as `https://` are ignored.

## Probability notation

Find these in the **Probability** tab of the symbol picker or use the slash menu:

| Type this | Plain-text result |
|---|---|
| `/probability` | P(A) |
| `/conditional probability` | P(A∣B) |
| `/given` | ∣ |
| `/event complement` | Aᶜ |
| `/independent events` | A ⫫ B |
| `/indicator` | 𝟙(A) |
| `/expectation` | 𝔼[X] |
| `/conditional expectation` | 𝔼[X∣Y] |
| `/variance` or `/covariance` | Var(X) or Cov(X,Y) |
| `/pmf`, `/pdf`, `/cdf` | p(x), f(x), F(x) |
| `/ncr`, `/npr`, `/factorial` | nCr, nPr, n! |
| `/normal distribution` or `/binomial distribution` | X ∼ 𝒩(μ,σ²) or X ∼ Bin(n,p) |

The same shortcuts insert LaTeX when used inside math with **Use LaTeX inside math** enabled. The existing `/sample space` (Ω), `/union` (∪), `/intersection` (∩), and `/empty set` (∅) symbols are searchable too.

## Equations (new in 1.1.0)

Type your math, add `/equation` and press Enter. The line becomes an equation block and you keep typing on the keyboard, with no dialogue box.

Before:

```
E = mc^2 /equation
```

After:

```
$$
E = mc^2
$$
```

| You want | Do this |
|---|---|
| Convert the current line | Type `/equation` on it |
| Start an empty equation | Type `/equation` on an empty line |
| Convert a whole paragraph | Type `/equation block`. Several lines are aligned on `=` |
| Convert selected lines | Run **Math Symbols: Convert line or selection to equation** |
| Open the popup editor | Click the small ↗ arrow above the equation, or the ↗ beside `/equation` in the dropdown |

The popup has a live preview, quick buttons (fraction, root, sum, integral, matrix and more) and saves with Ctrl/Cmd + Enter. Symbols already in your text, such as ∴ or ≈, are converted to LaTeX. Inside a table, `/equation` inserts inline `$ $` math. For keyboard-only access to the popup, assign a hotkey to **Math Symbols: Open equation in popup editor**.

## Installation

Add [this repository](https://github.com/tanishdt/obsidian-math-symbols) in BRAT for updates. For manual installation:

1. Download `main.js`, `manifest.json` and `styles.css`.
2. In your vault, open the hidden folder `.obsidian/plugins/` (create `plugins` if it is missing).
3. Create a folder named `math-symbols-slash` and put the three files in it.
4. In Obsidian, open **Settings > Community plugins**, turn off Restricted mode if needed, reload the list and enable **Math Symbols**.

## How to use

### Slash dropdown
Type `/` followed by a name or keyword. Use the arrow keys and press Enter.

### Popup picker
Click the sigma icon in the ribbon, or run **Math Symbols: Open symbol picker** from the command palette. You can assign it a hotkey in **Settings > Hotkeys**. Search, use the arrow keys and press Enter, or click a symbol. If no note is open for editing, the symbol is copied to your clipboard.

### Adding your own symbols
Click **+ Add symbol** in the popup, or use the plugin settings.

| Field | Required | Purpose |
|---|---|---|
| Symbol | Yes | The text to insert |
| Name | Yes | What you type to find it |
| LaTeX | No | Inserted inside math blocks |
| Keywords | No | Extra search words, separated by spaces |
| Category | No | Tab in the popup (default: Custom) |

## Settings

| Setting | Default | Description |
|---|---|---|
| Slash dropdown | On | Turns the typing menu on or off |
| Trigger | `/` | Change it, for example to `;;` |
| Merge with other menus | On | One combined list |
| Symbols first while searching | On | Off keeps other items on top |
| Maximum symbols in dropdown | 8 | From 3 to 30 |
| Use LaTeX inside math | On | LaTeX inside `$` and `$$` |
| Add every symbol as a command | Off | Fallback for menus that cannot be merged |
| Popup arrow in equations | On | Shows ↗ while editing a `$$` block |

## Working with other slash plugins

Merge mode works with menus built on Obsidian's editor suggestion system. It relies on an internal, undocumented Obsidian list, so a future Obsidian update could break it. Menus built another way will not merge. In that case:

- turn on **Add every symbol as a command** for menus that list commands, or
- change the trigger to `;;` to keep a separate menu.

If several other plugins respond to `/`, only the first one found is merged with the symbols.

## Troubleshooting

| Problem | Fix |
|---|---|
| Dropdown does not appear | Check the plugin and **Slash dropdown** are on, and that there is a space before `/` |
| Symbols show twice | Turn off **Add every symbol as a command** |
| Other menu items are missing | Turn **Merge with other menus** off and use the `;;` trigger |

## Privacy
The plugin makes no network requests. Your custom symbols are stored in the plugin's `data.json` inside your vault.

## Author
Tanish Vijayvargiya, [tanish.digital](https://tanish.digital)

## License
[MIT](LICENSE)

## Usage guide

[Type math symbols and Greek letters](https://tools.tanish.digital/blog/obsidian/obsidian-math-symbols/type-math-symbols-and-greek-letters/). Shows how to enter symbols with slash shortcuts.
