import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import {
  getBanners,
  getBlog,
  getCoupons,
  getInstagram,
  getOrders,
  getProducts,
  getQuotes,
  getReviews,
  getSettings,
} from "@/lib/cms";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata = { title: "Admin" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const [products, banners, quotes, reviews, blog, coupons, orders, instagram, settings] = await Promise.all([
    getProducts(),
    getBanners(),
    getQuotes(),
    getReviews(),
    getBlog(),
    getCoupons(),
    getOrders(),
    getInstagram(),
    getSettings(),
  ]);
  return (
    <AdminDashboard
      initial={{ products, banners, quotes, reviews, blog, coupons, orders, instagram, settings }}
    />
  );
}
