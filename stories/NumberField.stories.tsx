import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { NumberField } from '../src/NumberField';

const meta = {
  title: 'Components/Forms/NumberField',
  component: NumberField,
  args: { label: 'Measured pressure (bar)', value: '6.42', min: 0, max: 10, step: 0.01 },
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <NumberField {...args} onChange={event => update({ value: event.currentTarget.value })} />;
  }
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { value: '12', error: 'Enter a pressure between 0 and 10 bar.' } };
