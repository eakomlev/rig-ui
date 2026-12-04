import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { TreeView } from '../src/TreeView';

const meta = {
  title:'Components/TreeView', component:TreeView,
  args:{label:'Equipment', value:'pump', defaultExpanded:['plc'], nodes:[
      {id:'plc',label:'Controller',children:[{id:'pump',label:'Pump 04'},{id:'io',label:'I/O module'}]}
    ], onChange:()=>{}},
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <TreeView {...args} onChange={value=>{update({value}); args.onChange(value)}} />;
  }
} satisfies Meta<typeof TreeView>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
