import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Segmented } from '../src/Segmented';

const meta = {
  title: 'Components/Segmented',
  component: Segmented,
  args: {label:'Mode',options:['Manual','Auto','Service'],value:'Auto',onChange:()=>{}},
  
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Segmented {...args} onChange={next=>{update({value:next}); args.onChange(next);}} />;
  }
} satisfies Meta<typeof Segmented>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
