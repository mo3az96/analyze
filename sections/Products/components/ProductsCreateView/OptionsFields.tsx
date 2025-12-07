import { useState, type KeyboardEvent } from "react";
import {
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Button,
} from "@/components";
import { Plus, CircleX, Info } from "lucide-react";

type OptionType = "single" | "multy";

interface ProductOption {
  name: string;
  type: OptionType;
  values: string[];
}

export function OptionsFields() {
  const [options, setOptions] = useState<ProductOption[]>([]);
  const [currentName, setCurrentName] = useState("");
  const [currentType, setCurrentType] = useState<OptionType>("single");
  const [currentValueInput, setCurrentValueInput] = useState("");
  const [currentValues, setCurrentValues] = useState<string[]>([]);

  const handleAddValue = () => {
    const trimmed = currentValueInput.trim();
    if (trimmed && !currentValues.includes(trimmed)) {
      setCurrentValues((prev) => [...prev, trimmed]);
    }
    setCurrentValueInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddValue();
    }
  };

  const handleRemoveValue = (value: string) => {
    setCurrentValues((prev) => prev.filter((v) => v !== value));
  };

  const handleAddOption = () => {
    if (!currentName || currentValues.length === 0) return;

    const newOption: ProductOption = {
      name: currentName,
      type: currentType,
      values: currentValues,
    };

    setOptions((prev) => [...prev, newOption]);
    setCurrentName("");
    setCurrentType("single");
    setCurrentValues([]);
    setCurrentValueInput("");
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          placeholder="أسم خاصية التحضير"
          value={currentName}
          onChange={(e) => setCurrentName(e.target.value)}
        />

        <Select
          value={currentType}
          onValueChange={(val: OptionType) => setCurrentType(val)}
        >
          <SelectTrigger>
            <SelectValue placeholder="نوع الأختيارات" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="multy">اختيار متعدد </SelectItem>
            <SelectItem value="single">اختيار فردي </SelectItem>
          </SelectContent>
        </Select>

        <div className="flex flex-col gap-2 col-span-full">
          <Input
            placeholder="أدخل الاختيارات هنا"
            value={currentValueInput}
            onChange={(e) => setCurrentValueInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <span className="flex items-center gap-1 text-[#5F6972] font-bold text-[12px]">
            <Info className="w-3 h-3" />
            مع ضغط إدخال يمكن كتابة اختيار جديد
          </span>
        </div>

        {currentValues.length > 0 && (
          <div className="flex flex-wrap gap-2 col-span-full">
            {currentValues.map((val, idx) => (
              <span
                key={idx}
                className="flex items-center gap-2 text-info-main px-2 h-[32px] bg-info-16 rounded-full text-[14px] font-medium"
              >
                {val}
                <button
                  onClick={() => handleRemoveValue(val)}
                  className="text-info-main hover:text-destructive cursor-pointer"
                >
                  <CircleX className="w-[13px] h-[13px]" />
                </button>
              </span>
            ))}
          </div>
        )}

        <Button
          onClick={handleAddOption}
          className="flex items-center justify-center gap-1 m-0 ms-auto col-span-full"
        >
          إضافة <Plus className="w-4 h-4" />
        </Button>
      </div>

      {options.length > 0 && (
        <Table className="text-start">
          <TableHeader>
            <TableRow>
              <TableHead className="text-start">اسم الخاصية</TableHead>
              <TableHead className="text-start">النوع</TableHead>
              <TableHead className="text-start">الاختيارات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {options.map((opt, idx) => (
              <TableRow key={idx}>
                <TableCell>{opt.name}</TableCell>
                <TableCell>{opt.type === "multy" ? "متعدد" : "فردي"}</TableCell>
                <TableCell>{opt.values.join(", ")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
