import { Alert, Badge, Card, Grid, Link, Stack } from '@/components';
import { registry } from '@/documentation/registry';
import { FIGMA_BUILT, FIGMA_COLLECTIONS, FIGMA_FILE_URL, FIGMA_STYLES } from '@/documentation/figma';
import { CodeBlock, DocSection, KeyValueTable, PageHeader, Prose } from '../docs-ui';

export function FigmaMapping() {
  const button = registry.find((d) => d.id === 'button')!;
  const built = Object.keys(FIGMA_BUILT);
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Practice" title="Figma mapping" lead="How the Figma library mirrors the code: variable collections mirror token layers, component sets mirror components, and component properties mirror props." />
      {FIGMA_FILE_URL ? (
        <Alert tone="success" title="Figma library generated">
          Generated through the Figma MCP integration (Plugin API): {FIGMA_COLLECTIONS.reduce((n, c) => n + c.count, 0)} variables in {FIGMA_COLLECTIONS.length} collections, {FIGMA_STYLES.text} text styles, {FIGMA_STYLES.effect} effect styles, {FIGMA_STYLES.grid} layout grid styles and {FIGMA_STYLES.icons} icon components. {built.length} of the {registry.length} components are built ({built.join(', ')}).{registry.length > built.length ? ` The other ${registry.length - built.length} are specified below but not yet built in Figma.` : ' Every component in the registry has a Figma counterpart.'} <Link href={FIGMA_FILE_URL} external>Open the Figma file</Link>
        </Alert>
      ) : (
        <Alert tone="info" title="Implementation guide">This page documents the intended Figma architecture. A native Figma library is only claimed where it was actually generated.</Alert>
      )}
      <DocSection title="Variable collections" description="Generated from tokens/build/figma-variables.json so Figma and CSS can never disagree.">
        <KeyValueTable
          caption="Figma variable collections"
          head={['Collection', 'Modes', 'Contents', 'Variables', 'In pickers?']}
          rows={FIGMA_COLLECTIONS.map((c) => [c.name, c.modes.join(' · '), c.note, c.count, c.name === 'Primitives' ? 'Hidden from pickers (no scopes)' : 'Yes'])}
        />
        <Prose>
          <ul>
            <li>Every Semantic and Component variable is an <strong>alias</strong>, exactly as in CSS (the only raw values are six transparent button fills and borders, and the Layout column counts). Switching a frame to Dark mode in Figma does what <code>data-theme="dark"</code> does in code.</li>
            <li>Variable <strong>scopes</strong> are set (fills, strokes, text, gap, radius) so the picker only offers relevant variables.</li>
            <li>Code syntax is set on each variable (<code>var(--atlas-…)</code>) so Dev Mode shows the real CSS variable.</li>
          </ul>
        </Prose>
      </DocSection>
      <DocSection title="Worked example: Button" description="Figma: Button component set → React: <Button>.">
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md">
          <Card padding="compact">
            <h3 className="atlas-text-heading-sm">Figma</h3>
            <CodeBlock language="text" label="Figma structure" code={`Component set: Button
  Variant  = Primary | Secondary | Tertiary | Outline | Ghost | Destructive
  Size     = Small | Medium | Large
  State    = Default | Hover | Pressed | Focus | Disabled
  ─ Label               (Text)
  ─ Leading icon        (Boolean)  → shows/hides icon layer
  ─ Leading icon glyph  (Instance swap, preferred: Icon/*)
  ─ Trailing icon       (Boolean)
  ─ Trailing icon glyph (Instance swap)
  ─ Loading             (Boolean)  → shows spinner layer
  fullWidth → set instance to Fill container
Fill:   button/primary/background   (Component var → Semantic → Primitive)
Radius: button/radius
Height: button/medium/height`} />
          </Card>
          <Card padding="compact">
            <h3 className="atlas-text-heading-sm">React</h3>
            <CodeBlock label="React equivalent" code={`<Button
  variant="primary"        // Variant
  size="medium"            // Size
  leadingIcon={<Save />}   // Leading icon + swap
  fullWidth={false}        // Fill container
  loading={false}          // Loading
  disabled={false}         // State = Disabled
>
  Save changes             {/* Label */}
</Button>
// Hover / Pressed / Focus are CSS states,
// so they exist only as Figma variants.`} />
          </Card>
        </Grid>
        <KeyValueTable caption="Button property mapping" head={['Figma property', 'Type', 'React prop', 'Note']} rows={button.figma.properties.map((p) => [p.name, <Badge key="t" size="small" variant="outline">{p.type}</Badge>, <code key="r">{p.reactProp}</code>, p.note ?? ''])} />
      </DocSection>
      <DocSection title="Mapping rules">
        <KeyValueTable
          caption="Figma to React mapping rules"
          head={['Figma concept', 'React concept', 'Rule']}
          rows={[
            ['Component set', 'Component', 'Same name, Title Case in Figma (Icon Button ↔ IconButton).'],
            ['Variant property', 'Union-typed prop', 'Values match after lower-casing: Primary ↔ "primary".'],
            ['State variant', 'CSS pseudo-class or prop', 'Hover/Pressed/Focus are design-only. Disabled/Error map to props; Loading is a boolean.'],
            ['Boolean property', 'Boolean prop or optional slot', 'Leading icon (Boolean) ↔ presence of leadingIcon.'],
            ['Text property', 'string / children', 'Label ↔ children; Title ↔ title.'],
            ['Instance swap', 'ReactNode prop', 'Icon swap ↔ icon={<Icon />}; preferred values limited to the Icon library.'],
            ['Nested instance', 'Composition', 'Dialog nests Button instances ↔ Dialog renders <Button>.'],
            ['Slot (instance swap of a local component)', 'children', 'Modal content slot ↔ Modal children.'],
            ['Variable mode', 'data-theme / media query', 'Semantic: Light/Dark ↔ [data-theme]. Layout: Mobile/Tablet/Desktop ↔ breakpoints.'],
          ]}
        />
      </DocSection>
      <DocSection title="All components">
        <KeyValueTable caption="Component sets and properties" head={['React', 'Figma component set', 'In Figma file', 'Properties', 'Nested']} rows={registry.map((d) => [d.name, d.figma.componentSet, FIGMA_BUILT[d.figma.componentSet] ? <Badge key="b" size="small" tone="success">Built · {FIGMA_BUILT[d.figma.componentSet]} variants</Badge> : <Badge key="b" size="small">Specified</Badge>, d.figma.properties.map((p) => `${p.name} (${p.type.toLowerCase().replace('_', ' ')})`).join(', '), d.figma.nested?.join(', ') ?? '—'])} />
      </DocSection>
      <DocSection title="Responsive patterns in Figma" description="Guidance for extending the file. The Layout collection, its three modes, the three grid styles and five page templates (Desktop, Tablet and Mobile) exist.">
        <Prose>
          <ul>
            <li>Page templates (Templates page) are built only from component instances with auto layout; padding and gaps are bound to <strong>Layout</strong> variables. Each frame sets its Layout mode, so Mobile applies 16px margins and gutters, Tablet 24/20 and Desktop 32/24.</li>
            <li>Page-specific content is swapped into the Content slot of Panel, Modal and Drawer, so templates never detach instances.</li>
            <li>Navigation Menu has a <strong>Breakpoint</strong> variant, because its structure (not only its values) changes. Sidebar Navigation uses a <strong>Collapsed</strong> variant for the same reason.</li>
            <li>Layout grid styles <code>Grid/Mobile (4)</code>, <code>Grid/Tablet (8)</code>, <code>Grid/Desktop (12)</code> are on the Layout page and match the Grid component: 16/16, 24/20 and 32/24 margin and gutter.</li>
          </ul>
        </Prose>
      </DocSection>
      <DocSection title="Code Connect">
        <Prose><p>With Figma Code Connect, each component set links to its React file so Dev Mode shows the real <code>&lt;Button variant="primary"&gt;</code> snippet instead of generated CSS. Atlas has a template for each of the 41 component sets and the 64 icons in <code>figma/code-connect/</code>, built from the property mapping above. They are type-checked and parsed in QA. Publishing needs a Figma Organization or Enterprise plan, which this file is not on, so they are not live in Dev Mode yet. Until then, each component set links to its source file on GitHub.</p></Prose>
        <Stack direction="horizontal" gap="sm" wrap><Badge tone="success">Variables: generated from tokens</Badge><Badge>{`Components: ${built.length} of ${registry.length} built`}</Badge><Badge tone="warning">Code Connect: 105 templates written, not published (plan)</Badge></Stack>
      </DocSection>
    </div>
  );
}
