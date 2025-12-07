import { placeholder } from "@/assets/images";
import { ProductDetails } from "@/sections/Products/components/ProductsDetailsView";

export default function ProductsDetailsView() {
  return (
    <ProductDetails
      name="اسم المنتج هنا"
      thumb={placeholder}
      idNumber="ID-021456"
      type="مشروبات"
      category="قهوة"
      price="10 ريال"
      createdAt="12 مارس 2025"
      isActive={true}
      desc="يكتب هنا اذا وجد"
    />
  );
}
