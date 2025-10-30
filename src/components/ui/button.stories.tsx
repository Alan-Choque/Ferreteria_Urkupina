import type { Meta, StoryObj } from "@storybook/react";
import Button from "./button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  argTypes: {
    variant: { control: "radio", options: ["primary","secondary","outline","ghost"] },
    size: { control: "radio", options: ["sm","md","lg"] },
    asChild: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { children: "Comprar", variant: "primary" } };
export const Secondary: Story = { args: { children: "Ver más", variant: "secondary" } };
export const Outline: Story   = { args: { children: "Quitar", variant: "outline" } };
export const Ghost: Story     = { args: { children: "Ghost", variant: "ghost" } };
export const Large: Story     = { args: { children: "Pagar", size: "lg" } };
