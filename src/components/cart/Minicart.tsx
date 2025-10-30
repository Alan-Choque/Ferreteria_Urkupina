"use client";

import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Price from "@/components/ui/price";
import { useCart } from "@/app/cart-provider";
import Link from "next/link";

export default function MiniCart() {
  const { items, count, remove, clear } = useCart();
  const total = items.reduce((acc, it) => acc + it.price * it.qty, 0);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="relative">
          Carrito{count > 0 ? ` (${count})` : ""}
          {count > 0 && (
            <span className="absolute -right-2 -top-1 rounded-full bg-black px-1.5 text-[10px] font-semibold text-white">
              {count}
            </span>
          )}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tu carrito {count > 0 ? `(${count})` : ""}</DialogTitle>
        </DialogHeader>

        <div className="flex h-[calc(100dvh-56px-56px)] flex-col">
          {/* lista */}
          <div className="flex-1 p-4 overflow-y-auto">
            {items.length === 0 ? (
              <p className="text-sm text-neutral-600">
                Aún no tienes productos. Agrega desde el catálogo.
              </p>
            ) : (
              <ul className="divide-y divide-neutral-200">
                {items.map((it) => (
                  <li key={it.id} className="flex items-center gap-3 py-3">
                    <img
                      src={it.image}
                      alt={it.name}
                      className="object-cover w-20 rounded-lg h-14 bg-neutral-100"
                    />
                    <div className="flex-1">
                      <p className="font-medium line-clamp-1">{it.name}</p>
                      <p className="text-xs text-neutral-600">x{it.qty}</p>
                    </div>
                    <div className="w-24 text-right">
                      <Price value={it.price * it.qty} />
                    </div>
                    <Button variant="outline" onClick={() => remove(it.id)}>
                      Quitar
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* footer */}
          <DialogFooter>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-600">Total</p>
                <p className="text-lg font-bold"><Price value={total} /></p>
              </div>

              <div className="flex gap-2">
                <Button variant="secondary" onClick={clear} disabled={items.length === 0}>
                  Vaciar
                </Button>

                <Link href="/carrito">
                  <DialogClose asChild>
                    <Button variant="outline">Ver carrito</Button>
                  </DialogClose>
                </Link>

                <Button disabled={items.length === 0}>Pagar</Button>
              </div>
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
