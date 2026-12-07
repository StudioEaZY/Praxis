# AGENTS.md

Project-specific guidance for AI coding agents.

<!-- ASTRYX:START -->
Astryx v0.7.17 · 90+ components
CLI: run every command as `pnpm exec astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- THEMES: palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app (`editor set <name> spacing tight`), never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page: `editor how "<ask>"` names the `set … --on <part>` line. No app yet: `astryx experimental theme preview app <dir>` makes a starter app that shows the theme. To make or change a theme (colors, fonts, corners, spacing, a look from a picture), prefer the experimental theme editor over hand-written theme files: `astryx experimental theme editor new <name> --like neutral`, then `editor set <name> <thing> <value>` or `editor how "<what you want>"`; wire it with `astryx theme add <name>`; after each change look at it with `astryx experimental theme editor show <name> --png` (takes pictures of real components) and open the PNGs it writes; a theme change is not done until you have looked at the pictures. In code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->

## Praxis Design System Extensions (NEW)

**Praxis Design System** by *Epic and Zen Yonder (EaZY)* extends Meta Astryx with **enacted behavioral logic** across three platform themes (`desktop`, `mobile`, `web`) and foldable/touch adaptations, authored with **StyleX (`@stylexjs/stylex`)**:

- **Workspace packages**:
  - `@praxis/themes` (`packages/praxis-themes`) — Three platform themes (`desktop`, `mobile`, `web`) extending `@astryxdesign/theme-neutral` with Light/Dark modes, StyleX variable tokens (`tokens.stylex.ts`), and tactile texture sheets (`textures.css`: SVG noise, micro-dot matrices, viewport grids, dotted parameter leaders).
  - `@praxis/core` (`packages/praxis-core`) — Re-exports all 174 `@astryxdesign/core` components (`astryx-all.ts`), adds `PraxisProvider` + `usePraxisBehavior` + `useDoubleClickReset`, customized behavioral components (`PraxisSlider`, `PraxisButton`, `PraxisSwitch`, `PraxisSegmented`, `PraxisKbd`, `PraxisAdaptiveDialog`), and NEW Praxis studio/tactile components (`RotaryKnob`, `VectorPad`, `InspectorPanel`, `ScrubNumberField`, `ColorSwatchPicker`, `AdaptiveCommandSurface`).
  - `@praxis/preview` (`apps/preview`) — Interactive documentation, live 174+ component workbench with readiness status (`Praxis Ready` / `NEW` / `Astryx Base`), cross-component relationship graph, real-time templates, and Theme Studio.
- **Behavioral rules**:
  - Always double-click / double-tap / `Alt+Click` any continuous control (`PraxisSlider`, `RotaryKnob`, `VectorPad`, `ScrubNumberField`) to reset to default.
  - Hold `Shift` during pointer drag for 10× fine scrubbing on Desktop/Web; support multi-touch pointer capture on touchscreens and Mobile.
  - Complex desktop panes (like `AdaptiveCommandSurface` Script Editor) collapse behind secondary drawers on Mobile in favor of a 1/4-screen AI Command Bar, and split cleanly in `foldable` posture.
  - Run `pnpm sync-catalog` after upgrading `@astryxdesign/core` to refresh `astryxCatalog.generated.ts`.
  - **Iconography rule**: NEVER use `Sparkles`, `Star`, or AI-cliché star/magic icons (`✨`, `★`, `✦`) anywhere in Praxis components, docs, templates, or demos. Always use concrete, domain-relevant icons (`Play`, `Plus`, `Layers`, `SlidersHorizontal`, `Terminal`, `Cpu`, `Command`, `Palette`, `Boxes`, `SunMedium`, `Contrast`, etc.).

