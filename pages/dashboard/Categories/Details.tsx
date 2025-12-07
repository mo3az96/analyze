import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { CategoriesDetailsView } from "@/sections/Categories/views";
import { Plus } from "lucide-react";
import { useParams } from "react-router-dom";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "إدارة التصنيفات", href: paths.dashboard.categories.root },
  { label: "تفاصيل التصنيف", isCurrentPage: true },
];
export default function CategoriesDetailsPage() {
  const { id } = useParams();
  return (
    <div className="flex flex-col">
      <PageHeader
        title="تفاصيل التصنيف"
        buttonText="رجوع"
        buttonLink={paths.dashboard.categories.root}
        buttonIcon={<Plus className="w-4 h-4" />}
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />
      <CategoriesDetailsView />
    </div>
  );
}
