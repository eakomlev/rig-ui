import type { Meta, StoryObj } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import { Dashboard } from '../demo/Dashboard';
import type { RigTheme } from '../src/ThemeProvider';
export default {
  title:'Dashboard/Pump station', component:Dashboard,
  render: function Station() {
    const [,updateGlobals] = useGlobals();
    return <Dashboard setTheme={theme=>updateGlobals({theme})}/>;
  }
} satisfies Meta<typeof Dashboard>;
export const Live: StoryObj<typeof Dashboard> = {};
export const CustomTheme: StoryObj<typeof Dashboard> = {
  parameters: {
    rigTheme: {
      fontSize: 16,
      fontFamily: 'Arial, sans-serif',
      colors: { dark: { accent: '#a8c6ff' }, light: { accent: '#244bac' } }
    } satisfies RigTheme
  }
};
