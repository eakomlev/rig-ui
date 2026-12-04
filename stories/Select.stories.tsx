import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Select } from '../src/Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  args: {label:'Severity',options:['All','Warning','Info'],value:'All',onChange:()=>{}},
  
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Select {...args} onChange={next=>{update({value:next}); args.onChange(next);}} />;
  }
} satisfies Meta<typeof Select>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
