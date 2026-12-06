"use client"
import React from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from '../../../type/menu';

type Prop = {
    menu:Menu
}
 function menuitem({menu}: Prop) {
    const pathname = usePathname();
  return (
    <>
     <li className="nav-item">
      <Link
        href={menu.href}
        className={`nav-link ${
          pathname === menu.href ? "active" : ""
        }`}
      >
        {menu.title}
      </Link>
    </li>
    </>
  )
}

export default menuitem