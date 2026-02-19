import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../components/ui/input';

const meta = {
    title: 'UI/Input',
    component: Input,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{ padding: '2rem', width: '400px' }}>
                <Story />
            </div>
        ),
    ],
    argTypes: {
        disabled: {
            control: 'boolean',
        },
        error: {
            control: 'boolean',
        },
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        placeholder: 'Email address',
    },
};

export const Focused: Story = {
    args: {
        placeholder: 'Focused input',
        autoFocus: true,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        placeholder: 'Not allowed',
    },
};

export const Error: Story = {
    args: {
        error: true,
        placeholder: 'Invalid email',
    },
};
