import {
  Input,
  FileUpload,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components";
import { ActionButtons } from "./";
export function AddCategoryForm() {
  const handleCreate = () => {
    console.log("Done");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="flex flex-col gap-4">
      <Input placeholder="أسم التصنيف" type="text" className="w-full" />
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="نوع التصنيف" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="category_1">مشروبات</SelectItem>
          <SelectItem value="category_2">ماكولات</SelectItem>
          <SelectItem value="category_3">خدمات</SelectItem>
        </SelectContent>
      </Select>
      <Textarea
        placeholder="الوصف"
        className="w-full h-[100px] col-span-full"
      />
      <FileUpload
        accept="image/*,.pdf"
        maxSize={3}
        className="col-span-full"
        onFileSelect={(files) => {
          if (Array.isArray(files) && files.length > 0) {
            console.log("Selected file:", files[0].name);
          }
        }}
      />
      <ActionButtons
        onCreate={handleCreate}
        onCancel={handleCancel}
        buttonText="إضافة تصنيف"
      />
    </div>
  );
}
