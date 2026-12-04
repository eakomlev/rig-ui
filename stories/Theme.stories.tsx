import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThemeProvider } from '../src/ThemeProvider';
import { Metric } from '../src/Metric';
import { Status } from '../src/Status';

const meta = {
  title: 'Components/ThemeProvider',
  component: ThemeProvider,
  args: {mode:'light',children:'Controller online'},
  argTypes:{mode:{control:'select',options:['light','dark']},theme:{control:'object'}}
  
} satisfies Meta<typeof ThemeProvider>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
export const CustomTheme: StoryObj<typeof meta> = {
  args: {
    theme: {
      fontSize: 16,
      fontFamily: 'Arial, sans-serif',
      monoFontFamily: 'ui-monospace, monospace',
      colors: {
        dark: { panel: '#202438', ok: '#a8d7ff' },
        light: { panel: '#eef3ff', ok: '#164b80' }
      }
    },
    children: <Metric label="Discharge pressure" value="6.42" unit="bar" detail={<Status>Running</Status>} />
  }
};
