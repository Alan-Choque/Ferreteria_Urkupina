"use client";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import { useCart } from "@/app/cart-provider";
import Price from "@/components/ui/price";
import Link from "next/link";

export default function CarritoPage() {
  const { items, count, remove, clear } = useCart();
  const total = items.reduce((acc, it) => acc + it.price * it.qty, 0);

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-bold">Carrito</h1>

      {items.length === 0 ? (
        <p className="text-neutral-600">
          Tu carrito está vacío. <Link href="/catalogo" className="underline">Ver catálogo</Link>
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-12">
          <Card className="md:col-span-8">
            <ul className="divide-y divide-neutral-200">
              {items.map(it => (
                <li key={it.id} className="flex items-center gap-3 py-3">
                  <img src={it.image} alt={it.name} className="object-cover w-20 rounded-lg h-14" />
                  <div className="flex-1">
                    <p className="font-medium">{it.name}</p>
                    <p className="text-sm text-neutral-600">x{it.qty}</p>
                  </div>
                  <div className="text-right w-28">
                    <Price value={it.price * it.qty} />
                  </div>
                  <Button variant="outline" onClick={() => remove(it.id)}>Quitar</Button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="md:col-span-4">
            <div className="flex items-center justify-between">
              <p className="text-neutral-600">Ítems</p>
              <p className="font-medium">{count}</p>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-neutral-600">Total</p>
              <p className="text-lg font-bold"><Price value={total} /></p>
            </div>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1" variant="secondary" onClick={clear}>Vaciar</Button>
              <Button className="flex-1 text-white bg-accent hover:bg-accent-600">Pagar</Button>
            </div>
          </Card>
        </div>
      )}
    </Container>
  );
}
