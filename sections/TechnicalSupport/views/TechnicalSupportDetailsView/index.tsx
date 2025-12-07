import {
  BasicDataCard,
  UserInfoCard,
  LiveChatCard,
  TicketLog,
  TicketStatusSelect,
} from "@/sections/TechnicalSupport/components/TechnicalSupportDetailsView";
import { ticket } from "@/assets/images/index";

const messages = [
  {
    user_name: "محمد حسين",
    avatar: ticket,
    text: "مرحبا، كيف يمكنني المساعدة؟",
    role: "أدمن التطبيق",
    time: "12 مارس 2025، 10:00 ص",
    sender: false,
  },
  {
    user_name: "حمزة عمرو",
    avatar: ticket,
    role: "منشئ التذكرة",
    text: "تم إرسال تذكرة مياه مفتوحة مسبقاً، أرجو تغييرها",
    time: "12 مارس 2025، 10:01 ص",
    sender: true,
  },
];

const timeline = [
  { label: "تم الحل", date: "10 أبريل 2024" },
  { label: "قيد التنفيذ", date: "10 أبريل 2024" },
  { label: "تعيين موظف للتذكرة", date: "10 أبريل 2024" },
  { label: "إنشاء التذكرة", date: "10 أبريل 2024" },
];

export default function TechnicalSupportDetailsView() {
  return (
    <>
      <div className="grid md:grid-cols-[3fr_1fr] gap-[24px] relative">
        <TicketStatusSelect status="pending" />
        <BasicDataCard
          number="TEC-89745"
          date="25 يناير 2025"
          type="فنية"
          desc="وصف المشكلة هنا"
          attachments={[
            { imgUrl: ticket, alt: "Attachment 1" },
            { imgUrl: ticket, alt: "Attachment 2" },
          ]}
        />
        <div className="grid grid-cols-1fr gap-[24px]">
          <UserInfoCard
            id="ID-89745"
            user_name="حمزة عمرو"
            company_name="جامعة الملك فهد"
            email="Example@gmail.com"
            telephone="+9600 5585 558"
          />

          <LiveChatCard messages={messages} />
        </div>

        <TicketLog timeline={timeline} />
      </div>
    </>
  );
}
