"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation"; // Hook to listen to page updates
import { Heart, Eye } from "lucide-react";

import { getProducts } from "@/lib/service/product";
import { Product } from "@/lib/types/product";
import Pagination from "./pagination"; // Import Pagination component

export default function CardProduct() {
  const [Products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();
  const ITEMS_PER_PAGE = 8; // Number of items per layout view

  // Read current page from URL slug, defaults to 1
  const currentPage = parseInt(searchParams.get("page") || "1");

  // useEffect(() => {
  //   async function fetchProducts() {
  //     try {
  //       const data = await getProducts();
  //       setAllProducts(data); // Save the entire array to client state
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   fetchProducts();
  // }, []);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProducts();
        setProducts(data);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Loading...
      </div>
    );
  }

  // Calculate slicing data for the current active page view
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentPageProducts = Products.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-200 p-10">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">
          Modern Products
        </h1>
        <p className="text-gray-500 mt-3 text-lg">Premium Collection</p>
      </div>

      {/* Grid Layout containing ONLY items for the active page slice */}
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-10 mb-10">
        {currentPageProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group relative block overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
          >
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <img
                src={product.images?.[0] || "/placeholder.png"}
                alt={product.title}
                className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 translate-x-10 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 z-10">
                <button
                  onClick={(e) => e.preventDefault()}
                  className="bg-white p-3 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition"
                >
                  <Heart size={18} />
                </button>
                <div className="bg-white p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition">
                  <Eye size={18} />
                </div>
              </div>
            </div>

            {/* Product Meta Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 line-clamp-1">
                {product.title}
              </h2>
              <p className="mt-3 text-gray-500 text-sm line-clamp-2">
                {product.description}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <h3 className="text-3xl font-extrabold text-gray-900">
                  ${product.price}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* RENDER THE PAGINATION CONTROLS */}
      <Pagination totalItems={Products.length} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  );
}
