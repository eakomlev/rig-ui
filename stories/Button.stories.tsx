import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../src/Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {children:'Start pump',variant:'primary'},
  argTypes:{variant:{control:'select',options:['default','primary','danger']}}
  
} satisfies Meta<typeof Button>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
