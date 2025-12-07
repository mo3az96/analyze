import {
  TableFormFilters,
  TableTabsFilters,
  TableContents,
} from "@/sections/Categories/components/CategoriesListView";
export default function CategoriesListView() {
  return (
    <div className="flex flex-col gap-4">
      <TableTabsFilters />
      <TableFormFilters />
      <TableContents />
    </div>
  );
}
