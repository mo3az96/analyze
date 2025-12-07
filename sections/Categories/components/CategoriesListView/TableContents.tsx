import { StatusToggle, GeneralTable, ActionMenu } from "@/components";
import type { Category } from "@/types/categories";
import { product } from "@/assets/images";
import { useState } from "react";
import { paths } from "@/routes/paths";
import { useNavigate } from "react-router-dom";

export function TableContents() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<string[]>([]);
  const data: Category[] = [
    {
      id: "1",
      name: "قهوة",
      thumb: product,
      idNumber: "ID-5579543",
      description: "إت وجد وصف يظهر هنا",
      createdAt: "31 يناير 2026",
      type: "مشروبات",
      productCount: 35,
      isActive: true,
    },
    {
      id: "2",
      name: "شاي",
      thumb: product,
      idNumber: "ID-5678788",
      description: "إت وجد وصف يظهر هنا",
      createdAt: "30 فبراير 2026",
      type: "مشروبات",
      productCount: 10,
      isActive: false,
    },
    {
      id: "3",
      name: "سناكس",
      thumb: product,
      idNumber: "ID-5678788",
      description: "إت وجد وصف يظهر هنا",
      createdAt: "5 فبراير 2026",
      type: "ماكولات",
      productCount: 30,
      isActive: true,
    },
    {
      id: "4",
      name: "تنظيف",
      thumb: product,
      idNumber: "ID-5678788",
      description: "إت وجد وصف يظهر هنا",
      createdAt: "12 مارس 2025",
      type: "خدمات",
      productCount: 15,
      isActive: false,
    },
  ];
  return (
    <GeneralTable<Category>
      data={data}
      selectable
      defaultSelected={selectedRow}
      onSelectionChange={setSelectedRow}
      actions={(category) => (
        <ActionMenu
          onView={() => navigate(paths.dashboard.categories.view(category.id))}
          onEdit={() => console.log("edit", category.id)}
          onDelete={() => console.log("delete", category.id)}
        />
      )}
      className="col-span-full"
      columns={[
        {
          key: "name",
          label: "اسم التصنيف",
          render: (_, row) => (
            <div className="flex items-center gap-3">
              {row.thumb && (
                <img
                  src={row.thumb}
                  alt={row.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <p className="text-text m-0">
                {row.name}
                <span className="text-[#737373] block"> {row.idNumber}</span>
              </p>
            </div>
          ),
        },
        {
          key: "createdAt",
          label: "تاريخ الأضافة",
        },
        {
          key: "type",
          label: "نوع التصنيف",
        },
        {
          key: "description",
          label: "الوصف",
          render: (_, row) => row.description.slice(0, 20) + "...",
        },
        {
          key: "productCount",
          label: "عدد المشروبات",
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
