import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { ProductsDetailsView } from "@/sections/Products/views";
import { Plus } from "lucide-react";
import { useParams } from "react-router-dom";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "إدارة المنتجات", href: paths.dashboard.products.root },
  { label: "تفاصيل المنتج", isCurrentPage: true },
];
export default function ProductsDetailsPage() {
  const { id } = useParams();
  return (
    <div className="flex flex-col">
      <PageHeader
        title="تفاصيل المنتج"
        buttonText="إضافة مشروب جديد"
        buttonLink={paths.dashboard.products.create}
        buttonIcon={<Plus className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <ProductsDetailsView />
    </div>
  );
}
