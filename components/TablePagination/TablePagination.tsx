import {
  Button,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rows: number) => void;
}

export function TablePagination({
  currentPage,
  totalPages,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: TablePaginationProps) {
  return (
    <div className="flex items-center justify-end p-4 border-t-0 bg-natural">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0 bg-transparent border-none text-text-main shadow-none"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0 bg-transparent border-none text-text-main shadow-none"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
        <span className="text-sm text-black-600 whitespace-nowrap">
          صفحة {currentPage} من {totalPages}
        </span>
        <div className="flex items-center gap-2">
          <Select
            value={rowsPerPage.toString()}
            onValueChange={(value) => {
              onRowsPerPageChange(Number(value));
              onPageChange(1);
            }}
          >
            <SelectTrigger className="h-[45px] bg-info-8 rounded-[8px] border-none px-3">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 صفوف / صفحة</SelectItem>
              <SelectItem value="20">20 صفوف / صفحة</SelectItem>
              <SelectItem value="50">50 صفوف / صفحة</SelectItem>
              <SelectItem value="100">100 صفوف / صفحة</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
