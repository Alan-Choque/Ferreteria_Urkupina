import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import { BRANCHES } from "@/data/branches";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sucursales — Ferretería Urkupina",
  description: "Encuentra nuestras tiendas y horarios.",
};

export default function SucursalesPage() {
  return (
    <Container>
      <h1 className="mb-6 text-2xl font-bold text-brand-900">Sucursales</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {BRANCHES.map(b => (
          <Card key={b.id}>
            <h2 className="text-lg font-semibold">{b.name}</h2>
            <p className="text-sm text-neutral-600">{b.city}</p>
            <p className="mt-2">{b.address}</p>
            {b.phone && <p className="mt-1 text-sm text-neutral-700">Tel: {b.phone}</p>}
            {b.hours && <p className="text-sm text-neutral-700">{b.hours}</p>}
            {b.mapUrl && (
              <Link
                href={b.mapUrl}
                target="_blank"
                className="inline-block mt-3 text-sm font-medium underline text-brand-700"
              >
                Ver en Google Maps
              </Link>
            )}
          </Card>
        ))}
      </div>
    </Container>
  );
}
