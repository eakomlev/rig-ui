import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Checkbox } from '../src/Checkbox';

const meta = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  args: { label: 'Follow-up required', checked: false },
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <Checkbox {...args} onChange={event => update({ checked: event.currentTarget.checked })} />;
  }
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Disabled: Story = { args: { disabled: true } };
