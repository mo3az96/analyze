import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyButtonProps {
  text: string;
  className?: string;
  iconClassName?: string;
  onCopy?: () => void;
  showSuccessIcon?: boolean;
  successDuration?: number;
  showText?: boolean;
  textClassName?: string;
  containerClassName?: string;
}

export function CopyButton({
  text,
  className = "bg-gray-main/10 cursor-pointer text-primary-main rounded-full w-10 h-10 flex items-center justify-center font-bold hover:bg-gray-main/20 transition-colors",
  iconClassName = "w-5 h-5",
  onCopy,
  showSuccessIcon = true,
  successDuration = 2000,
  showText = false,
  textClassName = "font-bold text-[14px]",
  containerClassName = "flex items-center gap-6",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), successDuration);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const button = (
    <button
      onClick={handleCopy}
      className={className}
      aria-label="نسخ النص"
      type="button"
    >
      {copied && showSuccessIcon ? (
        <Check className={`${iconClassName} text-green-600`} />
      ) : (
        <Copy className={iconClassName} />
      )}
    </button>
  );

  if (showText) {
    return (
      <div className={containerClassName}>
        <p className={textClassName}>{text}</p>
        {button}
      </div>
    );
  }

  return button;
}
