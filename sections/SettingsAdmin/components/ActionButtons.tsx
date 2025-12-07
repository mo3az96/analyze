import { Button } from "@/components";

interface ActionButtonsProps {
  onSave?: () => void;
  onCancel?: () => void;
  submitText?: string;
  disabled?: boolean;
}

export function ActionButtons({
  onSave,
  onCancel,
  submitText = "حفظ التغييرات",
  disabled = false,
}: ActionButtonsProps) {
  return (
    <div className="flex gap-10">
      <Button
        className="text-[18px] font-bold h-[50px] px-5.5 py-0"
        onClick={onSave}
        disabled={disabled}
      >
        {disabled ? "جاري الحفظ..." : submitText}
      </Button>
      <Button
        variant="outline"
        className="text-[18px] font-bold h-[50px] px-5.5 py-0 rounded-[25px]"
        onClick={onCancel}
        disabled={disabled}
      >
        إلغاء
      </Button>
    </div>
  );
}
