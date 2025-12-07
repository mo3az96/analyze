import { Link } from "react-router-dom";
import { Button, CustomBreadcrumb } from "@/components";
import type { ReactNode } from "react";
import type { CustomBreadcrumbItem as BreadcrumbItem } from "@/components";

interface PageHeaderProps {
  title: string;
  buttonText: string;
  buttonLink?: string;
  buttonIcon?: ReactNode;
  onButtonClick?: () => void;
  className?: string;
  breadcrumbItems?: BreadcrumbItem[];
  showButton?: boolean;
}

export default function PageHeader({
  title,
  buttonText,
  buttonLink,
  buttonIcon,
  onButtonClick,
  className = "",
  breadcrumbItems,
  showButton = true,
}: PageHeaderProps) {
  return (
    <div className={`flex justify-between items-center my-6 ${className}`}>
      <div className="flex flex-col gap-2">
        <h1 className="text-[24px] font-bold text-breadcrumb">{title}</h1>
        <CustomBreadcrumb items={breadcrumbItems || []} />
      </div>

      {showButton &&
        (buttonLink ? (
          <Button asChild>
            <Link to={buttonLink}>
              {buttonText}
              {buttonIcon}
            </Link>
          </Button>
        ) : (
          <Button className="rounded-full px-5.5 py-3" onClick={onButtonClick}>
            {buttonText}
            {buttonIcon}
          </Button>
        ))}
    </div>
  );
}
