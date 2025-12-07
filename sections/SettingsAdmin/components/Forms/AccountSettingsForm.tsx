import { Input, FileUpload } from "@/components";
import { ActionButtons } from "../ActionButtons";

export function AccountSettingsForm() {
  const handleSave = () => {
    console.log("Saved");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="flex flex-col gap-[24px] p-[24px_20px] rounded-[24px] border border-info-lighter">
      <div className="grid grid-cols-[1fr] md:grid-cols-[3fr_2fr] gap-[24px]">
        <div className="flex flex-col gap-[24px]">
          <Input placeholder="أسم الموظف" type="text" className="w-full" />
          <Input
            placeholder="البريد الألكترونى"
            type="email"
            className="w-full"
          />
          <Input placeholder="رقم الهاتف" type="tel" className="w-full text-right" />
        </div>
        <FileUpload
          accept="image/*,.pdf"
          maxSize={3}
          onFileSelect={(files) => {
            if (Array.isArray(files) && files.length > 0) {
              console.log("Selected file:", files[0].name);
            }
          }}
        />
      </div>
      <ActionButtons onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
