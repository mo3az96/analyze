import { Card, CardTitle, CardHeader, CardContent } from "@/components";
import type { StatisticsCardsProps } from "@/types/adminDashboard";

export const StatisticsCards: React.FC<StatisticsCardsProps> = ({ cards }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:[grid-template-columns:repeat(auto-fit,minmax(0,1fr))] gap-4 col-span-full">
      {cards.map((card) => (
        <Card key={card.title} className="bg-info-light shadow-none text-white">
          <CardHeader>
            <CardTitle className="text-[20px] font-bold">
              {card.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h3 className="text-[24px] font-bold">{card.value}</h3>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
