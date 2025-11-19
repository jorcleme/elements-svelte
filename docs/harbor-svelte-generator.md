# Harbor Svelte Generator

This note explains how `scripts/generate-svelte-components.ts` turns Harbor's Web Components into Svelte-first building blocks with strong IDE support.

## What the script consumes

- `@harbor/elements/dist/docs.json` provides the authoritative list of components, props, slots, and custom events exposed by Harbor's Stencil build.
- The output folder `src/lib/components` is recreated on each run so the generated files always reflect the latest metadata.

## Generation flow

1. Load the docs JSON with native ESM resolution to stay in sync with Harbor's published package.
2. Remove the previous `src/lib/components` tree and recreate it so stale components cannot linger.
3. Emit `component-helpers.ts`, `index.ts`, and `register.ts`, which handle element registration and re-export ergonomics.
4. Iterate over every Harbor component, producing a companion `Hbr*.svelte` file that wraps the Custom Element.
5. Report how many wrappers were generated so CI logs and local runs are easy to scan.

## Inside each generated component

- **Type bridging:** Imports `JSX.IntrinsicElements[tag]` from Harbor so prop names, value types, and event payloads stay in sync with Stencil.
- **Svelte 5 runes:** Uses `$props`, `$derived`, and `$effect` so the wrapper feels native in modern Svelte projects.
- **Native event passthrough:** Adds handlers like `onclick` or `onfocus` from `HTMLElementEventMap`, enabling standard DOM events alongside Harbor-specific ones.
- **Custom Harbor events:** Builds typed handler props (`onhbr-change`, etc.) and forwards them through a Svelte dispatcher for store-friendly ergonomics.
- **Lazy registration:** Calls `ensureCustomElement` on first use so developers never worry about `defineCustomElement` wiring.
- **Element ref hook:** Exposes `elementRef` for direct DOM access without breaking reactivity.
- **Snippet-based slots:** Converts Harbor's slot metadata into Svelte snippet props, enabling IDE auto-complete for slot names and keeping markup ergonomic.

## Component helpers

- `ensureCustomElement` inspects the loaded module, invokes `defineCustomElement` (or its default export), and guards against duplicate registrations.
- `createEventForwarder` attaches listeners for the subset of Harbor events a component emits, routing them into Svelte's dispatcher plus any user-supplied callbacks.

## Developer experience wins

- All props, events, and slots are statically typed, so editors surface completions and inline docs pulled straight from Harbor.
- Because the wrappers use real Svelte components, developers get standard template syntax, snippet auto-complete, and hover documentation without thinking about Custom Elements.
- Opt-in registration via the `register` prop keeps SSR safe while loading definitions only when needed.
- The shared `index.ts` makes importing consistent: `import { HbrButton } from '$lib/components';` Just works with tree-shaking-friendly exports.

## Running the generator

```bash
npx tsx scripts/generate-svelte-components.ts
```

Re-run the script whenever Harbor ships new metadata or when adjusting the generator itself. The updated files are deterministic, so changes are easy to review in git or CI.
