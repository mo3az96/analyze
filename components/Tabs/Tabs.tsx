import { useState } from "react";

export interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  defaultActiveTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
  activeTabClassName?: string;
  inactiveTabClassName?: string;
}

export function Tabs({
  tabs,
  defaultActiveTab,
  onTabChange,
  className = "flex justify-between bg-info-8 p-3 rounded-3xl gap-2",
  activeTabClassName = "bg-white w-full text-primary-main font-bold text-[16px] cursor-pointer p-2 rounded-lg transition-all duration-200 ease-out",
  inactiveTabClassName = "w-full text-[16px] text-disabled-text cursor-pointer p-2 rounded-[12px] transition-all duration-200 ease-out hover:text-primary-main/70",
}: TabsProps) {
  const [activeTab, setActiveTab] = useState<string>(
    defaultActiveTab || tabs[0]?.id || ""
  );

  const handleTabClick = (tabId: string) => {
    if (tabId !== activeTab) {
      setActiveTab(tabId);
      onTabChange?.(tabId);
    }
  };

  return (
    <div className={className}>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => handleTabClick(tab.id)}
          className={`${
            activeTab === tab.id ? activeTabClassName : inactiveTabClassName
          } select-none`}
        >
          {tab.label}
        </div>
      ))}
    </div>
  );
}

