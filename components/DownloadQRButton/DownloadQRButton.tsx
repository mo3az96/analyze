import { useState } from "react";
import { Download, Check } from "lucide-react";

interface DownloadQRButtonProps {
  qrCodeId: string;
  fileName?: string;
  className?: string;
  iconClassName?: string;
  onDownload?: () => void;
  showSuccessIcon?: boolean;
  successDuration?: number;
}

export function DownloadQRButton({
  qrCodeId,
  fileName = "qrcode",
  className = "bg-gray-main/10 cursor-pointer text-primary-main rounded-full w-10 h-10 flex items-center justify-center font-bold hover:bg-gray-main/20 transition-colors",
  iconClassName = "w-5 h-5",
  onDownload,
  showSuccessIcon = true,
  successDuration = 2000,
}: DownloadQRButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = async () => {
    try {
      const containerElement = document.getElementById(qrCodeId);
      if (!containerElement) {
        console.error("QR Code container element not found");
        return;
      }

      // Find the SVG element inside the container
      const svgElement = containerElement.querySelector("svg") as SVGSVGElement;
      if (!svgElement) {
        console.error("QR Code SVG element not found");
        return;
      }

      // Clone the SVG to avoid modifying the original
      const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;

      // Set background color to white
      clonedSvg.setAttribute("style", "background-color: white;");

      // Get SVG data
      const svgData = new XMLSerializer().serializeToString(clonedSvg);
      const svgBlob = new Blob([svgData], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(svgBlob);

      // Convert SVG to PNG using canvas
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");

        if (ctx) {
          // Fill white background
          ctx.fillStyle = "white";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw the image
          ctx.drawImage(img, 0, 0);

          // Convert to blob and download
          canvas.toBlob((blob) => {
            if (blob) {
              const pngUrl = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = pngUrl;
              link.download = `${fileName}.png`;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              URL.revokeObjectURL(pngUrl);
              URL.revokeObjectURL(url);

              setDownloaded(true);
              onDownload?.();
              setTimeout(() => setDownloaded(false), successDuration);
            }
          }, "image/png");
        }
      };

      img.src = url;
    } catch (err) {
      console.error("Failed to download QR code:", err);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className={className}
      aria-label="تحميل رمز الاستجابة السريع"
      type="button"
    >
      {downloaded && showSuccessIcon ? (
        <Check className={`${iconClassName} text-green-600`} />
      ) : (
        <Download className={iconClassName} />
      )}
    </button>
  );
}
