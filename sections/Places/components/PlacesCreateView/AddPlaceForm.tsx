import { Input, Textarea } from "@/components";
import { ActionButtons } from "./";
export function AddPlaceForm() {
  const handleCreate = () => {
    console.log("Done");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="flex flex-col gap-4">
      <Input placeholder="أسم المكان" type="text" className="w-full" />
      <Input placeholder="الدور" type="text" className="w-full" />
      <Textarea
        placeholder="الوصف"
        className="w-full h-[100px] col-span-full"
      />
      <ActionButtons
        onCreate={handleCreate}
        onCancel={handleCancel}
        buttonText="إضافة مكان جديد"
      />
    </div>
  );
}
