import { paths } from "@/routes/paths";
import {
  CategoriesListView,
  CategoriesCreateView,
} from "@/sections/Categories/views";
import { PageHeader } from "@/components";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { CategoriesIcon } from "@/assets/icons";
import { useState } from "react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "إدارة التصنيفات", isCurrentPage: true },
];
export default function CategoriesListPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <PageHeader
        title="إدارة التصنيفات"
        buttonText="إضافة تصنيف جديد"
        onButtonClick={() => setIsDialogOpen(true)}
        buttonIcon={<CategoriesIcon className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <CategoriesListView />
      <CategoriesCreateView
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
