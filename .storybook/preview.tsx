import type { Preview } from '@storybook/react-vite';
import { ThemeProvider } from '../src/ThemeProvider';
export default {
  globalTypes: { theme: { toolbar: { title: 'Theme', icon: 'paintbrush', items: ['dark','light'], dynamicTitle: true } } },
  initialGlobals: { theme: 'dark' },
  parameters: { layout: 'fullscreen', options: { storySort: { order: ['Dashboard','Components'] } } },
  decorators: [(Story, ctx) => <ThemeProvider mode={ctx.globals.theme} theme={ctx.parameters.rigTheme}><div style={{minHeight:'100vh',padding:ctx.title.startsWith('Dashboard') ? 0 : 24}}><Story /></div></ThemeProvider>]
} satisfies Preview;
