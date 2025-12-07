import { StatusToggle, GeneralTable, ActionMenu } from "@/components";
import type { Product } from "@/types/products";
import { product } from "@/assets/images";
import { useState } from "react";
import { paths } from "@/routes/paths";
import { useNavigate } from "react-router-dom";

export function TableContents() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<string[]>([]);
  const data: Product[] = [
    {
      id: "1",
      name: "كابتشينو",
      thumb: product,
      idNumber: "ID-5579543",
      type: "قهوة",
      category: "مشروبات",
      price: "00 ريال",
      createdAt: "31 يناير 2026",
      isActive: true,
    },
    {
      id: "2",
      name: "آيس كوُفي",
      thumb: product,
      idNumber: "ID-5678788",
      type: "ساندوتشات",
      category: "ماكولات",
      price: "30 ريال",
      createdAt: "30 فبراير 2026",
      isActive: false,
    },
    {
      id: "3",
      name: "شاي",
      thumb: product,
      idNumber: "ID-5678788",
      type: "شاي",
      category: "مشروبات",
      price: "00 ريال",
      createdAt: "30 فبراير 2026",
      isActive: false,
    },
    {
      id: "4",
      name: "مياه معدنية 500 مل",
      thumb: product,
      idNumber: "ID-5678788",
      type: "مياه",
      category: "مشروبات",
      price: "5 ريال",
      createdAt: "5 فبراير 2026",
      isActive: true,
    },
    {
      id: "5",
      name: "مربية",
      thumb: product,
      idNumber: "ID-5678788",
      type: "تنظيف",
      category: "خدمات",
      price: "20 ريال",
      createdAt: "12 مارس 2025",
      isActive: false,
    },
  ];
  return (
    <GeneralTable<Product>
      data={data}
      selectable
      defaultSelected={selectedRow}
      onSelectionChange={setSelectedRow}
      actions={(product) => (
        <ActionMenu
          onView={() => navigate(paths.dashboard.products.view(product.id))}
          onEdit={() => console.log("edit", product.id)}
          onDelete={() => console.log("delete", product.id)}
        />
      )}
      className="col-span-full"
      columns={[
        {
          key: "name",
          label: "اسم المنتج",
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
          key: "type",
          label: "نوع المنتج",
        },
        {
          key: "category",
          label: "تصنيف المنتج",
        },
        {
          key: "price",
          label: "السعر",
        },
        {
          key: "createdAt",
          label: "تاريخ الأضافة",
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
