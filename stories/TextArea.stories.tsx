import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { TextArea } from '../src/TextArea';

const meta = {
  title: 'Components/Forms/TextArea',
  component: TextArea,
  args: { label: 'Operator note', value: 'Seal inspected.', rows: 3 },
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <TextArea {...args} onChange={event => update({ value: event.currentTarget.value })} />;
  }
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = { args: { readOnly: true } };
