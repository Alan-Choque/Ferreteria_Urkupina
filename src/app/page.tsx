import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <Container>
      <h1 className="text-3xl font-bold">Ferretería Urkupina</h1>
      <p className="mt-2 text-neutral-600">
        Frontend xd, viendo una pagina de estados unidos de ferretiras, mas bien de inventraio.
      </p>

      <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Estado</h2>
          <p className="text-sm text-neutral-600"> Estoy vivo XD.</p>
        </Card>
        <Card>
          <h2 className="font-semibold">Que hare en los siguientes pasos, nose :v</h2>
          <ul className="pl-5 text-sm list-disc text-neutral-700">
            {/* <li>Estructurar DS (tipografías, colores)</li>
            <li>Catálogo (grid de productos) mockeado</li>
            <li>Rutas /catalogo /p/[slug] mock</li> */}
          </ul>
          <div className="mt-4">
            <Button asChild><Link href="/catalogo">Ver catálogo</Link></Button>
          </div>
        </Card>
      </div>
    </Container>
  );
}
