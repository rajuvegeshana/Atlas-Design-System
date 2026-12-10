import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert, Button, Modal, Table, Tooltip } from '@/components';

function ModalHarness({ onClose = () => {} }: { onClose?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal open={open} onClose={() => { setOpen(false); onClose(); }} title="Rename project" footer={<Button>Save</Button>}>
        <input aria-label="Project name" />
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('is a labelled modal dialog that traps focus and restores it on Escape', async () => {
    render(<ModalHarness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    await userEvent.click(opener);
    const dialog = screen.getByRole('dialog', { name: 'Rename project' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });
});

describe('Alert', () => {
  it('is silent by default and uses role=alert only when assertive', () => {
    const { rerender } = render(<Alert title="Saved">Done</Alert>);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    rerender(<Alert tone="error" live="assertive" title="Failed">Retry</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });

  it('calls onDismiss from the close button', async () => {
    const onDismiss = vi.fn();
    render(<Alert dismissible onDismiss={onDismiss} title="Note" />);
    await userEvent.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe('Tooltip', () => {
  it('describes its trigger on keyboard focus and hides on Escape', async () => {
    render(<Tooltip content="Copy link" delay={0}><button type="button">Share</button></Tooltip>);
    await userEvent.tab();
    const trigger = screen.getByRole('button', { name: 'Share' });
    expect(trigger).toHaveFocus();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy link');
    expect(trigger).toHaveAccessibleDescription('Copy link');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});

describe('Table', () => {
  type Row = { id: string; name: string; seats: number };
  const rows: Row[] = [{ id: '1', name: 'Beta', seats: 5 }, { id: '2', name: 'Alpha', seats: 12 }, { id: '3', name: 'Gamma', seats: 1 }];
  const columns = [
    { key: 'name', header: 'Name', render: (r: Row) => r.name, sortValue: (r: Row) => r.name },
    { key: 'seats', header: 'Seats', render: (r: Row) => r.seats, sortValue: (r: Row) => r.seats, align: 'end' as const },
  ];
  const names = () => screen.getAllByRole('row').slice(1).map((r) => within(r).getAllByRole('cell')[0].textContent);

  it('sorts with aria-sort feedback', async () => {
    render(<Table caption="Workspaces" columns={columns} rows={rows} getRowId={(r) => r.id} />);
    const header = screen.getByRole('columnheader', { name: /name/i });
    expect(header).toHaveAttribute('aria-sort', 'none');
    await userEvent.click(within(header).getByRole('button'));
    expect(header).toHaveAttribute('aria-sort', 'ascending');
    expect(names()).toEqual(['Alpha', 'Beta', 'Gamma']);
    await userEvent.click(within(header).getByRole('button'));
    expect(header).toHaveAttribute('aria-sort', 'descending');
    expect(names()).toEqual(['Gamma', 'Beta', 'Alpha']);
  });

  it('selects rows and reflects partial selection in the header checkbox', async () => {
    const onSelectionChange = vi.fn();
    render(<Table caption="Workspaces" columns={columns} rows={rows} getRowId={(r) => r.id} selectable onSelectionChange={onSelectionChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select row 1' }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['1']);
    expect(screen.getByRole('checkbox', { name: 'Select all rows' })).toHaveProperty('indeterminate', true);
  });

  it('shows the empty state when there are no rows', () => {
    render(<Table caption="Workspaces" columns={columns} rows={[]} getRowId={(r) => r.id} emptyState="No workspaces yet" />);
    expect(screen.getByText('No workspaces yet')).toBeInTheDocument();
  });
});
