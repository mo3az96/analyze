import { PageHeader } from "@/components";
import { DashboardAdminView } from "@/sections/admin/views";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  return (
    <div className="flex flex-col">
      <PageHeader
        title="لوحة التحكم"
        buttonText="إجراءات سريعة"
        buttonLink="#!"
        buttonIcon={
          isRtl ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )
        }
      />
      <DashboardAdminView />
    </div>
  );
}
