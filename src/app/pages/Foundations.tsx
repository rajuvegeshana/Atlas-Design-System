import type { ReactNode } from 'react';
import { Search, Plus, Settings, Bell, Trash2, Edit3, Download, Upload, Filter, ChevronDown, ArrowRight, Check, X, Info, AlertTriangle, User, Users, Calendar, Lock, Mail } from 'lucide-react';
import { Grid, Card, Stack, Badge, Button, Alert, Link, TextInput } from '@/components';
import { tokens, type TokenRecord } from '@/tokens/generated/tokens';
import { foundationPages } from '../navigation';
import { DocSection, KeyValueTable, PageHeader, Prose } from '../docs-ui';
import { NotFound } from './NotFound';
import { contrast } from '@/utilities/color';

import { TokenValue } from './ComponentPage';

const byPrefix = (p: string) => tokens.filter((t) => t.name.startsWith(p));
const hues = ['gray', 'blue', 'green', 'red', 'amber', 'cyan'];

function Swatch({ t }: { t: TokenRecord }) {
  const hex = String(t.resolved.light);
  const onWhite = contrast(hex.slice(0, 7), '#FFFFFF');
  return (
    <figure className="docs-swatch">
      <div className="docs-swatch__color" style={{ background: hex }} />
      <figcaption>
        <code>{t.name.replace('color.', '')}</code>
        <span className="atlas-text-secondary">{hex}</span>
        <span className="atlas-text-secondary">{onWhite.toFixed(1)}:1 on white</span>
      </figcaption>
    </figure>
  );
}

function Colors() {
  return (
    <>
      <Prose>
        <p>
          Atlas’s palette is deliberately small: a <strong>cool neutral</strong> that carries 90% of the interface, one <strong>brand blue</strong> reserved for action, selection and focus, and four <strong>feedback hues</strong>. Restraint is what makes the accent meaningful: if blue appears, it is interactive or selected.
        </p>
        <p>
          Each hue has 11–14 steps tuned so that the same step number behaves the same way across hues: <code>600</code> is the first step that passes 4.5:1 text contrast on white, <code>50</code> is a surface tint, <code>200</code> a border on that tint, and <code>700–800</code> text on that tint. That predictability is what lets semantic tokens be defined by rule rather than eye.
        </p>
      </Prose>
      {hues.map((h) => (
        <DocSection key={h} title={h[0].toUpperCase() + h.slice(1)}>
          <div className="docs-swatches">{byPrefix(`color.${h}.`).map((t) => <Swatch key={t.name} t={t} />)}</div>
        </DocSection>
      ))}
      <DocSection title="Semantic colour roles" description="Product code uses these roles, never the palette. Each role has a light and dark value; switching theme swaps only this layer.">
        <KeyValueTable
          caption="Semantic colour tokens"
          head={['Token', 'Light', 'Dark', 'Purpose']}
          rows={tokens.filter((t) => t.layer === 'semantic' && t.type === 'color').map((t) => [<code key="n">{t.name}</code>, <TokenValue key="l" value={t.resolved.light} type="color" />, <TokenValue key="d" value={t.resolved.dark} type="color" />, t.description])}
        />
      </DocSection>
    </>
  );
}

