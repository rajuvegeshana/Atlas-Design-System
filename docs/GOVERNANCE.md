# Governance

The portal's Governance section has the full guidance. This is the short version. Owners, proposals and dates in the portal are demonstration data.

## Contribution model

Federated: the core team owns the foundations and primitives, and product teams contribute composites and patterns through a proposal.

1. **Propose:** open a proposal (template in the portal) with the problem, evidence from at least two teams, existing alternatives considered, and a rough API.
2. **Design review:** check against foundations, the Figma spec and the token needs. Use existing tokens or justify new semantic ones.
3. **Build:** registry entry first, then component, CSS (tokens only), tests and stories. The Figma component set is built in parallel.
4. **Accessibility review:** keyboard model, axe, contrast, and a screen-reader pass before the component becomes stable.
5. **Release as experimental:** after two minor releases with at least two adopting teams and no API changes, promote to stable.

## Versioning

One semantic version covers the package, the tokens and the Figma library.

| Change | Bump |
| --- | --- |
| Remove or rename a component, prop, token or variant value; change default behaviour | Major |
| New component, prop, variant, token or mode; deprecation notice | Minor |
| Bug fix, visual fix within the token contract, docs | Patch |

## Lifecycle and deprecation

`proposed → experimental → stable → deprecated → removed`

- Deprecations ship in a minor release with a dev-only console warning (see `Card` `elevated`), a replacement, and a migration note in the changelog.
- Removal waits at least one major release. The dashboard lists deprecated APIs and their usage.

## Naming standards

- Components are nouns in PascalCase (`DropdownMenu`). Figma uses the Title Case equivalent (`Dropdown Menu`).
- Props are camelCase. Booleans read as adjectives (`disabled`, `fullWidth`). Variants use shared unions (`size: 'small' | 'medium' | 'large'`).
- Tokens follow `{category}.{role}.{variant}.{state}` (see `docs/TOKENS.md`).
- CSS classes are `atlas-{block}__{element}--{modifier}`. Private custom properties are `--_name`.

## Review checklist (abbreviated)

- **Design:** uses existing foundations; every state is designed (hover, focus, disabled, error, loading, empty); works in light and dark at 375, 768 and 1280px.
- **Accessibility:** follows an APG pattern or a native element; keyboard complete; focus visible; contrast tested; target size ≥ 24px; respects reduced motion.
- **Engineering:** typed props using shared unions; controlled and uncontrolled support; ref forwarding; no raw values (`lint:styles` passes); tests and stories present.
- **Docs:** registry entry complete, including when to use and when not to, do's and don'ts, keyboard table, Figma mapping and code example.

## Release process

1. Run `npm run qa` (tokens, audits, typecheck, lint, tests, build, e2e, Storybook).
2. Write changelog entries for three audiences. The AI-ops page drafts them from the changelog data.
3. Tag and publish the package and the Storybook and portal builds.
4. Sync Figma variables and publish the library with the same version in the description.
5. Announce to product teams, with migration notes for any deprecations.

## Ownership

Each component has an owning team in the registry, shown in the portal and dashboard. Core components are owned by the core team; contributed components are co-owned by the contributing team for the first two releases.
