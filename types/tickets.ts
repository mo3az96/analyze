export type TicketStatusType =
  | "resolved"
  | "pending"
  | "closed"
  | "in-progress"
  | "rejected";

export interface TicketStatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  ticketType: string;
  title: string;
  description: string;
  creationDate: string;
  user: {
    name: string;
    avatarUrl?: string;
  };
  status: TicketStatusType;
}
