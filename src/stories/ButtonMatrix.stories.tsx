import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { ArrowRight, Plus } from 'lucide-react';
import { Button, Stack } from '@/components';
import type { ButtonVariant } from '@/components/actions/Button/Button';

const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'destructive'];
const sizes = ['small', 'medium', 'large'] as const;

const meta: Meta<typeof Button> = {
  tags: ['autodocs'],
  title: 'Components/Actions/Button Matrix',
  component: Button,
  parameters: { docs: { description: { component: 'Every variant × size, plus disabled and loading. Mirrors the 90-variant Button component set in the Figma library (Variant × Size × State).' } } },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const AllVariantsAndSizes: Story = {
  render: () => (
    <Stack gap="lg">
      {variants.map((v) => (
        <Stack key={v} direction="horizontal" gap="md" align="center" wrap>
          {sizes.map((s) => (
            <Button key={s} variant={v} size={s} leadingIcon={s === 'large' ? <Plus /> : undefined}>
              {v} {s}
            </Button>
          ))}
          <Button variant={v} disabled>Disabled</Button>
          <Button variant={v} loading>Loading</Button>
        </Stack>
      ))}
    </Stack>
  ),
};

export const WithIcons: Story = {
  args: { children: 'Continue', trailingIcon: <ArrowRight />, variant: 'primary' },
};

/** Interaction test: keyboard activation fires once per key press; loading blocks activation. */
export const KeyboardActivation: Story = {
  args: { children: 'Save changes', onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LoadingBlocksActivation: Story = {
  args: { children: 'Saving', loading: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
