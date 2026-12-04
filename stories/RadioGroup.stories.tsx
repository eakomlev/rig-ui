import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { RadioGroup } from '../src/RadioGroup';

const meta = {
  title: 'Components/Forms/RadioGroup',
  component: RadioGroup,
  args: { label: 'Inspection result', options: [{ value: 'ok', label: 'Normal' }, { value: 'warn', label: 'Warning' }], value: 'ok' },
  render: function Interactive(args) {
    const [,update] = useArgs();
    return <RadioGroup {...args} onChange={value => update({ value })} />;
  }
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Example: Story = {};
export const Disabled: Story = { args: { disabled: true } };
