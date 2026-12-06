"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function MenuAutoClose() {
  const pathname = usePathname();

  useEffect(() => {
    const menu = document.getElementById("navmenu");

    if (!menu) return;

   const bootstrap = (window as any).bootstrap;
const bsCollapse = bootstrap?.Collapse;

    if (!bsCollapse) return;

    const instance = bsCollapse.getInstance(menu);

    instance?.hide();
  }, [pathname]);

  return null;
}