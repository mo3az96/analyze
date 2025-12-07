import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { PageHeader } from "@/components";
import { paths } from "@/routes/paths";
import { UsersDetailsView } from "@/sections/Users/views";
import { Plus } from "lucide-react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "المستخدمين", href: paths.dashboard.users.root },
  { label: "تفاصيل المستخدم", isCurrentPage: true },
];
export default function UsersDetailsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="تفاصيل المستخدم"
        buttonText="رجوع"
        buttonLink={paths.dashboard.users.root}
        buttonIcon={<Plus className="w-4 h-4" />}
        showButton={false}
        breadcrumbItems={breadcrumbItems}
      />
      <UsersDetailsView />
    </div>
  );
}
