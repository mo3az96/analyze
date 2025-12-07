import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components";
import { AddTicketForm } from "@/sections/TechnicalSupport/components/TechnicalSupportCreateView";

interface TechnicalSupportCreateViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function TechnicalSupportCreateView({
  open,
  onOpenChange,
}: TechnicalSupportCreateViewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-10 bg-natural">
        <DialogHeader>
          <DialogTitle className="text-[20px] font-bold">
            إنشاء تذكرة جديده
          </DialogTitle>
        </DialogHeader>
        <AddTicketForm />
      </DialogContent>
    </Dialog>
  );
}
