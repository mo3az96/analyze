import { useTranslation } from "react-i18next";
import { Button, InputWithIcon, PasswordInput } from "@/components";
import { EnvelopeIcon,LockIcon } from "@/assets/icons";
import { Link } from "react-router-dom";
import { paths } from "@/routes/paths";

export default function SignInForm() {
  const { t } = useTranslation();

  return (
    <form className="flex flex-col gap-3 mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-14">
      <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7">
        <InputWithIcon
          icon={<EnvelopeIcon />}
          placeholder={t("auth.emailPlaceholder")}
          type="email"
        />

        <PasswordInput icon={<LockIcon />} placeholder={t("auth.passwordPlaceholder")} />
      </div>

      <Link
        to={paths.auth.resetPassword}
        className="text-sm sm:text-base md:text-[16px] font-bold text-primary-main"
      >
        {t("auth.forgotPassword")}
      </Link>
      <Button className="w-full mt-4 sm:mt-6 md:mt-8 lg:mt-10 xl:mt-10">
        {t("auth.signIn")}
      </Button>
    </form>
  );
}
