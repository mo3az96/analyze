import { GeneralTable } from "@/components";
import type { Order, OrderStatusType } from "@/types/orders";
import { user } from "@/assets/images";
import { OrderStatusBadge } from "./OrderStatusBadge";


const orders: Order[] = [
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

export function LattestOrdersTable({
  data = orders,
  onSelectionChange,
  defaultSelected = [],
  actions,
}: {
  data?: Order[];
  defaultSelected?: string[];
  onSelectionChange?: (selected: string[]) => void;
  actions?: (row: Order) => React.ReactNode;
}) {
  return (
    <GeneralTable<Order>
      data={data}
      selectable
      defaultSelected={defaultSelected}
      onSelectionChange={onSelectionChange}
      actions={actions}
      className="col-span-full"
      columns={[
        {
          key: "orderNumber",
          label: "رقم الطلب",
        },
        {
          key: "products",
          label: "المنتجات",
          render: (_, row) => row.products.join("، "),
        },
        {
          key: "user",
          label: "اسم المستخدم",
          render: (_, row) => (
            <div className="flex items-center gap-3">
              {row.user.avatarUrl && (
                <img
                  src={row.user.avatarUrl}
                  alt={row.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <span className="font-semibold">{row.user.name}</span>
            </div>
          ),
        },
        {
          key: "orderDateTime",
          label: "تاريخ / وقت الطلب",
          render: (_, row) => {
            return (
              <div className="flex flex-col">
                <span className="font-medium">{row.orderDateTime}</span>
                {row.daysOfOrder?.length > 0 && (
                  <span className="text-xs text-gray-500">
                    {row.daysOfOrder.join("، ")}
                  </span>
                )}
              </div>
            );
          },
        },
        {
          key: "location",
          label: "مكان الطلب",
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
