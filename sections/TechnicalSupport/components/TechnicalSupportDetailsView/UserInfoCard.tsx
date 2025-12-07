import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CopyButton } from "@/components";
import { DataField } from "./index";
interface UserInfoProps {
  id: string;
  user_name: string;
  company_name: string;
  email: string;
  telephone: string;
}

export const UserInfoCard: React.FC<UserInfoProps> = ({
  id,
  user_name,
  company_name,
  email,
  telephone,
}) => {
  return (
    <div className="col-span-3 bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
      <Accordion type="single" collapsible defaultValue="user-card-data">
        <AccordionItem value="user-card-data">
          <AccordionTrigger className="text-[16px] font-bold p-0">
            بيانات منشأ التذكرة
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            <DataField label="رقم ألمشترك:" value={id}>
              <CopyButton text={id} />
            </DataField>
            <DataField label="أسم المشترك:" value={user_name} />
            <DataField label="أسم الشركة:" value={company_name} />
            <DataField label="البريد الألكترونى:" value={email} />
            <DataField label="الجوال:" value={telephone} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
