import { LabelList, Pie, PieChart } from "recharts";

import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ChartLegend,
  ChartLegendContent,
  ChartContainer,
  type ChartConfig,
} from "@/components";
const chartData = [
  {
    status: "inProgress",
    label: "قيد التنفيذ",
    value: 35.5,
    fill: "#3790AB99",
  },
  {
    status: "pending",
    label: "قيد الانتظار",
    value: 28.4,
    fill: "#F0AA2699",
  },
  { status: "closed", label: "مغلقة", value: 18.4, fill: "#69499E99" },
  {
    status: "resolved",
    label: "تم الحل",
    value: 14.7,
    fill: "#27AE6099",
  },
  {
    status: "rejected",
    label: "مرفوضة",
    value: 10.2,
    fill: "#FE3B2999",
  },
];

const chartConfig = {
  value: {
    label: "النسبة",
  },
  inProgress: {
    label: "قيد التنفيذ",
    color: "#3790AB99",
  },
  pending: {
    label: "قيد الانتظار",
    color: "#F0AA2699",
  },
  closed: {
    label: "مغلقة",
    color: "#69499E99",
  },
  resolved: {
    label: "تم الحل",
    color: "#27AE6099",
  },
  rejected: {
    label: "مرفوضة",
    color: "#FE3B2999",
  },
} satisfies ChartConfig;

export function TechnicalSupportChart() {
  return (
    <Card className="flex flex-col rtl text-right">
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold">تذاكر الدعم</CardTitle>
          <Select defaultValue="يناير">
            <SelectTrigger className="w-[148px] text-sm bg-info-16 border-none">
              <SelectValue placeholder="اختر الشهر" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="يناير">يناير</SelectItem>
              <SelectItem value="فبراير">فبراير</SelectItem>
              <SelectItem value="مارس">مارس</SelectItem>
              <SelectItem value="أبريل">أبريل</SelectItem>
              <SelectItem value="مايو">مايو</SelectItem>
              <SelectItem value="يونيو">يونيو</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-2">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-w-[100%]"
        >
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="status"
              stroke="0"
              labelLine={false}
            >
              <LabelList
                dataKey="value"
                position="inside"
                fill="#303030"
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="status" />}
              className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
