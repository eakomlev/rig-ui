import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from '../src/Alert';

const meta = {
  title:'Components/Alert', component:Alert,
  args:{title:'High discharge pressure', severity:'warning', children:'PT–101 · 6.42 bar / 6.40 bar'},
  
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Error: Story = { args:{severity:'error',title:'Connection lost',children:'PLC–04'} };
