import { Card, CardTitle, CardHeader, CardContent } from "@/components";

type Timeline = {
  label: string;
  date: string;
};

type TicketLogProps = {
  timeline: Timeline[];
};

export function TicketLog({ timeline }: TicketLogProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[16px] font-bold p-0">سجل التذكرة</CardTitle>
      </CardHeader>
      <CardContent>
        {timeline.map((item, index) => (
          <div
            key={index}
            className="flex items-start justify-start gap-[8px] relative mb-[12px]"
          >
            <div className="w-[24px] h-[24px] flex items-center justify-center">
              <div className="w-[12px] h-[12px] bg-[#D3CCC2] rounded-full" />
            </div>

            <div>
              <div className="text-[14px] text-[#303030] font-bold">
                {item.label}
              </div>
              <div className="text-[12px] text-[#999999] font-light mt-[4px]">
                {item.date}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
