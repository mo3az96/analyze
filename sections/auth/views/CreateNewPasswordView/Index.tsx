import { useTranslation } from "react-i18next";
import { CreateNewPasswordForm } from "@/sections/auth/components";

export default function CreateNewPasswordView() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <h1 className="text-info-dark font-bold text-[24px] uppercase">
        {t("auth.createNewPasswordTitle")}
      </h1>
      <p className="text-[16px] font-normal mt-3">
        {t("auth.createNewPasswordDescription")}
      </p>
      <CreateNewPasswordForm />
    </div>
  );
}
