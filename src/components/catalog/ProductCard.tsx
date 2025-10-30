"use client";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Link from "next/link";
import type { Product } from "@/data/products";
import Price from "@/components/ui/price";
import { useCart } from "@/app/cart-provider";
import { useToast } from "@/app/toast-provider";
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const { show } = useToast();
  return (
    <Card className="p-0 overflow-hidden shadow-card">
      <div className="aspect-[3/2] w-full bg-neutral-100">
        <img src={p.image} alt={p.name} className="object-cover w-full h-full" />
      </div>

      <div className="p-4">
        <Link href={`/p/${p.slug}`} className="block">
          <h3 className="text-base font-semibold line-clamp-1">{p.name}</h3>
        </Link>
        {p.brand && <p className="text-xs text-neutral-500 mt-0.5">{p.brand}</p>}

        <p className="mt-2 text-lg"><Price value={p.price} /></p>
        {p.short && <p className="mt-1 text-sm line-clamp-2 text-neutral-600">{p.short}</p>}

        <div className="flex gap-2 mt-4">
          <Link href={`/p/${p.slug}`} className="flex-1">
            <Button className="w-full" variant="secondary">Ver detalle</Button>
          </Link>
          <Button
            className="flex-1 text-white bg-accent hover:bg-accent-600"
            onClick={() => { add({ id:p.id, name:p.name, price:p.price, slug:p.slug, image:p.image }); show(`Agregado: ${p.name}`); }}
          >
            Agregar
          </Button>
        </div>
      </div>
    </Card>
  );
}
