import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinearProgress } from '../src/LinearProgress';

const meta = {
  title:'Components/LinearProgress', component:LinearProgress,
  args:{label:'Sensor calibration', value:65},
  
} satisfies Meta<typeof LinearProgress>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Indeterminate: Story = { args:{value:undefined} };
