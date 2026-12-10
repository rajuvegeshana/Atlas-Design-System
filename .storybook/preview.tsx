import type { Preview } from '@storybook/react';
import '@fontsource-variable/inter';
import '../src/themes/base.css';
import { ToastProvider } from '../src/components';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Atlas theme (sets data-theme, exactly as the app does)',
      toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) ?? 'light';
      document.documentElement.setAttribute('data-theme', theme);
      return (
        <ToastProvider>
          <div style={{ padding: 'var(--atlas-space-inset-xl)', background: 'var(--atlas-color-background-primary)', color: 'var(--atlas-color-text-primary)', minHeight: '100%' }}>
            <Story />
          </div>
        </ToastProvider>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { config: { rules: [{ id: 'region', enabled: false }] } },
    viewport: {
      viewports: {
        mobile: { name: 'Mobile 375', styles: { width: '375px', height: '812px' } },
        tablet: { name: 'Tablet 768', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'Desktop 1280', styles: { width: '1280px', height: '800px' } },
      },
    },
    options: { storySort: { order: ['Introduction', 'Foundations', 'Components', ['Actions', 'Forms', 'Data display', 'Feedback', 'Navigation', 'Layout']] } },
  },
};
export default preview;
