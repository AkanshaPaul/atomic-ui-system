import type { Meta, StoryObj } from '@storybook/react';
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarActions } from '../components/ui/navbar';
import { Button } from '../components/ui/button';

const meta = {
    title: 'UI/Navbar',
    component: Navbar,
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SaaSHeader: Story = {
    render: () => (
        <div className="min-h-[200px] bg-slate-50">
            <Navbar>
                <div className="flex items-center gap-8">
                    <NavbarBrand>AdOptima AI</NavbarBrand>
                    <NavbarContent>
                        <NavbarItem>Product</NavbarItem>
                        <NavbarItem>Solutions</NavbarItem>
                        <NavbarItem>Pricing</NavbarItem>
                    </NavbarContent>
                </div>
                <NavbarActions>
                    <Button intent="ghost">Log in</Button>
                    <Button>Book Demo</Button>
                </NavbarActions>
            </Navbar>
        </div>
    ),
};
