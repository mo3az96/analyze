import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components";
import { AddPlaceForm } from "@/sections/Places/components/PlacesCreateView";

interface PlaceCreateViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PlaceCreateView({
  open,
  onOpenChange,
}: PlaceCreateViewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-10 bg-natural">
        <DialogHeader>
          <DialogTitle className="text-[20px] font-bold">
            إضافة مكان جديد
          </DialogTitle>
        </DialogHeader>
        <AddPlaceForm />
      </DialogContent>
    </Dialog>
  );
}
