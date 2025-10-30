import Container from "@/components/ui/container";
import ProductCard from "@/components/catalog/ProductCard";
import { PRODUCTS } from "@/data/products";
import type { Metadata } from "next";
import Badge from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Ofertas — Ferretería Urkupina",
  description: "Productos seleccionados con descuento.",
};

export default function OfertasPage() {
  // mock: elige algunos productos como oferta
  const offers = PRODUCTS.filter(p => ["taladro-percutor-600w", "pintura-latex-4l"].includes(p.slug));

  return (
    <Container>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-brand-900">Ofertas</h1>
        <p className="mt-1 text-neutral-600">
          Selección de productos con precio especial.{" "}
          <Badge variant="warning">Mock</Badge>
        </p>
      </div>

      {offers.length === 0 ? (
        <p className="text-neutral-600">No hay ofertas disponibles por el momento.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </Container>
  );
}
