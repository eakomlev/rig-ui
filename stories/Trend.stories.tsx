import type { Meta, StoryObj } from '@storybook/react-vite';

import { Trend } from '../src/Trend';

const meta = {
  title: 'Components/Trend',
  component: Trend,
  args: {samples:Array.from({length:61},(_,i)=>6.1+i*.005+.1*Math.sin(i/4)),min:5.8,max:6.8,setpoint:6.4,unit:'bar'},
  
  
} satisfies Meta<typeof Trend>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
