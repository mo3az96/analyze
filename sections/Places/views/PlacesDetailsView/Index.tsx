import {
  PlaceDetails,
  QRCodeSection,
} from "@/sections/Places/components/PlacesDetailsView";

export default function PlacesDetailsView() {
  return (
    <div className="flex flex-col gap-4">
      <PlaceDetails
        name="أسم المكان هنا"
        idNumber="ID-012564"
        floor="15"
        createdAt="12 مارس 2025"
        isActive={true}
        desc="يكتب هنا اذا وجد"
      />
      <QRCodeSection link="https://google.com" qrCodeId="qrcode" />
    </div>
  );
}
