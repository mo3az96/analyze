import {
  Input,
  FileUpload,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  RadioGroup,
  RadioGroupItem,
  PasswordInput,
  Label,
} from "@/components";
import { ActionButtons } from "./";
import { useState } from "react";
export function AddUserForm() {
  const [mode, setMode] = useState<"single" | "group">("single");
  const handleCreate = () => {
    console.log("Done");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <RadioGroup
        className="flex items-center gap-[40px] h-[36px] col-span-full"
        value={mode}
        onValueChange={(v) => setMode(v as "single" | "group")}
      >
        <div className="flex items-center gap-[10px]">
          <RadioGroupItem value="single" id="single" />
          <Label htmlFor="single">إضافة فردية</Label>
        </div>
        <div className="flex items-center gap-[10px]">
          <RadioGroupItem value="group" id="group" />
          <Label htmlFor="group">إضافة مجموعة من الموظفين</Label>
        </div>
      </RadioGroup>
      {mode === "single" && (
        <>
          <Input
            placeholder="أسم المستخدم"
            type="text"
            className="w-full col-span-full"
          />
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="نوع الحساب" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="type_1">نوع الحساب</SelectItem>
              <SelectItem value="type_2">نوع الحساب</SelectItem>
              <SelectItem value="type_3">نوع الحساب</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="الدور (أختيارى)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="role_1">الدور (أختيارى)</SelectItem>
              <SelectItem value="role_2">الدور (أختيارى)</SelectItem>
              <SelectItem value="role_3">الدور (أختيارى)</SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="البريد الألكترونى"
            type="email"
            className="w-full"
          />
          <PasswordInput placeholder="كلمة المرور" className="w-full" />
          <Input placeholder="الجوال" type="tel" className="w-full" />
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="مكان العمل" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="place_1">مكان العمل</SelectItem>
              <SelectItem value="place_2">مكان العمل</SelectItem>
              <SelectItem value="place_3">مكان العمل</SelectItem>
            </SelectContent>
          </Select>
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
        </>
      )}

      {mode === "group" && (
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
      )}
      <ActionButtons
        onCreate={handleCreate}
        onCancel={handleCancel}
        buttonText="إضافة مستخدم"
      />
    </div>
  );
}
