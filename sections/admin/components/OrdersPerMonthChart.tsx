import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";

import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
  ChartContainer,
  type ChartConfig,
} from "@/components";

const chartData = [
  { month: "يناير", cards: 97 },
  { month: "فبراير", cards: 85 },
  { month: "مارس", cards: 95 },
  { month: "أبريل", cards: 97 },
  { month: "مايو", cards: 95 },
  { month: "يونيو", cards: 99 },
  { month: "يوليو", cards: 85 },
  { month: "أغسطس", cards: 48 },
  { month: "سبتمبر", cards: 95 },
  { month: "أكتوبر", cards: 39 },
  { month: "نوفمبر", cards: 52 },
  { month: "ديسمبر", cards: 62 },
];

const chartConfig = {
  cards: {
    label: "عدد البطاقات النشطة",
    color: "#9c9573",
  },
} satisfies ChartConfig;

export function OrdersPerMonthChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-bold">
          إجمالى عدد الطلبات لكل شهر
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <ChartContainer config={chartConfig} className="pt-[20px]">
          <BarChart data={chartData} className="[&>svg]:[overflow:unset]">
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              style={{
                fill: "#919EAB",
                fontSize: 12,
                fontWeight: 400,
              }}
              label={{
                value: "الشهور",
                position: "insideBottom",
                offset: -15,
                style: {
                  textAnchor: "middle",
                  fill: "#333333",
                  fontSize: 13,
                  fontWeight: 400,
                },
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              style={{
                fill: "#919EAB",
                fontSize: 13,
                fontWeight: 400,
              }}
              label={{
                value: "عدد الطلبات",
                angle: -90,
                position: "insideLeft",
                offset: 10,
                style: {
                  textAnchor: "middle",
                  fill: "#333333",
                  fontSize: 13,
                  fontWeight: 400,
                },
              }}
            />
            <Bar dataKey="cards" fill="#9c9573" radius={0}>
              <LabelList
                position="top"
                offset={10}
                className="fill-[#5F6972]"
                fontWeight={600}
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
