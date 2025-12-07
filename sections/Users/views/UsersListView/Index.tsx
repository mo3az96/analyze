import {
  TableFormFilters,
  TableTabsFilters,
  TableContents,
} from "@/sections/Users/components/UsersListView";
export default function UsersListView() {
  return (
    <div className="flex flex-col gap-4">
      <TableTabsFilters />
      <TableFormFilters />
      <TableContents />
    </div>
  );
}
