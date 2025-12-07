import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import {
  TechnicalSupportCreateView,
  TechnicalSupportListView,
} from "@/sections/TechnicalSupport/views";
import { TicketIcon } from "@/assets/icons";
import { useState } from "react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "الدعم الفنى", isCurrentPage: true },
];

export default function TechnicalSupportListPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <PageHeader
        title="الدعم الفنى"
        buttonText="إنشاء تذكرة جديدة"
        onButtonClick={() => setIsDialogOpen(true)}
        buttonIcon={<TicketIcon className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <TechnicalSupportListView />
      <TechnicalSupportCreateView
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
