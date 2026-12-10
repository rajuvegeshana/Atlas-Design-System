import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import axe from 'axe-core';
import { registry, defaultsOf } from '@/documentation/registry';
import { ToastProvider } from '@/components';

/**
 * Runs axe-core (WCAG 2.0/2.1/2.2 A + AA rules) against every component's default playground render.
 * jsdom has no layout engine, so colour-contrast is disabled here and covered by tests/contrast.test.ts
 * against resolved tokens instead. This catches structural issues: names, roles, ARIA validity, labels.
 */
const run = async (container: HTMLElement) =>
  axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });

describe('axe: component defaults', () => {
  it.each(registry.map((d) => [d.name, d] as const))('%s has no axe violations', async (_name, doc) => {
    const { container } = render(<ToastProvider>{doc.playground.render(defaultsOf(doc.playground.controls))}</ToastProvider>);
    const result = await run(container);
    const summary = result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
    expect(summary).toEqual([]);
  });
});

describe('axe: open overlays', () => {
  it('open Modal has no violations', async () => {
    const { Modal, Button } = await import('@/components');
    render(<Modal open onClose={() => {}} title="Delete project" description="This cannot be undone." footer={<Button variant="destructive">Delete</Button>}><p>Body</p></Modal>);
    const result = await run(document.body);
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it('open Dropdown Menu has no violations', async () => {
    const { DropdownMenu, Button } = await import('@/components');
    render(<DropdownMenu open onOpenChange={() => {}} aria-label="Actions" trigger={<Button>Actions</Button>} items={[{ id: 'a', label: 'Edit' }, { type: 'separator', id: 's' }, { id: 'b', label: 'Delete', destructive: true }]} />);
    const result = await run(document.body);
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});
