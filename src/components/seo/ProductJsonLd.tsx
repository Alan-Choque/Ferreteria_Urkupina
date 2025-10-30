export default function ProductJsonLd(props: {
  name: string;
  sku: string;
  price: number;
  url: string;
  image?: string;
  brand?: string;
  currency?: string; // default BOB
}) {
  const currency = props.currency ?? "BOB";
  const data = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: props.name,
    sku: props.sku,
    image: props.image ? [props.image] : undefined,
    brand: props.brand ? { "@type": "Brand", name: props.brand } : undefined,
    offers: {
      "@type": "Offer",
      price: props.price,
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
      url: props.url,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
