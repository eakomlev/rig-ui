import type { Meta, StoryObj } from '@storybook/react-vite';

import { Panel } from '../src/Panel';

const meta = {
  title: 'Components/Panel',
  component: Panel,
  args: {title:'Controller',children:'Remote controller online'},
  
  
} satisfies Meta<typeof Panel>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
