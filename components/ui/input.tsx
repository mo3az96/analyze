import * as React from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-black-light selection:bg-primary selection:text-primary-foreground bg-white  w-full min-w-0 rounded-[8px] border border-gray-disabled px-3 py-2 text-[14px]  transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-info-main focus-visible:ring-info-main/50 focus-visible:ring-[1px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

type InputWithIconProps = React.ComponentProps<"input"> & {
  icon?: React.ReactNode;
};

function InputWithIcon({ className, icon, ...props }: InputWithIconProps) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const iconPosition = isRTL ? "right" : "left";
  const isIconLeft = iconPosition === "left";
  const isIconRight = iconPosition === "right";

  return (
    <div className="relative w-full">
      {icon && isIconLeft && (
        <div className="absolute w-4 h-4 left-2.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center text-black-light">
          {icon}
        </div>
      )}
      <Input
        className={cn(
          icon && isIconLeft && "pl-8",
          icon && isIconRight && "pr-8",
          className
        )}
        {...props}
      />
      {icon && isIconRight && (
        <div className="absolute w-4 h-4 right-2.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center text-black-light">
          {icon}
        </div>
      )}
    </div>
  );
}

export { Input, InputWithIcon };
