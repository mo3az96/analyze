import { StatusToggle, GeneralTable, ActionMenu } from "@/components";
import type { Place } from "@/types/places";
import { useState } from "react";
import { paths } from "@/routes/paths";
import { useNavigate } from "react-router-dom";

export function TableContents() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<string[]>([]);
  const data: Place[] = [
    {
      id: "1",
      name: "اسم المكان",
      idNumber: "ID-55795443",
      desc: "الوصف إن وجد",
      createdAt: "31 يناير 2026",
      floor: "",
      isActive: true,
    },
    {
      id: "2",
      name: "اسم المكان",
      idNumber: "ID-5678788",
      desc: "الوصف إن وجد",
      createdAt: "30 فبراير 2026",
      floor: "1",
      isActive: false,
    },
    {
      id: "3",
      name: "اسم المكان",
      idNumber: "ID-5678788",
      desc: "الوصف إن وجد",
      createdAt: "5 فبراير 2026",
      floor: "2",
      isActive: true,
    },
    {
      id: "4",
      name: "اسم المكان",
      idNumber: "ID-5678788",
      desc: "الوصف إن وجد",
      createdAt: "12 مارس 2025",
      floor: "",
      isActive: false,
    },
  ];
  return (
    <GeneralTable<Place>
      data={data}
      selectable
      defaultSelected={selectedRow}
      onSelectionChange={setSelectedRow}
      actions={(place) => (
        <ActionMenu
          onView={() => navigate(paths.dashboard.places.view(place.id))}
          onEdit={() => console.log("edit", place.id)}
          onDelete={() => console.log("delete", place.id)}
        />
      )}
      className="col-span-full"
      columns={[
        {
          key: "name",
          label: "اسم المكان",
          render: (_, row) => (
            <p className="text-text m0">
              {row.name}
              <span className="text-[#737373] block"> {row.idNumber}</span>
            </p>
          ),
        },
        {
          key: "createdAt",
          label: "تاريخ الأضافة",
        },
        {
          key: "desc",
          label: "الوصف",
          render: (_, row) => row.desc.slice(0, 20) + "...",
        },
        {
          key: "floor",
          label: "الدور",
          render: (_, row) => (row.floor === "" ? "-" : row.floor),
        },
        {
          key: "isActive",
          label: "الحالة",
          render: (val) => (
            <StatusToggle
              status={val ? "active" : "inactive"}
              activeLabel="نشط"
              inactiveLabel="موقوف"
              onChange={(currentStaus) =>
                console.log("new status = ", currentStaus)
              }
            />
          ),
        },
      ]}
    />
  );
}
