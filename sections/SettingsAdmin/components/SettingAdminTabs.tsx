import { useState } from "react";
import { Tabs, type Tab } from "@/components/Tabs";
import {
  GeneralSettingAdminForm,
  RolesAndPermissions,
  ChangePasswordForm,
  AccountSettingsForm,
} from "./Forms";

const tabs: Tab[] = [
  { id: "general-settings", label: "اعدادات عامة" },
  { id: "roles-and-permissions", label: "الأدوار والصلاحيات" },
  { id: "change-password", label: "تغيير كلمة المرور" },
  { id: "account-settings", label: "أعدادات الحساب" },
];

export function SettingAdminTabs() {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  return (
    <div className="flex flex-col gap-6">
      {/* Tabs header */}
      <Tabs
        tabs={tabs}
        defaultActiveTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Tab content */}
      <div className="bg-white">
        {activeTab === "general-settings" && <GeneralSettingAdminForm />}
        {activeTab === "roles-and-permissions" && <RolesAndPermissions />}
        {activeTab === "change-password" && <ChangePasswordForm />}
        {activeTab === "account-settings" && <AccountSettingsForm />}
      </div>
    </div>
  );
}
