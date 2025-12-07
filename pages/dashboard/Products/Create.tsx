import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { Plus } from "lucide-react";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { ProductsCreateView } from "@/sections/Products/views";

export default function ProductsCreatePage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "لوحة التحكم",
      href: paths.dashboard.root,
    },
    {
      label: "إدارة المنتجات",
      href: paths.dashboard.products.root,
    },
    {
      label: "إضافة منتج جديد",
      isCurrentPage: true,
    },
  ];
  return (
    <div className="flex flex-col">
      <PageHeader
        title="إضافة منتج جديد"
        buttonText="إضافة منتج جديد"
        buttonLink={paths.dashboard.products.create}
        buttonIcon={<Plus className="w-4 h-4" />}
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />
      <ProductsCreateView />
    </div>
  );
}
