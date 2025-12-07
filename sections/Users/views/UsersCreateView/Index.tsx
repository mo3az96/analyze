import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components";
import { AddUserForm } from "@/sections/Users/components/UsersCreateView";

interface UserCreateViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserCreateView({
  open,
  onOpenChange,
}: UserCreateViewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-10 bg-natural">
        <DialogHeader>
          <DialogTitle className="text-[20px] font-bold">
          إضافة مستخدم جديد
          </DialogTitle>
        </DialogHeader>
        <AddUserForm />
      </DialogContent>
    </Dialog>
  );
}
