import type { Metadata } from "next";
import { notFound } from "next/navigation";
// 👇 IMPORTS RELATIVOS (evitan problemas con alias @)
import { PRODUCTS } from "../../../data/products";
import Container from "../../../components/ui/container";
import Card from "../../../components/ui/card";
import Price from "../../../components/ui/price";
import Badge from "../../../components/ui/badge";
import AddToCartButton from "../../../components/product/AddToCartButton";
import Link from "next/link";
import ProductJsonLd from "@/components/seo/ProductJsonLd";

type Props = { params: { slug: string } };

export async function generateMetadata(
  ctx: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await ctx.params;              // 👈 desenrolla el Promise
  const key = decodeURIComponent(slug).toLowerCase();
  const p = PRODUCTS.find(x => x.slug.toLowerCase() === key);

  return {
    title: p ? `${p.name} — Ferretería Urkupina` : "Producto — Ferretería Urkupina",
    description: p?.short ?? "Detalle de producto",
  };
}

export default async function ProductPage(
  ctx: { params: Promise<{ slug: string }> }
) {
  const { slug } = await ctx.params;              // 👈 desenrolla el Promise
  const key = decodeURIComponent(slug).toLowerCase();
  const p = PRODUCTS.find(x => x.slug.toLowerCase() === key);

  if (!p) {
    return notFound();
  }

  return (
    <Container>
      <ProductJsonLd
        name={p.name}
        sku={p.sku}
        price={p.price}
        brand={p.brand}
        image={p.image}
        url={`https://www.ejemplo.com/p/${p.slug}`}
      />
      <div className="mb-4">
        <Badge variant="neutral">SKU: {p.sku}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <Card className="p-0 overflow-hidden shadow-card md:col-span-7">
          <div className="aspect-[4/3] w-full bg-neutral-100">
            <img src={p.image} alt={p.name} className="object-cover w-full h-full" />
          </div>
        </Card>

        <div className="md:col-span-5">
          <h1 className="text-2xl font-bold text-brand-900">{p.name}</h1>
          <p className="mt-1 text-sm text-neutral-500">{p.brand ?? "\u00A0"}</p>

          <p className="mt-4 text-3xl">
            <Price value={p.price} />
          </p>
          {p.short && <p className="mt-3 text-neutral-700">{p.short}</p>}

          <div className="flex gap-3 mt-6">
            <AddToCartButton
              id={p.id}
              name={p.name}
              price={p.price}
              slug={p.slug}
              image={p.image}
              className="flex-1 h-12"
            />
            <Link href="/catalogo" className="flex-1">
              <button className="w-full h-12 font-medium bg-white border rounded-xl border-neutral-300 text-neutral-900 hover:bg-neutral-50">
                Volver
              </button>
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
