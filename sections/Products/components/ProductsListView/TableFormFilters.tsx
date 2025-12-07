import {
  InputWithIcon,
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components";
import type { TableFormFilters } from "@/types/filters";
import { Search } from "lucide-react";

export function TableFormFilters({
  searchPlaceholder = "أبحث هنا",
  onSearchChange,
  onFilterChange,
  onSortChange,
}: TableFormFilters) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="col-span-1 sm:col-span-2 lg:col-span-2">
        <InputWithIcon
          icon={<Search />}
          placeholder={searchPlaceholder}
          type="text"
          className="bg-transparent"
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>

      <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col sm:flex-row gap-2">
        <Select onValueChange={onFilterChange} >
          <SelectTrigger className="w-full bg-transparent">
            <SelectValue placeholder="تصفيه بواسطة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">الأحدث</SelectItem>
            <SelectItem value="oldest">الأقدم</SelectItem>
            <SelectItem value="most-used">الأكثر استخداماً</SelectItem>
          </SelectContent>
        </Select>
        <Select onValueChange={onSortChange}>
          <SelectTrigger className="w-full bg-transparent">
            <SelectValue placeholder="ترتيب بواسطة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">الأحدث</SelectItem>
            <SelectItem value="oldest">الأقدم</SelectItem>
            <SelectItem value="most-used">الأكثر استخداماً</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
