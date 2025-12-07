import { EllipsisVertical, Eye, Pencil, Share2, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components";
import { cn } from "@/lib/utils";

interface ActionMenuProps {
  onView?: () => void;
  onEdit?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
  className?: string;
  iconClassName?: string;
  disabled?: boolean;
}

export function ActionMenu({
  onView,
  onEdit,
  onShare,
  onDelete,
  className,
  iconClassName,
  disabled = false,
}: ActionMenuProps) {
  const hasActions = onView || onEdit || onShare || onDelete;

  if (!hasActions) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={disabled}
        className={cn(
          "outline-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
        asChild
      >
        <button
          type="button"
          className="cursor-pointer hover:opacity-70 transition-opacity"
          aria-label="More actions"
        >
          <EllipsisVertical
            className={cn("w-4 h-4 sm:w-5 sm:h-5 shrink-0", iconClassName)}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[120px]">
        {onView && (
          <DropdownMenuItem onClick={onView} className="cursor-pointer">
            <Eye className="w-4 h-4" />
            <span>View</span>
          </DropdownMenuItem>
        )}
        {onEdit && (
          <DropdownMenuItem onClick={onEdit} className="cursor-pointer">
            <Pencil className="w-4 h-4" />
            <span>Edit</span>
          </DropdownMenuItem>
        )}
        {onShare && (
          <DropdownMenuItem onClick={onShare} className="cursor-pointer">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </DropdownMenuItem>
        )}
        {onDelete && (
          <DropdownMenuItem
            onClick={onDelete}
            variant="destructive"
            className="cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

