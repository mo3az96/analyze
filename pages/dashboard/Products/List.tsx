import { paths } from "@/routes/paths";
import { ProductsListView } from "@/sections/Products/views";
import { PageHeader } from "@/components";
import { Plus } from "lucide-react";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "إدارة المنتجات", isCurrentPage: true },
];
export default function ProductsListPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="إدارة المنتجات"
        buttonText="إضافة منتج جديد"
        buttonLink={paths.dashboard.products.create}
        buttonIcon={<Plus className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <ProductsListView />
    </div>
  );
}
