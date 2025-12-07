import { Button } from "@/components";

interface ActionButtonsProps {
  onCreate?: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
  buttonText?: string;
}

export function ActionButtons({ 
  onCreate, 
  onCancel, 
  isLoading = false,
  buttonText = "إضافة"
}: ActionButtonsProps) {
  return (
    <div className="flex gap-10">
      <Button
        className="text-[18px] font-bold py-3 px-5.5"
        onClick={onCreate}
        disabled={isLoading}
      >
        {isLoading ? "جاري الحفظ..." : buttonText}
      </Button>
      <Button
        variant="outline"
        className="text-[18px] font-bold py-3 px-5.5 rounded-[24px]"
        onClick={onCancel}
        disabled={isLoading}
      >
        إلغاء
      </Button>
    </div>
  );
}

