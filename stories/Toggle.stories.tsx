import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Toggle } from '../src/Toggle';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  args: {label:'Remote control',checked:true,onChange:()=>{}},
  
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Toggle {...args} onChange={next=>{update({checked:next}); args.onChange(next);}} />;
  }
} satisfies Meta<typeof Toggle>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
