import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinearMeter } from '../src/LinearMeter';

const meta = {
  title:'Components/LinearMeter', component:LinearMeter,
  args:{label:'Drive load',value:68,min:0,max:100,unit:'%'},
  
} satisfies Meta<typeof LinearMeter>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Pressure: Story = { args:{label:'Pressure',value:6.42,max:8,unit:'bar'} };
