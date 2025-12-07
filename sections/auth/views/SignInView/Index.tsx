import { useTranslation } from "react-i18next";
import { SignInForm } from "@/sections/auth/components";

export default function SignInView() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <h1 className="text-info-dark font-bold text-[24px] uppercase">
        {t("auth.signIn")}
      </h1>
      <SignInForm />
    </div>
  );
}
