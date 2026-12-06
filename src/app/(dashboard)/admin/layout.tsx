import Footer from "@/components/panel/footer";
import Navlink from "@/components/panel/navlinks";
import Toplink from "@/components/panel/toplinks";
import type { Metadata } from "next";
import AdminGuard from "@/components/panel/AdminGuard";
export const metadata: Metadata = {
  title: "Next-Food Admin",
};
import Script from "next/script";
export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AdminGuard>
        <link rel="stylesheet" href="/admin/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/admin/assets/vendors/bootstrap-icons/bootstrap-icons.css" />
        <link rel="stylesheet" href="/admin/assets/css/style.css" />

        <div className="admin-shell">
          <div className="sidebar-backdrop" data-sidebar-close></div>

          <Navlink />

          <div className="admin-main">
            <Toplink />
            {children}
            <Footer />
          </div>
        </div>

        <Script
          src="/admin/assets/js/main.js"
          strategy="afterInteractive"
        />
      </AdminGuard>
    </>
  );
}