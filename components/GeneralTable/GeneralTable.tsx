import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Checkbox,
  TablePagination,
} from "@/components";
import { cn } from "@/lib/utils";

interface Column<T> {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  className?: string;
}

interface GeneralTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: (row: T) => React.ReactNode;
  selectable?: boolean;
  defaultSelected?: string[];
  onSelectionChange?: (selected: string[]) => void;
  defaultPage?: number;
  defaultRowsPerPage?: number;
  className?: string;
}

export function GeneralTable<T extends { id: string }>({
  data,
  columns,
  actions,
  selectable = false,
  defaultSelected = [],
  onSelectionChange,
  defaultPage = 1,
  defaultRowsPerPage = 10,
  className,
}: GeneralTableProps<T>) {
  const [selected, setSelected] = useState<string[]>(defaultSelected);
  const [currentPage, setCurrentPage] = useState(defaultPage);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);

  const isAllSelected = data.length > 0 && selected.length === data.length;
  const isIndeterminate = selected.length > 0 && selected.length < data.length;

  const handleSelectAll = (checked: boolean) => {
    const newSelected = checked ? data.map((row) => row.id) : [];
    setSelected(newSelected);
    onSelectionChange?.(newSelected);
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = checked
      ? [...selected, id]
      : selected.filter((s) => s !== id);
    setSelected(newSelected);
    onSelectionChange?.(newSelected);
  };

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div
      className={cn(
        "rounded-[24px] border-none overflow-hidden bg-natural [box-shadow:0px_2px_8px_0px_#55393926]",
        className
      )}
    >
      <Table className="border-0">
        <TableHeader className="bg-info-8 border-b-0 [&_tr]:border-b-0">
          <TableRow className="border-b-0">
            {selectable && (
              <TableHead className="w-[50px] px-4 py-4 flex items-center justify-end">
                <Checkbox
                  checked={isIndeterminate ? "indeterminate" : isAllSelected}
                  onCheckedChange={(state) => handleSelectAll(state === true)}
                  className="data-[state=checked]:bg-info-main data-[state=checked]:border-info-main
                  data-[state=indeterminate]:opacity-50 data-[state=indeterminate]:bg-info-main data-[state=indeterminate]:border-info-main data-[state=indeterminate]:text-white"
                />
              </TableHead>
            )}

            {columns.map((col) => (
              <TableHead
                key={String(col.key)}
                className={cn(
                  "text-right font-semibold px-4 py-3",
                  col.className
                )}
              >
                {col.label}
              </TableHead>
            ))}

            {actions && (
              <TableHead className="w-[50px] px-4 py-3" aria-label="Actions" />
            )}
          </TableRow>
        </TableHeader>

        <TableBody className="bg-natural">
          {paginatedData.map((row) => (
            <TableRow key={row.id} className="border-b-0 hover:bg-transparent">
              {selectable && (
                <TableCell className="w-[50px] px-4 py-3 flex items-center justify-end">
                  <Checkbox
                    checked={selected.includes(row.id)}
                    onCheckedChange={(state) =>
                      handleSelectRow(row.id, state === true)
                    }
                    className="data-[state=checked]:bg-info-main data-[state=checked]:border-info-main"
                  />
                </TableCell>
              )}

              {columns.map((col) => {
                const value = row[col.key];
                return (
                  <TableCell
                    key={String(col.key)}
                    className="text-right px-4 py-4"
                  >
                    {col.render
                      ? col.render(value, row)
                      : (value as React.ReactNode)}
                  </TableCell>
                );
              })}

              {actions && (
                <TableCell className="px-4 py-4">{actions(row)}</TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={setRowsPerPage}
      />
    </div>
  );
}
