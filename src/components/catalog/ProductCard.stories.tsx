import type { Meta, StoryObj } from "@storybook/react";
import ProductCard from "./ProductCard";

const p = {
  id: 1, sku: "H-001", name: "Martillo Carpintero", slug: "martillo-carpintero",
  price: 8.5, image: "https://picsum.photos/seed/hammer/600/400",
  brand: "TRAMONTINA", short: "Martillo de acero con mango ergonómico."
};

const meta: Meta<typeof ProductCard> = {
  title: "Catalog/ProductCard",
  component: ProductCard as any,
};
export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: { p },
};
