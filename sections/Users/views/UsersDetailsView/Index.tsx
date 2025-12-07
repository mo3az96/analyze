import { placeholder } from "@/assets/images";
import {
  UserDetails,
  RelatedOrders,
} from "@/sections/Users/components/UsersDetailsView";

export default function UsersDetailsView() {
  return (
    <div className="flex flex-col gap-4">
      <UserDetails
        name="أسم المستخدم هنا"
        avatar={placeholder}
        idNumber="ID-012564"
        email="Example@gmail.com"
        phone="+9600 248 159 358"
        type="موظف "
        createdAt="31 يناير 2026 "
        isActive={true}
      />
      <RelatedOrders />
    </div>
  );
}
