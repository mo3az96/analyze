import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Textarea,
  Button,
} from "@/components";
import { ChatMsgItem } from "./index";

type Message = {
  user_name: string;
  avatar: string;
  text: string;
  role: string;
  time: string;
  sender: boolean;
};

type LiveChatCardProps = {
  messages: Message[];
};

export function LiveChatCard({ messages }: LiveChatCardProps) {
  return (
    <div className="col-span-3 bg-natural [box-shadow:0px_2px_8px_0px_#55393926] border-none rounded-[24px] p-6 col-span-full">
      <Accordion type="single" collapsible defaultValue="user-card-data">
        <AccordionItem value="user-card-data">
          <AccordionTrigger className="text-[16px] font-bold p-0">
            محادثة التذكرة
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            {messages.map((msg, index) => (
              <ChatMsgItem key={index} {...msg} />
            ))}

            <div className="flex flex-col gap-[24px]">
              <Textarea placeholder="نص الرسالة" className="text-right" />
              <Button className="w-fit">إرسال</Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
