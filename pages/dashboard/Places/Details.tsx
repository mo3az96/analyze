import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { PlacesDetailsView } from "@/sections/Places/views";
import { Plus } from "lucide-react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "أماكن العمل", href: paths.dashboard.places.root },
  { label: "تفاصيل مكان العمل", isCurrentPage: true },
];
export default function PlacesDetailsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="تفاصيل مكان العمل"
        buttonText="رجوع"
        buttonLink={paths.dashboard.places.root}
        buttonIcon={<Plus className="w-4 h-4" />}
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />
      <PlacesDetailsView />
    </div>
  );
}
