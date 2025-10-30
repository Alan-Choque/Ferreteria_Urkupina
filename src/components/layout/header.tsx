"use client";
import Container from "@/components/ui/container";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MiniCart from "@/components/cart/Minicart";

export default function Header() {
  const path = usePathname();
  const isActive = (href: string) => path === href;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between h-16">
        <Link href="/" className="text-lg font-bold">Ferretería Urkupina</Link>
        <nav className="flex items-center gap-2 text-sm text-neutral-700">
          <Link href="/catalogo" className={isActive("/catalogo") ? "font-semibold underline" : ""}>Catálogo</Link>
          <Link href="/ofertas">Ofertas</Link>
          <Link href="/sucursales">Sucursales</Link>

          {/* Mini-Cart modal */}
          <MiniCart />
        </nav>
      </Container>
    </header>
  );
}
