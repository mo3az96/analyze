import { GeneralTable, ActionMenu } from "@/components";
import { useState } from "react";
import { paths } from "@/routes/paths";
import { useNavigate } from "react-router-dom";
import type { Ticket, TicketStatusType } from "@/types/tickets";
import { user } from "@/assets/images";
import { TicketStatusBadge } from "./TicketStatusBadge";

export function TableContents() {
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const navigate = useNavigate();

  const tickets: Ticket[] = [
    {
      id: "1",
      ticketNumber: "TEC-89745",
      ticketType: "فنية",
      title: "عنوان هنا",
      description: "يتم كتابة نص هنا لوصف المشكلة بالتفص...",
      user: { name: "حمزة عمرو", avatarUrl: user },
      creationDate: "31 يناير 2026",
      status: "resolved",
    },
    {
      id: "2",
      ticketNumber: "TEC-89745",
      ticketType: "مالية",
      title: "عنوان هنا",
      description: "يتم كتابة نص هنا لوصف المشكلة بالتفص...",
      user: { name: "حمزة عمرو", avatarUrl: user },
      creationDate: "31 يناير 2026",
      status: "pending",
    },
    {
      id: "3",
      ticketNumber: "TEC-89745",
      ticketType: "فنية",
      title: "عنوان هنا",
      description: "يتم كتابة نص هنا لوصف المشكلة بالتفص...",
      user: { name: "مصطفى محمد", avatarUrl: user },
      creationDate: "31 يناير 2026",
      status: "closed",
    },
    {
      id: "4",
      ticketNumber: "TEC-89745",
      ticketType: "مالية",
      title: "عنوان هنا",
      description: "يتم كتابة نص هنا لوصف المشكلة بالتفص...",
      user: { name: "علي إيهاب", avatarUrl: user },
      creationDate: "31 يناير 2026",
      status: "in-progress",
    },
    {
      id: "5",
      ticketNumber: "TEC-89745",
      ticketType: "اقتراحات",
      title: "عنوان هنا",
      description: "يتم كتابة نص هنا لوصف المشكلة بالتفص...",
      user: { name: "عمرو كمال", avatarUrl: user },
      creationDate: "31 يناير 2026",
      status: "rejected",
    },
  ];
  return (
    <GeneralTable<Ticket>
      data={tickets}
      columns={[
        {
          key: "ticketNumber",
          label: "رقم التذكرة",
        },
        {
          key: "ticketType",
          label: "نوع التذكرة",
        },
        {
          key: "title",
          label: "عنوان التذكرة",
        },
        {
          key: "user",
          label: "انشأت بواسطة",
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
          key: "description",
          label: "وصف المشكلة",
          render: (_, row) => row.description.slice(0, 20) + "...",
        },
        {
          key: "creationDate",
          label: "تاريخ الإنشاء",
        },
        {
          key: "status",
          label: "حالة التذكرة",
          render: (val) => (
            <span className="text-right block">
              <TicketStatusBadge status={val as TicketStatusType} />
            </span>
          ),
        },
      ]}
      selectable
      defaultSelected={selectedTickets}
      onSelectionChange={setSelectedTickets}
      actions={(ticket) => (
        <ActionMenu
          onView={() =>
            navigate(
              paths.dashboard.technicalSupport.view(ticket.id.toString())
            )
          }
          onEdit={() => console.log("Edit", ticket.id)}
          onDelete={() => console.log("Delete", ticket.id)}
        />
      )}
      defaultPage={1}
      defaultRowsPerPage={10}
    />
  );
}
