"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/lib/types/product";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  // Safe validation to handle potential malformed arrays from the Platzi fake API
  const productImages = Array.isArray(product?.images) && product.images.length > 0 
    ? product.images 
    : ["/placeholder.png"]; // fallback local asset if no image is returned

  // State to manage the active main image
  const [mainImage, setMainImage] = useState(productImages[0]);
  const [quantity, setQuantity] = useState(1);

  // Sync state if the component receives a completely different product prop later
  useEffect(() => {
    setMainImage(productImages[0]);
  }, [product]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap -mx-4">
          
          {/* Product Images */}
          <div className="w-full md:w-1/2 px-4 mb-8">
            <img
              src={mainImage}
              alt={product?.title || "Product Main View"}
              className="w-full h-auto rounded-lg shadow-md mb-4 object-cover max-h-[500px]"
            />
            
            {/* Render thumbnails only if there is more than 1 image */}
            {productImages.length > 1 && (
              <div className="flex gap-4 py-4 justify-center overflow-x-auto">
                {productImages.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`${product?.title || 'Product'} Thumbnail ${index + 1}`}
                    className={`size-16 sm:size-20 object-cover rounded-md cursor-pointer transition duration-300 ${
                      mainImage === src 
                        ? "opacity-100 ring-2 ring-indigo-500" 
                        : "opacity-60 hover:opacity-100"
                    }`}
                    onClick={() => setMainImage(src)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="w-full md:w-1/2 px-4">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              {product?.title || "Premium Product"}
            </h2>
            <p className="text-gray-600 mb-4">
              Category: <span className="font-medium text-gray-800">{product?.category?.name || "General"}</span>
            </p>
            
            <div className="mb-4">
              <span className="text-2xl font-bold mr-2 text-gray-900">
                ${product?.price?.toFixed(2) || "0.00"}
              </span>
            </div>
            
            {/* Rating Stars (Mocked layout decoration) */}
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-yellow-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd"
                  />
                </svg>
              ))}
              <span className="ml-2 text-gray-600">4.8 (Global Reviews)</span>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              {product?.description || "No description provided for this item."}
            </p>

            {/* Color Swatches */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Color Variant Options:</h3>
              <div className="flex space-x-2">
                <button aria-label="Black" className="w-8 h-8 bg-black rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"></button>
                <button aria-label="Gray" className="w-8 h-8 bg-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"></button>
                <button aria-label="Blue" className="w-8 h-8 bg-blue-500 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"></button>
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantity:
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 p-1 text-center rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-gray-900 border"
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-4 mb-6">
              <button className="bg-indigo-600 flex gap-2 items-center text-white px-6 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
                Add to Cart
              </button>
              <button className="bg-gray-200 flex gap-2 items-center text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                Wishlist
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}