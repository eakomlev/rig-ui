import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Tabs } from '../src/Tabs';

const meta = {
  title:'Components/Tabs', component:Tabs,
  args:{label:'Diagnostics', value:'log', items:[
      {value:'log',label:'Event log',content:'Pump started'},
      {value:'alarms',label:'Alarms',content:'No active alarms'}
    ], onChange:()=>{}},
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Tabs {...args} onChange={value=>{update({value}); args.onChange(value)}} />;
  }
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
