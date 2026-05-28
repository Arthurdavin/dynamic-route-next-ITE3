import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProducts } from "@/lib/service/product";
import ProductDetails from "@/Components/product-detail";


interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  // Await the routing dynamic parameters 
  const { id } = await params;

  // Fetch all products from your service layer
  const products = await getProducts();

  // Find the product matching the ID inside the URL
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Product Not Found</h1>
        <Link href="/" className="text-indigo-600 font-semibold flex items-center gap-2">
          <ArrowLeft size={16} /> Return Home
        </Link>
      </div>
    );
  }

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