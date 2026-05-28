import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductDetails from "@/Components/product-detail";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const { id } = await params;

  // 1. Fetch from the single product endpoint
  const sigleProduct = await fetch(`${BASE_URL}/products/${id}`);

  if (!sigleProduct.ok) {
    notFound();
  }

  // 2. Parse the response. It's already the single product object!
  const product = await sigleProduct.json();

  // 3. Fallback if the object came back completely empty/null
  if (!product || Object.keys(product).length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Product Not Found</h1>
        <Link href="/" className="text-indigo-600 font-semibold flex items-center gap-2">
          <ArrowLeft size={16} /> Return Home
        </Link>
      </div>
    );
  }

  // 4. Render normally using the fetched object
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Dynamic Native Routing Back Button */}
      <div className="pt-6 px-10 max-w-7xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-md font-semibold text-gray-700 hover:bg-indigo-600 hover:text-white transition group"
        >
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
          Back to Products
        </Link>
      </div>
      
      {/* Render details layout view cleanly */}
      <ProductDetails product={product} />
    </div>
  );
}