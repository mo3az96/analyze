import type { PlaceDetails } from "@/types/places";
import { InformationItem, PlaceStatusSelect } from ".";
import { CopyButton } from "@/components";

export function PlaceDetails({
  name,
  idNumber,
  floor,
  createdAt,
  isActive,
  desc,
}: PlaceDetails) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between gap-1 w-full">
        <h2 className="text-[20px] font-bold text-text flex items-center gap-1 m-0">
          {name}
          <span className="text-[#919EAB] text-[12px]">
            تم الإنشاء في {createdAt}
          </span>
        </h2>
        <PlaceStatusSelect status={isActive ? "active" : "inactive"} />
      </div>
      <div className="py-[16px] sm:py-[24px] flex flex-col gap-[8px]">
        <InformationItem label="رقم المعرف" value={idNumber}>
          <CopyButton
            text={idNumber}
            className="w-[18px] h-[18px] bg-transparent text-[#666666] cursor-pointer"
          />
        </InformationItem>
        <InformationItem label="الدور" value={floor} />
        <InformationItem label="الوصف" value={desc} />
      </div>
    </div>
  );
}
