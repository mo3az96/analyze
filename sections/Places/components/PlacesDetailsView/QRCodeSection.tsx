import { RedoIcon } from "@/assets/icons";
import { Button, DownloadQRButton } from "@/components";
import { QRCodeSVG } from "qrcode.react";

interface QRCodeSectionProps {
  link: string;
  qrCodeId: string;
  fileName?: string;
}

export function QRCodeSection({
  link,
  qrCodeId,
  fileName = "greeting-card-qrcode",
}: QRCodeSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-6 items-center">
        <h2 className="text-[16px] font-bold text-secondary-text">
          رمز الأستجابة السريع
        </h2>
        <DownloadQRButton qrCodeId={qrCodeId} fileName={fileName} />
        <Button className="w-[40px] h-[40px] bg-info-8 text-text hover:text-natural">
          <RedoIcon className="w-5 h-5" />
        </Button>
      </div>
      <div className="w-60" id={qrCodeId}>
        <QRCodeSVG value={link} size={240} />
      </div>
    </div>
  );
}
