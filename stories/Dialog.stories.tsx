import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Dialog } from '../src/Dialog';
import { Button } from '../src/Button';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: {open:false,title:'Stop pump?',children:'The simulated flow will stop.',onClose:()=>{}},
  
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <><Button onClick={()=>update({open:true})}>Stop pump…</Button><Dialog {...args} onClose={()=>update({open:false})}><p>{args.children}</p><Button onClick={()=>update({open:false})}>Close</Button></Dialog></>;
  }
} satisfies Meta<typeof Dialog>;
export default meta;
export const Example: StoryObj<typeof meta> = {};
