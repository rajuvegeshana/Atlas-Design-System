import { Stack } from '@/components';
import { CodeBlock, DocSection, PageHeader, Prose } from '../docs-ui';

export function GettingStarted() {
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Guide" title="Getting started" lead="Install, theme and compose NOVA in a React application." />
      <DocSection title="1. Install and import the styles">
        <CodeBlock language="bash" code={`npm install @nova/design-system lucide-react`} label="Install command" />
        <CodeBlock code={`// main.tsx
import '@nova/design-system/tokens.css'; // all token layers + themes
import '@nova/design-system/base.css';   // reset, typography, focus ring`} label="Style imports" />
      </DocSection>
      <DocSection title="2. Wrap your app">
        <CodeBlock
          code={`import { ThemeProvider, ToastProvider } from '@nova/design-system';

export function Root() {
  return (
    <ThemeProvider>        {/* sets data-theme on <html>, persists choice */}
      <ToastProvider>      {/* one live region for toasts */}
        <App />
      </ToastProvider>
    </ThemeProvider>
  );
}`}
          label="Providers"
        />
      </DocSection>
      <DocSection title="3. Compose components">
        <CodeBlock
          code={`import { Section, Stack, TextInput, Select, Button, ButtonGroup } from '@nova/design-system';

export function InviteForm() {
  return (
    <Section title="Invite a teammate" description="They will get an email with a join link.">
      <Stack as="form" gap="md" onSubmit={send}>
        <TextInput label="Work email" type="email" autoComplete="email" required />
        <Select label="Role" options={roles} defaultValue="editor" />
        <ButtonGroup aria-label="Form actions">
          <Button variant="outline" onClick={cancel}>Cancel</Button>
          <Button type="submit">Send invite</Button>
        </ButtonGroup>
      </Stack>
    </Section>
  );
}`}
          label="Composition example"
        />
      </DocSection>
      <DocSection title="4. Use tokens for custom UI">
        <Prose>
          <p>When you need something NOVA does not provide, build it with semantic tokens so it themes correctly. Never use primitives (<code>--nova-color-blue-600</code>) or raw values in product code.</p>
        </Prose>
        <CodeBlock
          language="css"
          code={`.usage-meter {
  padding: var(--nova-space-inset-lg);
  border: var(--nova-border-width-default) solid var(--nova-color-border-default);
  border-radius: var(--nova-radius-container);
  background: var(--nova-color-background-primary);
  color: var(--nova-color-text-secondary);
}`}
          label="Token usage in CSS"
        />
      </DocSection>
      <DocSection title="Local development of the system">
        <Stack gap="sm">
          <CodeBlock
            language="bash"
            code={`npm install
npm run dev              # documentation portal (this site)
npm run storybook        # component workshop on :6006
npm run tokens           # rebuild CSS/TS/Figma exports from /tokens
npm run qa               # tokens, typecheck, lint, style lint, token audit, tests, build`}
            label="Development commands"
          />
        </Stack>
      </DocSection>
    </div>
  );
}
