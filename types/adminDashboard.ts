export interface StatisticsCard {
  title: string;
  value: string | number;
}

export interface StatisticsCardsProps {
  cards: StatisticsCard[];
}
