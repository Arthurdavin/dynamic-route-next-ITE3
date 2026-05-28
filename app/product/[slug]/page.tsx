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
  if(!singleProduct.ok){
    notFound();
  }
  const product = await singleProduct.json();
  
  return (
    <div>
      <div className="m-5 cursor-pointer rounded-2xl bg-amber-500 transform hover:scale-105 transition w-100">
        <img src={product.images[0]}/>
        <h2 className="text-2xl">{product.title}</h2>
        <h2 className="text-xl line-clamp-3">{product.description}</h2>
        {/* <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          description={product.description}
          images={product.images}
          slug={product.slug}
        /> */}
      </div>
    </div>
  );
}
