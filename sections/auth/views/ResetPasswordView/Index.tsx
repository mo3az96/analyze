import { useTranslation } from "react-i18next";
import { ResetPasswordForm } from "@/sections/auth/components";

export default function ResetPasswordView() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <h1 className="text-info-dark font-bold text-[24px] uppercase">
        {t("auth.resetPassword")}
      </h1>
      <p className="text-[16px] font-normal mt-3">
        {t("auth.resetPasswordDescription")}
      </p>
      <ResetPasswordForm />
      <p className="text-[16px] font-bold text-center text-primary-main cursor-pointer">
        {t("auth.resend")}
      </p>
    </div>
  );
}
