import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";
import { LattestOrdersTable } from ".";

export function LattestOrdersCard() {
  return (
    <div className="bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
      <Accordion type="single" collapsible defaultValue="lattest-orders-data">
        <AccordionItem value="lattest-orders-data">
          <AccordionTrigger className="text-[16px] font-bold p-0">
            بيانات التذكرة الأساسية
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            <LattestOrdersTable />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
