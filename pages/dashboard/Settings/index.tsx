import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { SettingAdminView } from "@/sections/SettingsAdmin/views";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "الأعدادات", isCurrentPage: true },
];

export default function SettingsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="الأعدادات"
        buttonText=""
        buttonLink=""
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />
      <SettingAdminView />
    </div>
  );
}
