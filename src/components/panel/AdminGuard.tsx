
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.replace("/login");
      return;
    }

    try {
      const user = JSON.parse(storedUser);

      if (user.role !== "Admin") {
        router.replace("/login");
        return;
      }

      setIsAdmin(true);
    } catch {
      localStorage.removeItem("user");
      router.replace("/login");
    } finally {
      setChecking(false);
    }
  }, [router]);

  if (checking || !isAdmin) {
    return <p>در حال بررسی دسترسی...</p>;
  }

  return <>{children}</>;
}
