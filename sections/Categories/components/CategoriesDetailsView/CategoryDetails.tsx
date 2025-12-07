import type { CategoryDetails } from "@/types/categories";
import { InformationItem, CategoryImage, CategoryStatusSelect } from "./";
import { CopyButton } from "@/components";

export function CategoryDetails({
  name,
  thumb,
  idNumber,
  type,
  createdAt,
  isActive,
  desc,
  productCount,
}: CategoryDetails) {
  return (
    <div className="flex gap-4 items-start">
      <CategoryImage name={name} thumb={thumb} />
      <div className="flex flex-col gap-2 w-full">
        <div className="flex justify-between gap-1 w-full">
          <h2 className="text-[20px] font-bold text-text flex items-center gap-1 m-0">
            {name}
            <span className="text-[#919EAB] text-[12px]">
              تم الإنشاء في {createdAt}
            </span>
          </h2>
          <CategoryStatusSelect status={isActive ? "active" : "inactive"} />
        </div>
        <div className="py-[16px] sm:py-[24px] flex flex-col gap-[8px]">
          <InformationItem label="رقم المعرف" value={idNumber}>
            <CopyButton
              text={idNumber}
              className="w-[18px] h-[18px] bg-transparent text-[#666666] cursor-pointer"
            />
          </InformationItem>
          <InformationItem label="عدد المشروبات" value={productCount} />
          <InformationItem label="نوع التصنيف" value={type} />
          <InformationItem label="الوصف" value={desc} />
        </div>
      </div>
    </div>
  );
}
