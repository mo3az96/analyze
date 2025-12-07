import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components";
import { AddCategoryForm } from "@/sections/Categories/components/CategoriesCreateView";

interface CategoryCreateViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CategoryCreateView({
  open,
  onOpenChange,
}: CategoryCreateViewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-10 bg-natural">
        <DialogHeader>
          <DialogTitle className="text-[20px] font-bold">
            إضافة تصنيف جديد
          </DialogTitle>
        </DialogHeader>
        <AddCategoryForm />
      </DialogContent>
    </Dialog>
  );
}
