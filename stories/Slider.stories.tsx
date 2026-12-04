import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Slider } from '../src/Slider';

const meta = {
  title: 'Components/Slider',
  component: Slider,
  args: {label:'Output',value:65,unit:'%',onChange:()=>{}},
  
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Slider {...args} onChange={next=>{update({value:next}); args.onChange(next);}} />;
  }
} satisfies Meta<typeof Slider>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
