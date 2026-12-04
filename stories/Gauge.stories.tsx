import type { Meta, StoryObj } from '@storybook/react-vite';

import { Gauge } from '../src/Gauge';

const meta = {
  title: 'Components/Gauge',
  component: Gauge,
  args: {value:68,max:100,label:'Drive load',unit:'%'},
  
  
} satisfies Meta<typeof Gauge>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
