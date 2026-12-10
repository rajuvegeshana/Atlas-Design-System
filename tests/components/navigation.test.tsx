import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, DropdownMenu, Pagination, Tabs } from '@/components';
import { getPageRange } from '@/components/navigation/Pagination/Pagination';

const tabs = [
  { id: 'a', label: 'Overview', content: 'Overview panel' },
  { id: 'b', label: 'Activity', content: 'Activity panel' },
  { id: 'c', label: 'Settings', content: 'Settings panel' },
];

describe('Tabs', () => {
  it('follows the WAI-ARIA tabs pattern with roving focus', async () => {
    render(<Tabs aria-label="Project" items={tabs} />);
    const [first, second, third] = screen.getAllByRole('tab');
    expect(first).toHaveAttribute('aria-selected', 'true');
    expect(second).toHaveAttribute('tabindex', '-1');
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Activity panel');
    await userEvent.keyboard('{End}');
    expect(third).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(first).toHaveFocus();
  });

  it('does not select on focus in manual activation mode', async () => {
    render(<Tabs aria-label="Project" items={tabs} activation="manual" />);
    const [first, second] = screen.getAllByRole('tab');
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-selected', 'false');
    await userEvent.keyboard('{Enter}');
    expect(second).toHaveAttribute('aria-selected', 'true');
  });
});

describe('DropdownMenu', () => {
  const setup = () => {
    const onEdit = vi.fn();
    render(
      <DropdownMenu
        aria-label="Row actions"
        trigger={<Button>Actions</Button>}
        items={[
          { id: 'edit', label: 'Edit', onSelect: onEdit },
          { id: 'dup', label: 'Duplicate', disabled: true },
          { type: 'separator', id: 's' },
          { id: 'del', label: 'Delete', destructive: true },
        ]}
      />,
    );
    return { onEdit, trigger: screen.getByRole('button', { name: 'Actions' }) };
  };

  it('opens from the keyboard, skips disabled items and returns focus on Escape', async () => {
    const { trigger } = setup();
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const items = screen.getAllByRole('menuitem');
    expect(items[0]).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('runs the action and closes on Enter', async () => {
    const { onEdit, trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard('{Enter}');
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

describe('Pagination', () => {
  it('computes a compact page range with ellipses', () => {
    expect(getPageRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
    // Item count stays constant (7 with one sibling) so the control never jumps in width.
    expect(getPageRange(1, 20)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 20]);
    expect(getPageRange(10, 20)).toEqual([1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
    expect(getPageRange(20, 20)).toEqual([1, 'ellipsis', 16, 17, 18, 19, 20]);
    for (let p = 1; p <= 20; p++) expect(getPageRange(p, 20)).toHaveLength(7);
  });

  it('marks the current page and disables Previous on page 1', async () => {
    const onChange = vi.fn();
    render(<Pagination totalPages={10} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
});
