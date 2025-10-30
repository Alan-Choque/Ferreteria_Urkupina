import Container from "@/components/ui/container";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container className="py-8 text-sm text-neutral-600">
        <p>© {new Date().getFullYear()} Ferretería Urkupina. Todos los derechos reservados.</p>
      </Container>
    </footer>
  );
}
