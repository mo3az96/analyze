import {
  StatisticsCards,
  TechnicalSupportChart,
  OrdersPerMonthChart,
  LattestOrdersCard,
} from "@/sections/admin/components";

const cards = [
  {
    title: "إجمالى الطلبات/شهريا",
    value: 500,
  },
  {
    title: "الطلبات التى تجهز/يوميا",
    value: 20,
  },
  {
    title: "إجمالى المستخدمين",
    value: 50,
  },
  {
    title: "إجمالى المنتجات",
    value: 5,
  },
];
export default function DashboardAdminView() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr]">
      <StatisticsCards cards={cards} />
      <TechnicalSupportChart />
      <OrdersPerMonthChart />
      <LattestOrdersCard />
    </div>
  );
}
