import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CopyButton } from "@/components";
import { DataField } from "./index";

interface Attachment {
  imgUrl: string;
  alt: string;
}
interface BasicDataProps {
  number: string;
  date: string;
  type: string;
  desc: string;
  attachments?: Attachment[];
}

export const BasicDataCard: React.FC<BasicDataProps> = ({
  number,
  date,
  type,
  desc,
  attachments = [],
}) => {
  return (
    <div className="col-span-3 bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
      <Accordion type="single" collapsible defaultValue="basic-card-data">
        <AccordionItem value="basic-card-data">
          <AccordionTrigger className="text-[16px] font-bold p-0">
            بيانات التذكرة الأساسية
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            <DataField label="رقم التذكرة:" value={number}>
              <CopyButton text={number} />
            </DataField>
            <DataField label="تاريخ الأنشاء:" value={date} />
            <DataField label="نوع التذكرة:" value={type} />
            <DataField label="وصف المشكلة:" value={desc} />
            {attachments?.length > 0 ? (
              <div className="flex gap-[8px] text-[14px] mb-[8px] pt-[4px]" >
                <span className="text-[#666666] w-[150px]">المرفقات</span>
                {attachments?.map((item, index) => (
                  <img
                    key={index}
                    src={item.imgUrl}
                    alt={item.alt}
                    className="w-[80px] h-[80px] object-cover rounded-md"
                  />
                ))}
              </div>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
