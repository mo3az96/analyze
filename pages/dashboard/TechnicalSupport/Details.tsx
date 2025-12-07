import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { TechnicalSupportDetailsView } from "@/sections/TechnicalSupport/views";

export default function TechnicalSupportDetailsPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "لوحة التحكم",
      href: paths.dashboard.root,
    },
    {
      label: "الدعم الفنى",
      href: paths.dashboard.technicalSupport.root,
    },
    {
      label: "تفاصيل تذكرة الدعم",
      isCurrentPage: true,
    },
  ];
  return (
    <div className="flex flex-col">
      <PageHeader
        title="تفاصيل تذكرة الدعم"
        buttonText="الرجوع للخلف"
        buttonLink={paths.dashboard.technicalSupport.root}
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />

      <TechnicalSupportDetailsView />
    </div>
  );
}
