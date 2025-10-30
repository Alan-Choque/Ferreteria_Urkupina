"use client";
import Button from "@/components/ui/button";
import { useCart } from "@/app/cart-provider";
import { useToast } from "@/app/toast-provider";

type Props = {
  id: number;
  name: string;
  price: number;
  slug: string;
  image?: string;
  className?: string;
};

export default function AddToCartButton(props: Props) {
  const { add } = useCart();
  const { show } = useToast();
  return (
    <Button
      className={`bg-accent text-white hover:bg-accent-600 ${props.className ?? ""}`}
      onClick={() => {
        add({ id: props.id, name: props.name, price: props.price, slug: props.slug, image: props.image });
        show(`Agregado: ${props.name}`);
      }}
    >
      Agregar al carrito
    </Button>
  );
}