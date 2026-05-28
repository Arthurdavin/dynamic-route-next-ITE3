"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationMenuType = {
    path:string,
    name:string
}

const menuObject:NavigationMenuType[] = [
    {
       path:'/',
       name:'Home'
    },
    {
        path:'/product',
        name:'Product'
    },
    {
        path:'/product',
        name:'Products'
    },
    {
        path:'/contact',
        name:'Contact'
    }
];

export default function NavigationMenu() {
    const pathName = usePathname();
  return (
    <nav className='bg-gray-800 text-white p-4'>
        {menuObject.map((menu)=>(
            <Link key = {menu.path}
            className={pathName ===`${menu.path}`?"bg-red-600 font-bold" :"hover:bg-gray-700"}
            href= {menu.path}
            >
            {menu.name}
            </Link>
        ))}
    </nav>
  )
}
