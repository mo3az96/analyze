import {
  TableTabsFilters,
  TableFormFilters,
  TableContents,
} from "@/sections/TechnicalSupport/components/TechnicalSupportListView";

export default function TechnicalSupportListView() {
  return (
    <div className="flex flex-col gap-6">
      <TableTabsFilters />
      <TableFormFilters />
      <TableContents />
    </div>
  );
}
