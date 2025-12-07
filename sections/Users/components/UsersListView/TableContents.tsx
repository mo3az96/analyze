import { StatusToggle, GeneralTable, ActionMenu } from "@/components";
import type { User } from "@/types/users";
import { user } from "@/assets/images";
import { useState } from "react";
import { paths } from "@/routes/paths";
import { useNavigate } from "react-router-dom";

export function TableContents() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<string[]>([]);
  const data: User[] = [
    {
      id: "1",
      name: "حمزة عمرو",
      avatar: user,
      idNumber: "ID-55795443",
      email: "Example@gmail.com",
      phone: "+20102549987",
      createdAt: "31 يناير 2026 ",
      type: "موظف / أدمن",
      ordersCount: 35,
      lastLoginAt: "31 يناير 2026 ",
      isActive: true,
    },
    {
      id: "2",
      name: "مصطفى محمد",
      avatar: user,
      idNumber: "ID-5678788",
      email: "Example@gmail.com",
      phone: "+20102549987",
      createdAt: "30 فبراير 2026",
      type: "مقدم خدمة",
      ordersCount: 100,
      lastLoginAt: "30 فبراير 2026",
      isActive: false,
    },
    {
      id: "3",
      name: "علي إيهاب",
      avatar: user,
      idNumber: "ID-5678788",
      email: "Example@gmail.com",
      phone: "+20102549987",
      createdAt: "5 فبراير 2026",
      type: "موظف",
      ordersCount: 40,
      lastLoginAt: "5 فبراير 2026",
      isActive: true,
    },
    {
      id: "4",
      name: "عمرو كمال",
      avatar: user,
      idNumber: "ID-5678788",
      email: "Example@gmail.com",
      phone: "+20102549987",
      createdAt: "12 مارس 2025",
      type: "موظف",
      ordersCount: 20,
      lastLoginAt: "12 مارس 2025",
      isActive: false,
    },
  ];
  return (
    <GeneralTable<User>
      data={data}
      selectable
      defaultSelected={selectedRow}
      onSelectionChange={setSelectedRow}
      actions={(user) => (
        <ActionMenu
          onView={() => navigate(paths.dashboard.users.view(user.id))}
          onEdit={() => console.log("edit", user.id)}
          onDelete={() => console.log("delete", user.id)}
        />
      )}
      className="col-span-full"
      columns={[
        {
          key: "name",
          label: "اسم المشترك",
          render: (_, row) => (
            <div className="flex items-center gap-3">
              <img
                src={row.avatar}
                alt={row.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <span className="font-semibold">{row.name}</span>
                <span className="text-gray-500 text-xs">{row.idNumber}</span>
              </div>
            </div>
          ),
        },
        {
          key: "email",
          label: "البريد الإلكتروني/الجوال",
          render: (_, row) => (
            <div className="flex flex-col text-sm">
              <a href={`mailto:${row.email}`} className="font-medium">
                {row.email}
              </a>
              <a href={`tel:${row.phone}`} dir="ltr" className="text-gray-500">
                {row.phone}
              </a>
            </div>
          ),
        },
        {
          key: "createdAt",
          label: "تاريخ الإضافة",
        },
        {
          key: "type",
          label: "نوع الحساب / الدور",
        },
        {
          key: "ordersCount",
          label: "عدد الطلبات",
        },
        {
          key: "lastLoginAt",
          label: "أخر تسجيل دخول",
        },
        {
          key: "isActive",
          label: "الحالة",
          render: (val) => (
            <StatusToggle
              status={val ? "active" : "inactive"}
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
