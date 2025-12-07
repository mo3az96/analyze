import {
  TableFormFilters,
  TableTabsFilters,
  TableContents,
} from "@/sections/Places/components/PlacesListView";
export default function PlacesListView() {
  return (
    <div className="flex flex-col gap-4">
      <TableTabsFilters />
      <TableFormFilters />
      <TableContents />
    </div>
  );
}
