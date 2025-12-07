import { placeholder } from "@/assets/images";
import {
  CategoryDetails,
  RelatedProducts,
} from "@/sections/Categories/components/CategoriesDetailsView";

export default function CategoriesDetailsView() {
  return (
    <div className="flex flex-col gap-4">
      <CategoryDetails
        name="أسم التصنيف هنا"
        thumb={placeholder}
        idNumber="ID-021456"
        type="مشروبات"
        productCount="15"
        createdAt="12 مارس 2025"
        isActive={true}
        desc="يكتب هنا اذا وجد"
      />
      <RelatedProducts />
    </div>
  );
}
