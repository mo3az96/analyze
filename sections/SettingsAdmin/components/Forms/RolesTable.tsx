import {
  StatusToggle,
  GeneralTable,
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components";
import type { Role } from "@/types/roles";

export function RolesTable({
  data,
  onSelectionChange,
  defaultSelected = [],
  actions = () => null,
}: {
  data: Role[];
  defaultSelected?: string[];
  onSelectionChange?: (selected: string[]) => void;
  actions?: (row: Role) => React.ReactNode;
}) {
  return (
    <GeneralTable<Role>
      data={data}
      selectable
      defaultSelected={defaultSelected}
      onSelectionChange={onSelectionChange}
      actions={actions}
      columns={[
        {
          key: "name",
          label: "اسم الدور",
          className: "text-right font-bold",
        },
        {
          key: "permissions",
          label: "الصلاحيات",
          className: "text-right font-bold",
          render: (value) =>
            value === "all" ? "كل الصلاحيات" : `${value} صلاحية`,
        },
        {
          key: "users",
          label: "المستخدمين",
          className: "text-right font-bold",
          render: (value) => {
            const users = value as Role["users"];
            return (
              <div className="*:data-[slot=avatar]:ring-background flex -space-x-2">
                {users.slice(0, 3).map((user, index) => (
                  <Avatar
                    key={index}
                    className="w-[32px] h-[32px] border border-[#F4F6F8]"
                  >
                    {user.img ? (
                      <AvatarImage src={user.img} alt={user.name} />
                    ) : (
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    )}
                  </Avatar>
                ))}
                {users.length > 3 && (
                  <span className="text-sm text-white w-[32px] h-[32px] bg-[#3790AB] relative rounded-full flex items-center justify-center">
                    {users.length - 3}+
                  </span>
                )}
              </div>
            );
          },
        },
        {
          key: "isActive",
          label: "الحالة",
          className: "text-right font-bold",
          render: (_value, row) =>
            row.superAdmin ? (
              <span className="h-[24px] px-[4px] text-[14px] font-bold text-info-main bg-info-8 rounded-[8px]" >
                من النظام
              </span>
            ) : (
              <StatusToggle
                status={_value ? "active" : "inactive"}
                activeLabel="نشط"
                inactiveLabel="موقوف"
                onChange={(currentStaus) =>
                  console.log("new status = ", currentStaus)
                }
              />
            ),
        },
      ]}
    />
  );
}