const typeRoles = ['display', 'heading-xl', 'heading-lg', 'heading-md', 'heading-sm', 'body-lg', 'body-md', 'body-sm', 'label-md', 'label-sm', 'overline'];
function Typography() {
  return (
    <>
      <Prose>
        <p>
          <strong>Inter</strong> (variable) is used for all UI text: it was drawn for screens, has tabular figures for data, and holds up at 12px. The scale is a ~1.2 ratio rounded to even pixels, anchored at <strong>14px for dense UI</strong> and <strong>16px for reading</strong>. Every line height is a multiple of 4px so text sits on the spacing grid.
        </p>
        <p>
          Roles, not sizes, are the API. Product code asks for <code>heading-md</code>, not 20px. <code>display</code> and <code>heading-xl</code> are responsive tokens: they step down on tablet and mobile so headlines do not wrap into walls of text.
        </p>
      </Prose>
      <div className="docs-type-specimens">
        {typeRoles.map((r) => {
          const size = tokens.find((t) => t.name === `typography.${r}.font-size`);
          const lh = tokens.find((t) => t.name === `typography.${r}.line-height`);
          const w = tokens.find((t) => t.name === `typography.${r}.font-weight`);
          return (
            <div key={r} className="docs-type-row">
              <div className="docs-type-row__meta">
                <code>{r}</code>
                <span className="atlas-text-secondary">
                  {size?.modes ? `${size.modes.mobile} → ${size.modes.desktop}` : size?.resolved.light} / {lh?.modes ? `${lh.modes.mobile} → ${lh.modes.desktop}` : lh?.resolved.light} · {w?.resolved.light}
                </span>
              </div>
              <p className={`atlas-text-${r}`}>Ship accessible products faster</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Spacing() {
  return (
    <>
      <Prose>
        <p>
          A <strong>4px base grid</strong> with a scale that grows in finer steps where UI needs precision (2, 4, 6, 8, 12) and coarser steps where layout needs rhythm (32, 48, 64, 96). Primitives are named by pixel value so the scale documents itself.
        </p>
        <p>
          Components consume three semantic families: <code>space.inset.*</code> (padding inside a container), <code>space.stack.*</code> (vertical gaps between siblings) and <code>space.inline.*</code> (horizontal gaps). Naming the <em>intent</em> means a density change can retune insets without touching layout gaps.
        </p>
      </Prose>
      <div className="docs-space-scale">
        {byPrefix('spacing.').map((t) => (
          <div key={t.name} className="docs-space-row">
            <code>{t.name}</code>
            <span className="docs-space-bar" style={{ width: String(t.resolved.light) }} />
            <span className="atlas-text-secondary">{t.resolved.light}</span>
          </div>
        ))}
      </div>
      <DocSection title="Semantic spacing">
        <KeyValueTable caption="Semantic spacing tokens" head={['Token', 'Aliases', 'Value']} rows={byPrefix('space.').map((t) => [<code key="n">{t.name}</code>, <code key="r">{t.references.join(', ')}</code>, String(t.resolved.light)])} />
      </DocSection>
    </>
  );
}

function Layout() {
  return (
    <>
      <Prose>
        <p>
          The layout grid is <strong>4 columns on mobile, 8 on tablet, 12 on desktop</strong>, chosen because 12 divides into halves, thirds and quarters, and 8 and 4 keep the same proportions at smaller widths. Gutters and page margins are responsive tokens in the Layout collection (Mobile / Tablet / Desktop modes in Figma).
        </p>
      </Prose>
      <KeyValueTable
        caption="Responsive layout tokens"
        head={['Token', 'Mobile (<768)', 'Tablet (768–1023)', 'Desktop (≥1024)', 'Purpose']}
        rows={byPrefix('layout.').map((t) => [<code key="n">{t.name}</code>, String(t.modes?.mobile), String(t.modes?.tablet), String(t.modes?.desktop), t.description])}
      />
      <DocSection title="Live grid" description="Resize the window: the columns below are the real Grid component reading the layout tokens.">
        <div className="docs-grid-demo">{Array.from({ length: 12 }, (_, i) => <span key={i}>{i + 1}</span>)}</div>
      </DocSection>
      <DocSection title="Container widths">
        <KeyValueTable caption="Container sizes" head={['Size', 'Max width', 'Use']} rows={[['small', '720px', 'Forms, articles, settings'], ['medium', '1048px', 'Detail pages with a side panel'], ['large', '1392px', 'Default app pages'], ['full', 'none', 'Dashboards, data-dense tools']]} />
      </DocSection>
    </>
  );
}

function Radius() {
  return (
    <>
      <Prose>
        <p>
          Radius encodes <strong>scale</strong>: the bigger the surface, the larger the radius, so nested shapes look concentric. Controls use 6px, containers 8px, overlays 12px, and pills are fully rounded. Components reference roles (<code>radius.control</code>), never sizes.
        </p>
      </Prose>
      <Grid minItemWidth="var(--atlas-width-overlay-sm)" gap="md">
        {byPrefix('radius.').filter((t) => t.layer === 'semantic').map((t) => (
          <Card key={t.name} padding="compact">
            <div className="docs-radius-demo" style={{ borderRadius: `var(${t.cssVar})` }} />
            <code>{t.name}</code>
            <span className="atlas-text-secondary">{t.resolved.light} · {t.description}</span>
          </Card>
        ))}
      </Grid>
    </>
  );
}

function Elevation() {
  return (
    <>
      <Prose>
        <p>
          Atlas is mostly flat: hierarchy comes from borders and background steps first. Shadows are reserved for things that <strong>float above</strong> content, in four levels. In dark mode shadows are nearly invisible against dark surfaces, so the dark elevation tokens add a faint 1px light ring and stronger shadow opacity instead of simply reusing the light values.
        </p>
      </Prose>
      <div className="docs-elevation">
        {byPrefix('elevation.').map((t) => (
          <div key={t.name} className="docs-elevation__card" style={{ boxShadow: `var(${t.cssVar})` }}>
            <strong>{t.name}</strong>
            <span className="atlas-text-secondary">{t.description}</span>
          </div>
        ))}
      </div>
    </>
  );
}

const Icons = { Search, Plus, Settings, Bell, Trash2, Edit3, Download, Upload, Filter, ChevronDown, ArrowRight, Check, X, Info, AlertTriangle, User, Users, Calendar, Lock, Mail };
const iconNames = Object.keys(Icons) as Array<keyof typeof Icons>;
function Iconography() {
  return (
    <>
      <Prose>
        <p>
          Atlas uses <Link href="https://lucide.dev" external>Lucide</Link>: an open-source, consistent 24px grid set with 2px strokes that matches Inter’s weight. Icons render at three sizes tied to control sizes (16 / 18 / 20px via <code>control.icon.*</code>) and inherit <code>currentColor</code> so they theme automatically.
        </p>
        <ul>
          <li>Icons inside labelled controls are decorative (<code>aria-hidden</code>).</li>
          <li>Icon-only controls must have an accessible name (IconButton enforces this in TypeScript).</li>
          <li>Use one icon per concept everywhere: trash means delete, never archive.</li>
        </ul>
      </Prose>
      <div className="docs-icon-grid">
        {iconNames.map((n) => {
          const Icon = Icons[n];
          return (
            <div key={n} className="docs-icon-cell">
              <Icon aria-hidden="true" />
              <code>{n}</code>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Motion() {
  return (
    <>
      <Prose>
        <p>
          Motion explains change; it never decorates. Durations are short (100–300ms) and scale with the distance travelled: colour changes are <em>fast</em>, menus are <em>moderate</em>, dialogs and drawers are <em>slow</em>. Elements entering decelerate, elements leaving accelerate.
        </p>
        <p>
          <strong>Reduced motion</strong> is handled in the token layer: under <code>prefers-reduced-motion: reduce</code> the semantic durations become 0ms, so every component that uses them stops animating with no component-level code. Looping indicators (spinners) slow down instead of stopping, so they still communicate activity.
        </p>
      </Prose>
      <KeyValueTable caption="Motion tokens" head={['Token', 'Value', 'Reduced motion', 'Use']} rows={byPrefix('motion.').map((t) => [<code key="n">{t.name}</code>, String(t.resolved.light), t.name.includes('duration') && !t.name.includes('instant') ? (t.name.includes('loop') ? '1600ms' : '0ms') : '—', t.description])} />
      <DocSection title="Try it">
        <div className="docs-motion-demo">
          {['fast', 'moderate', 'slow'].map((d) => (
            <button key={d} type="button" className="docs-motion-demo__item" style={{ transitionDuration: `var(--atlas-motion-duration-${d})` }}>
              {d}
            </button>
          ))}
        </div>
        <p className="atlas-text-secondary">Hover or focus each box to see the duration.</p>
      </DocSection>
    </>
  );
}

function Breakpoints() {
  return (
    <>
      <Prose>
        <p>
          Three layout modes cover the products Atlas serves. Breakpoints are <strong>mobile-first min-widths</strong>; components adapt their structure, not just their size, at each one.
        </p>
      </Prose>
      <KeyValueTable caption="Breakpoints" head={['Mode', 'Range', 'Columns', 'Typical changes']} rows={[['Mobile', '< 768px', '4', 'Single column, drawers for navigation, bottom-sheet modals, stacked tables, back-link breadcrumbs, 16px inputs to prevent zoom'], ['Tablet', '768–1023px', '8', 'Two-column grids, side-by-side form fields, hamburger top navigation'], ['Desktop', '≥ 1024px', '12', 'Persistent sidebar, full navigation bar, horizontal data lists, full pagination']]} />
      <KeyValueTable caption="Breakpoint primitives" head={['Token', 'Value']} rows={byPrefix('breakpoint.').map((t) => [<code key="n">{t.name}</code>, String(t.resolved.light)])} />
      <Alert tone="info" title="Why not use variables in media queries?">CSS cannot read custom properties inside <code>@media</code>. The breakpoint tokens are exported for JavaScript (<code>useBreakpoint()</code>) and documentation, and the CSS uses the same literal values. <code>npm run lint:styles</code> allows raw pixel values only in media queries.</Alert>
    </>
  );
}

function Focus() {
  return (
    <>
      <Prose>
        <p>
          One focus treatment for the whole system: a <strong>2px ring in border.focus, offset by 2px</strong>, shown only for keyboard users via <code>:focus-visible</code>. The offset gap means the ring contrasts against both the control and the page, and border.focus is tested at ≥3:1 against every background in both themes (WCAG 2.4.11 / 1.4.11).
        </p>
        <p>Interactive states use a consistent ladder: <em>hover</em> one step darker (or a translucent ghost fill), <em>active</em> two steps, <em>selected</em> uses the brand tint, <em>disabled</em> uses dedicated disabled tokens rather than opacity so contrast is predictable.</p>
      </Prose>
      <Card>
        <Stack direction="horizontal" gap="md" wrap>
          <Button>Tab to me</Button>
          <Button variant="outline">Then me</Button>
          <TextInput label="And this field" hideLabel placeholder="Focus ring on the field shell" />
          <Link href="#/foundations/focus">And this link</Link>
        </Stack>
      </Card>
      <KeyValueTable caption="Focus tokens" head={['Token', 'Value']} rows={[...byPrefix('focus.'), ...tokens.filter((t) => t.name === 'color.border.focus')].map((t) => [<code key="n">{t.name}</code>, <TokenValue key="v" value={t.resolved.light} type={t.type} />])} />
    </>
  );
}

const pages: Record<string, { lead: string; body: () => ReactNode }> = {
  colors: { lead: 'A neutral foundation, one accent, four feedback hues, all contrast-checked in both themes.', body: Colors },
  typography: { lead: 'A role-based type scale on a 4px rhythm, responsive at the top end.', body: Typography },
  spacing: { lead: 'A 4px grid with semantic inset, stack and inline families.', body: Spacing },
  layout: { lead: 'A 4 / 8 / 12-column responsive grid with tokenised gutters and margins.', body: Layout },
  radius: { lead: 'Radius scales with surface size so nested shapes stay concentric.', body: Radius },
  elevation: { lead: 'Flat by default; four shadow levels for floating surfaces, tuned per theme.', body: Elevation },
  iconography: { lead: 'Lucide icons at three sizes, decorative by default, consistent meaning.', body: Iconography },
  motion: { lead: 'Short, purposeful motion with reduced-motion handled in tokens.', body: Motion },
  breakpoints: { lead: 'Mobile, tablet and desktop modes that change structure, not just scale.', body: Breakpoints },
  focus: { lead: 'A single, high-contrast focus ring and a predictable interaction state ladder.', body: Focus },
};

export function Foundations({ id }: { id: string }) {
  const page = pages[id];
  const meta = foundationPages.find((p) => p.id === id);
  if (!page || !meta) return <NotFound />;
  const Body = page.body;
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Foundations" title={meta.label} lead={page.lead} meta={<Badge variant="outline">{tokens.length} tokens power these foundations</Badge>} />
      <Body />
    </div>
  );
}
