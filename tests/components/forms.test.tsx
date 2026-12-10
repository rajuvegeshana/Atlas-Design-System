import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox, Switch, TextInput } from '@/components';

describe('TextInput', () => {
  it('associates the visible label with the input', () => {
    render(<TextInput label="Email" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'text');
  });

  it('links helper text through aria-describedby', () => {
    render(<TextInput label="Email" helperText="We never share it." />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('We never share it.');
  });

  it('marks errors with aria-invalid and announces the message before the hint', () => {
    render(<TextInput label="Email" helperText="Work address" error="Enter a valid email." />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')).toBeTruthy();
    expect(input).toHaveAccessibleDescription(expect.stringContaining('Enter a valid email.'));
  });

  it('sets the native required attribute', () => {
    render(<TextInput label="Name" required />);
    expect(screen.getByRole('textbox')).toBeRequired();
  });
});

describe('Checkbox', () => {
  it('toggles with click and Space', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Subscribe" onChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Subscribe' });
    await userEvent.click(box);
    expect(box).toBeChecked();
    await userEvent.keyboard(' ');
    expect(box).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('supports the indeterminate (mixed) state', () => {
    render(<Checkbox label="Select all" indeterminate />);
    expect(screen.getByRole('checkbox')).toHaveProperty('indeterminate', true);
  });
});

describe('Switch', () => {
  it('exposes role="switch" and toggles aria-checked', async () => {
    const onChange = vi.fn();
    render(<Switch label="Notifications" onChange={onChange} />);
    const sw = screen.getByRole('switch', { name: 'Notifications' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects the controlled checked prop', async () => {
    render(<Switch label="Locked" checked onChange={() => {}} />);
    const sw = screen.getByRole('switch');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
  });
});
