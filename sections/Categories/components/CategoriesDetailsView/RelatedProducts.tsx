import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";
import { ProductsTable } from "./";
export function RelatedProducts() {
  return (
    <div className="bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
      <Accordion type="single" collapsible defaultValue="related-products">
        <AccordionItem value="related-products">
          <AccordionTrigger className="text-[16px] font-bold p-0">
            المنتجات المرتبطة
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            <ProductsTable />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
