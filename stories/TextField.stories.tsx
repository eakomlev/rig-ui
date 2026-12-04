import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { TextField } from '../src/TextField';

const meta = {
  title: 'Components/Forms/TextField',
  component: TextField,
  args: { label: 'Operator', value: 'Operator 04', required: true },
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <TextField {...args} onChange={event => update({ value: event.currentTarget.value })} />;
  }
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { error: 'Enter the operator name.', value: '' } };
