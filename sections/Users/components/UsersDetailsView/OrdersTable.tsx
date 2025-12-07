import { GeneralTable } from "@/components";
import type { Order, OrderStatusType } from "@/types/orders";
import { user } from "@/assets/images";
import { useState } from "react";
import { OrderStatusBadge } from "./OrderStatusBadge";

export function OrdersTable() {
  const [selectedRow, setSelectedRow] = useState<string[]>([]);
  const data: Order[] = [
    {
      id: "1",
      orderNumber: "ORD-89745",
      products: ["قهوة", "مياه"],
      user: { name: "حمزة عمرو", avatarUrl: user },
      orderDateTime: "30 فبراير 2026 /12:00 مساءا",
      daysOfOrder: ["السبت"],
      location: "غرفة الاجتماع",
      price: "00 ريال",
      status: "pending",
    },
    {
      id: "2",
      orderNumber: "ORD-57689",
      products: ["شاي", "قهوة"],
      user: { name: "مصطفى محمد", avatarUrl: user },
      orderDateTime: "30 فبراير 2026 /12:00 مساءا",
      daysOfOrder: ["الأحد", "الثلاثاء", "الخميس"],
      location: "المكتب الهندسي",
      price: "00 ريال",
      status: "in-progress",
    },
    {
      id: "3",
      orderNumber: "ORD-57865",
      products: ["كابتشينو", "قهوة تركي"],
      user: { name: "علي إيهاب", avatarUrl: user },
      orderDateTime: "30 فبراير 2026 /12:00 مساءا",
      daysOfOrder: ["يوميًا"],
      location: "الاستقبال",
      price: "20 ريال",
      status: "completed",
    },
    {
      id: "4",
      orderNumber: "ORD-51155",
      products: ["قهوة مثلجة", "استكانة مياه"],
      user: { name: "عمرو كمال", avatarUrl: user },
      orderDateTime: "30 فبراير 2026 /12:00 مساءا",
      daysOfOrder: ["الإثنين"],
      location: "مكتب 1",
      price: "30 ريال",
      status: "draft",
    },
  ];
  return (
    <GeneralTable<Order>
      data={data}
      selectable
      defaultSelected={selectedRow}
      onSelectionChange={setSelectedRow}
      className="col-span-full"
      columns={[
        {
          key: "orderNumber",
          label: "رقم الطلب",
        },
        {
          key: "products",
          label: "المشروبات",
          render: (_, row) => row.products.join("، "),
        },
        {
          key: "orderDateTime",
          label: "تاريخ / وقت الطلب",
        },
        {
          key: "daysOfOrder",
          label: "تكرار الطلب",
          render: (_, row) => {
            return (
              <>
                {row.daysOfOrder?.length > 0 && (
                  <span>{row.daysOfOrder.join("، ")}</span>
                )}
              </>
            );
          },
        },
        {
          key: "price",
          label: "سعر الطلب",
        },
        {
          key: "status",
          label: "حالة التذكرة",
          render: (val) => (
            <span className="text-right block">
              <OrderStatusBadge status={val as OrderStatusType} />
            </span>
          ),
          className: "text-right font-bold",
        },
      ]}
    />
  );
}
