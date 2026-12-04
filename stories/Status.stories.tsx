import type { Meta, StoryObj } from '@storybook/react-vite';

import { Status } from '../src/Status';

const meta = {
  title: 'Components/Status',
  component: Status,
  args: {children:'Running',tone:'ok'},
  argTypes:{tone:{control:'select',options:['ok','warn','info','idle']}}
  
} satisfies Meta<typeof Status>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
