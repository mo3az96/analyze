import { paths } from "@/routes/paths";
import { UsersListView, UsersCreateView } from "@/sections/Users/views";
import { PageHeader } from "@/components";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";
import { UserIcon } from "@/assets/icons";
import { useState } from "react";

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "لوحة التحكم", href: paths.dashboard.root },
  { label: "المستخدمين", isCurrentPage: true },
];
export default function UsersListPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <PageHeader
        title="المستخدمين"
        buttonText="إضافة مستخدم"
        onButtonClick={() => setIsDialogOpen(true)}
        buttonIcon={<UserIcon className="w-4 h-4" />}
        breadcrumbItems={breadcrumbItems}
      />
      <UsersListView />
      <UsersCreateView open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}
