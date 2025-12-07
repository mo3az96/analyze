import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
  Checkbox,
} from "@/components";
import { ActionButtons } from "../ActionButtons";
import type { PermissionGroup, RoleCreateModalProps } from "@/types/roles";
import { useState } from "react";

const initialGroups: PermissionGroup[] = [
  {
    id: "group1",
    label: "المجموعة الأولى من الصلاحيات",
    permissions: [
      { id: "p1", label: "صلاحية جديدة", checked: false },
      { id: "p2", label: "صلاحية جديدة", checked: false },
    ],
  },
  {
    id: "group2",
    label: "المجموعة الثانية من الصلاحيات",
    permissions: [
      { id: "p3", label: "صلاحية جديدة", checked: false },
      { id: "p4", label: "صلاحية جديدة", checked: false },
    ],
  },
  {
    id: "group3",
    label: "المجموعة الثالثة من الصلاحيات",
    permissions: [
      { id: "p5", label: "صلاحية جديدة", checked: false },
      { id: "p6", label: "صلاحية جديدة", checked: false },
    ],
  },
];

export function RoleCreateModal({ open, onOpenChange }: RoleCreateModalProps) {
  const [groups, setGroups] = useState<PermissionGroup[]>(initialGroups);
  const [roleName, setRoleName] = useState("");

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleSave = () => {
    console.log("Save clicked");
  };

  const handleCancel = () => {
    console.log("Cancel clicked");
  };

  const toggleSelect = (groupId: string, permissionId: string) => {
    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              permissions: group.permissions.map((perm) =>
                perm.id === permissionId
                  ? { ...perm, checked: !perm.checked }
                  : perm
              ),
            }
          : group
      )
    );
  };

  const toggleSelectAll = (groupId: string, checked: boolean) => {
    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              permissions: group.permissions.map((perm) => ({
                ...perm,
                checked,
              })),
            }
          : group
      )
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="gap-6 p-10 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[20px] font-bold">
            إضافة دور جديد
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-[24px] text-right">
          <Input
            placeholder="أسم الدور"
            type="text"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            className="w-full text-right"
          />
          <h3 className="font-bold text-[14px] mb-0">أختار الصلاحيات</h3>
          {groups.map((group) => {
            const allChecked = group.permissions.every((p) => p.checked);
            const someChecked =
              group.permissions.some((p) => p.checked) && !allChecked;

            return (
              <div key={group.id} className="space-y-4">
                <div className="flex items-center gap-[8px] mb-[8px]">
                  <span className="flex items-center justify-center w-[36px] h-[36px]">
                    <Checkbox
                      checked={someChecked ? "indeterminate" : allChecked}
                      onCheckedChange={(state) =>
                        toggleSelectAll(group.id, state === true)
                      }
                    />
                  </span>
                  <h3 className="font-bold text-[14px]">{group.label}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {group.permissions.map((perm) => (
                    <label key={perm.id} className="flex items-center">
                      <span className="flex items-center justify-center w-[36px] h-[36px]">
                        <Checkbox
                          checked={perm.checked}
                          onCheckedChange={() =>
                            toggleSelect(group.id, perm.id)
                          }
                        />
                      </span>
                      <span className="text-[14px]">{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}

          <ActionButtons
            onSave={handleSave}
            onCancel={handleCancel}
            submitText="إضافة دور جديد"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
