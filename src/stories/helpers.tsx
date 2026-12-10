import type { ArgTypes } from '@storybook/react';
import { defaultsOf, type ComponentDoc, type ControlValue } from '@/documentation/registry';

/** Storybook argTypes derived from the registry playground controls (single source of truth). */
export function argTypesFor(doc: ComponentDoc): ArgTypes {
  return Object.fromEntries(
    doc.playground.controls.map((c) => [
      c.name,
      c.type === 'select'
        ? { control: 'select', options: c.options, name: c.label ?? c.name }
        : c.type === 'boolean'
          ? { control: 'boolean', name: c.label ?? c.name }
          : c.type === 'number'
            ? { control: { type: 'number', min: c.min, max: c.max }, name: c.label ?? c.name }
            : { control: 'text', name: c.label ?? c.name },
    ]),
  );
}

export function metaFor(doc: ComponentDoc) {
  const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
  const description = [
    doc.description,
    `**Status:** ${doc.status} · v${doc.version} · ${doc.tier} · Figma: \`${doc.figma.componentSet}\``,
    `### When to use\n${bullets(doc.whenToUse)}`,
    `### When not to use\n${bullets(doc.whenNotToUse)}`,
    `### Do\n${bullets(doc.dos)}`,
    `### Don't\n${bullets(doc.donts)}`,
    `### Keyboard\n${doc.accessibility.keyboard.map((k) => `- **${k.keys}**: ${k.action}`).join('\n') || '- Not interactive.'}`,
    `### Accessibility notes\n${bullets(doc.accessibility.notes)}`,
  ].join('\n\n');
  return {
    args: defaultsOf(doc.playground.controls),
    argTypes: argTypesFor(doc),
    render: (args: Record<string, ControlValue>) => <>{doc.playground.render(args)}</>,
    parameters: {
      docs: {
        description: { component: description },
        source: { transform: (_: string, ctx: { args: Record<string, ControlValue> }) => doc.playground.code(ctx.args) },
      },
    },
  };
}
