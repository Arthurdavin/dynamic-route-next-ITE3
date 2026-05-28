"use client";

import ProductCard from "@/Components/product/product-card";
import { Product } from "@/lib/types/product";
import { useEffect, useState } from "react";

type productData = Product[];
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function About() {

  const [products, setProduct] = useState<productData>();
  useEffect (()=>{
    async function getData(){
      const res = await fetch(`${BASE_URL}/products`)
      const data = await res.json();
      setProduct(data);
    }
    getData();
  },[]);

  return (
    <div className="grid grid-cols-4 gap-4">
        {products?.map((product)=>(
          <ProductCard
            key={product.id}
            id={product.id}
            title= {product.title}
            description={product.description}
            images={product.images}
            slug={product.slug}
          />
        ))}
    </div>
  )
}
