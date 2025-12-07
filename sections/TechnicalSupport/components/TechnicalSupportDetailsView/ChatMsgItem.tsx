import React from "react";

type ChatMsgItemProps = {
  user_name: string;
  avatar: string;
  text: string;
  role: string;
  time: string;
  sender: boolean;
};

export const ChatMsgItem: React.FC<ChatMsgItemProps> = ({
  user_name,
  avatar,
  text,
  role,
  time,
  sender,
}) => {
  return (
    <div
      className={`flex items-start gap-[24px] mb-[24px] ${
        sender ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div className="flex items-center gap-[4px]">
        <img
          src={avatar}
          alt={user_name}
          className="w-[36px] h-[36px] rounded-full"
        />
        <h3 className="user-info text-[#333333] text-[14px] font-bold text-right">
          {user_name}
          <span className="text-[#737373] text-[12px] font-medium block">
            {role}
          </span>
        </h3>
      </div>
      <div className="bg-info-8 p-[8px] rounded-[8px] text-[#303030] max-w-[70%] text-right">
        <div className="text-[14px] mb-1">{text}</div>
        <div className="text-[12px]">{time}</div>
      </div>
    </div>
  );
};
