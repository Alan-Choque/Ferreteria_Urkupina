import Container from "@/components/ui/container";
import ProductCard from "@/components/catalog/ProductCard";
import { PRODUCTS } from "@/data/products";
import Input from "@/components/ui/input";

export const metadata = { title: "Catálogo — Ferretería Urkupina" };

export default async function CatalogoPage(
  ctx: { searchParams: Promise<{ q?: string }> }
) {
  // 👇 desenrollar el Promise
  const { q: rawQ } = await ctx.searchParams;
  const q = (rawQ ?? "").toLowerCase();

  const items = PRODUCTS.filter(p =>
    !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
  );

  return (
    <Container>
      <div className="flex items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-brand-900">Catálogo</h1>
        <form className="w-full max-w-xs">
          <Input
            name="q"
            placeholder="Buscar (nombre o SKU)…"
            defaultValue={rawQ ?? ""}
          />
        </form>
      </div>

      {items.length === 0 ? (
        <p className="text-neutral-600">No se encontraron productos.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </Container>
  );
}
