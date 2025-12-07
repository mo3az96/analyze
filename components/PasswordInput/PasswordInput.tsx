import React, { useState } from "react";
import { Input, InputWithIcon } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  id?: string;
  name?: string;
  className?: string;
  placeholder?: string;
  icon?: React.ReactNode;
}

export function PasswordInput({
  id = "",
  name = "",
  className = "",
  placeholder,
  icon,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {icon ? (
        <InputWithIcon
          id={id}
          name={name}
          icon={icon}
          placeholder={placeholder}
          type={visible ? "text" : "password"}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
        />
      )}

      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="absolute inset-y-0 [inset-inline-end:12px] flex items-center text-[#4D4D4D] cursor-pointer"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
