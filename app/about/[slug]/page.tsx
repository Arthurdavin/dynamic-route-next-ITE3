import ProductCard from "@/Components/product/product-card";
import { notFound } from "next/navigation";

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const { slug } = await params;
  const singleProduct = await fetch(`${BASE_URL}/products/slug/${slug}`);
  const product = await singleProduct.json();
  if(!singleProduct.ok){
    notFound();
  }
  return (
    <div>
      <div className="grid grid-cols-4 gap-4 justify-center">
        <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          description={product.description}
          images={product.images}
          slug={product.slug}
        />
      </div>
    </div>
  );
}
