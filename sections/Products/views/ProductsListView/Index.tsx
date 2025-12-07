import {
  TableFormFilters,
  TableTabsFilters,
  TableContents,
} from "@/sections/Products/components/ProductsListView";
export default function ProductsListView() {
  return (
    <div className="flex flex-col gap-4">
      <TableTabsFilters />
      <TableFormFilters />
      <TableContents />
    </div>
  );
}
