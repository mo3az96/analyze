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
export function BasicInfoFields() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input placeholder="أسم المنتج" type="text" className="w-full" />
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="نوع المنتج" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="drink">مشروبات</SelectItem>
          <SelectItem value="food">ماكولات</SelectItem>
          <SelectItem value="service">خدمات</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="تصنيف المنتج" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="category_1">مشروبات</SelectItem>
          <SelectItem value="category_2">ماكولات</SelectItem>
          <SelectItem value="category_3">مشروبات</SelectItem>
          <SelectItem value="category_4">خدمات</SelectItem>
        </SelectContent>
      </Select>
      <Input placeholder="السعر" type="text" className="w-full" />
      <Textarea
        placeholder="وصف المنتج"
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
    </div>
  );
}
