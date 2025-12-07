import { paths } from "@/routes/paths";
import {
  PlacesListView,
  PlacesCreateView,
} from "@/sections/Places/views";
import { PageHeader } from "@/components";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PlacesIcon } from "@/assets/icons";
import { useState } from "react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "أماكن العمل", isCurrentPage: true },
];
export default function PlacesListPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <PageHeader
        title="أماكن العمل"
        buttonText="إضافة مكان جديد"
        onButtonClick={() => setIsDialogOpen(true)}
        buttonIcon={<PlacesIcon className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <PlacesListView />
      <PlacesCreateView
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
