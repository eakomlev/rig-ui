import type { Meta, StoryObj } from '@storybook/react-vite';

import { Metric } from '../src/Metric';

const meta = {
  title: 'Components/Metric',
  component: Metric,
  args: {label:'Discharge pressure',value:'6.42',unit:'bar',detail:'PT-101'},
  
  
} satisfies Meta<typeof Metric>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
