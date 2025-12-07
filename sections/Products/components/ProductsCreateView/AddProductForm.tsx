import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";
import { ActionButtons, BasicInfoFields, OptionsFields } from "./";
export function AddProductForm() {
  const handleCreate = () => {
    console.log("Done");
  };

  const handleCancel = () => {
    console.log("Cancel");
  };
  return (
    <div className="flex flex-col gap-4">
      <Accordion
        type="multiple"
        className="grid grid-cols-1 gap-4"
        defaultValue={["basic-info-form", "options-form"]}
      >
        <div className="bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
          <AccordionItem value="basic-info-form">
            <AccordionTrigger className="text-[16px] font-bold p-0">
              تفاصيل اساسية
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-0">
              <BasicInfoFields />
            </AccordionContent>
          </AccordionItem>
        </div>
        <div className="bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
          <AccordionItem value="options-form">
            <AccordionTrigger className="text-[16px] font-bold p-0">
              تفاصيل التحضير
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-0">
              <OptionsFields />
            </AccordionContent>
          </AccordionItem>
        </div>
      </Accordion>
      <ActionButtons
        onCreate={handleCreate}
        onCancel={handleCancel}
        buttonText="إضافة مشروب"
      />
    </div>
  );
}
