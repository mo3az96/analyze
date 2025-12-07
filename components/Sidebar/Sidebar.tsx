import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Globe, LogOut, Menu, X } from "lucide-react";
import {
  Separator,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components";
import { useState } from "react";
import { sidebarLogo, user } from "@/assets/images";
import { paths } from "@/routes/paths";
import {
  CategoriesIcon,
  ChatIcon,
  PlacesIcon,
  ProductsIcon,
  SettingIcon,
  SpeedoMeterIcon,
  UserIcon,
} from "@/assets/icons";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItemsGroup1: NavItem[] = [
  {
    title: "لوحة التحكم",
    href: paths.dashboard.root,
    icon: SpeedoMeterIcon,
  },
  {
    title: "إدارة المنتجات",
    href: paths.dashboard.products.root,
    icon: ProductsIcon,
  },
  {
    title: "إدارة التصنيفات",
    href: paths.dashboard.categories.root,
    icon: CategoriesIcon,
  },
  {
    title: "المستخدمين",
    href: paths.dashboard.users.root,
    icon: UserIcon,
  },
];

const navItemsGroup2: NavItem[] = [
  {
    title: "أماكن العمل",
    href: paths.dashboard.places.root,
    icon: PlacesIcon,
  },
  {
    title: "الدعم الفنى",
    href: paths.dashboard.technicalSupport.root,
    icon: ChatIcon,
  },
  {
    title: "الإعدادات",
    href: paths.dashboard.settings.root,
    icon: SettingIcon,
  },
];

// Mobile Menu Button Component
function SidebarMobileButton({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="lg:hidden fixed top-4 left-4 z-50">
      <button
        onClick={onToggle}
        className="p-2 rounded-lg bg-sidebar-accent hover:bg-sidebar-accent/80 transition-colors"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-sidebar-foreground" />
        ) : (
          <Menu className="h-6 w-6 text-sidebar-foreground" />
        )}
      </button>
    </div>
  );
}

// Mobile Overlay Component
function SidebarMobileOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="lg:hidden fixed inset-0 bg-black/50 z-40"
      onClick={onClose}
    />
  );
}

// Logo Component
function SidebarLogo() {
  return (
    <div className="flex px-[12px]">
      <img src={sidebarLogo} alt="sidebarLogo" className="h-8 w-auto" />
    </div>
  );
}

// Nav Item Component
function SidebarNavItem({
  item,
  isActive,
  onItemClick,
}: {
  item: NavItem;
  isActive: boolean;
  onItemClick: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      to={item.href}
      onClick={onItemClick}
      className={cn(
        "text-[14px] font-normal flex items-center gap-3 px-4 py-3 rounded-[24px] transition-colors",
        "hover:text-[#FFF8EA]",
        isActive ? "bg-primary-light text-[#FFF8EA]" : "text-white"
      )}
    >
      <Icon className="h-5 w-5 font-normal" />
      <span>{item.title}</span>
    </Link>
  );
}

// Navigation Component
function SidebarNav({ onItemClick }: { onItemClick: () => void }) {
  const location = useLocation();

  return (
    <nav className="flex-1 space-y-2 overflow-y-auto">
      {/* First Group */}
      <div className="space-y-2">
        {navItemsGroup1.map((item) => (
          <SidebarNavItem
            key={item.href}
            item={item}
            isActive={location.pathname === item.href}
            onItemClick={onItemClick}
          />
        ))}
      </div>

      {/* Divider */}
      <Separator className="my-6 bg-transparent" />

      {/* Second Group */}
      <div className="space-y-2">
        {navItemsGroup2.map((item) => (
          <SidebarNavItem
            key={item.href}
            item={item}
            isActive={location.pathname === item.href}
            onItemClick={onItemClick}
          />
        ))}
      </div>
    </nav>
  );
}

function SidebarUserProfile() {
  return (
    <div className="flex flex-col items-center gap-3 pt-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 hover:opacity-80 transition-opacity cursor-pointer outline-none focus:outline-none">
            <img
              src={user}
              alt="حمزة عمرو"
              className="border-0 rounded-full w-12 h-12"
            />
            <span className="text-[14px] text-white max-w-full truncate px-2">
              حمزة عمرو <br />
              مدير مالى
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          side="top"
          sideOffset={8}
          className="min-w-[180px]"
        >
          <DropdownMenuItem
            onClick={() => console.log("language")}
            className="cursor-pointer"
          >
            <Globe className="h-4 w-4" />
            <span>تغيير اللغة</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => console.log("logout")}
            variant="destructive"
            className="cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>تسجيل الخروج</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

// Main Sidebar Component
export function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <SidebarMobileButton
        isOpen={isMobileOpen}
        onToggle={() => setIsMobileOpen(!isMobileOpen)}
      />

      {isMobileOpen && (
        <SidebarMobileOverlay onClose={() => setIsMobileOpen(false)} />
      )}

      <aside
        className={cn(
          "bg-primary-light p-6 rounded-[24px] fixed lg:sticky lg:top-6 left-0 h-full lg:h-[calc(100vh-3rem)] lg:self-start w-74 z-40 transition-transform duration-300 ease-in-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col gap-6 h-full">
          <SidebarLogo />
          <SidebarNav onItemClick={() => setIsMobileOpen(false)} />
          <SidebarUserProfile />
        </div>
      </aside>
    </>
  );
}
