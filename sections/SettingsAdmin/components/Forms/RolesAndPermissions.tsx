import { Button } from "@/components";
import { RoleCreateModal, RolesTable } from "./index";
import type { Role } from "@/types/roles";
import { useState } from "react";
import { user } from "@/assets/images";
export function RolesAndPermissions() {
  const roles: Role[] = [
    {
      id: "1",
      name: "سوبر أدمن",
      permissions: "all",
      users: [{ name: "أحمد", img: user }],
      superAdmin: false,
      isActive: true,
    },
    {
      id: "2",
      name: "أدمن",
      permissions: 50,
      users: [
        { name: "ليلى", img: user },
        { name: "خالد" },
        { name: "سارة", img: user },
        { name: "محمد" },
      ],
      superAdmin: false,
      isActive: true,
    },
    {
      id: "3",
      name: "موظف نظام",
      permissions: 30,
      users: [
        { name: "نور" },
        { name: "زياد", img: user },
        { name: "منى" },
        { name: "ليلى", img: user },
        { name: "خالد" },
        { name: "سارة", img: user },
        { name: "محمد" },
      ],
      superAdmin: false,
      isActive: false,
    },
  ];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-[20px] font-bold">الأدوار والصلاحيات</h2>
        <Button
          className="rounded-full px-[16px] flex items-center justify-center"
          onClick={() => setIsDialogOpen(true)}
        >
          إضافة دور جديد
        </Button>
      </div>
      <RolesTable data={roles} />
      <RoleCreateModal open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}
