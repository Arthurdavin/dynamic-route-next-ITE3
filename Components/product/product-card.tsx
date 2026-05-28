"use client"
import { Product } from "@/lib/types/product"
import Link from "next/link"
export default function ProductCard(
    {id,title,description,images,slug}:(Product)
){
  return (
    <Link href={`/product/${slug}`}>
    <div className="bg-amber-300 m-5 p-5">
        <img src={images[0]} alt={title}/>
        <h2 className="text-2xl">{title}</h2>
        <h2 className="text-xl line-clamp-3">{description}</h2>
        
    </div>
    </Link>
  )
}
