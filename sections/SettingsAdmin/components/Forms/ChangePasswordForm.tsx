import { PasswordInput } from "@/components";
import { ActionButtons } from "../ActionButtons";

export function ChangePasswordForm() {
  const handleSave = () => {
    console.log("Saved");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="flex flex-col gap-[24px]">
      <PasswordInput placeholder="كلمة المرور الحالية" />
      <PasswordInput placeholder="كلمة المرور الجديدة" />
      <PasswordInput placeholder="تأكيد كلمة المرور الجديدة" />
      <ActionButtons onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
