import { useTranslation } from "react-i18next";
import { Button, InputWithIcon } from "@/components";
import { EnvelopeIcon } from "@/assets/icons";

export default function ResetPasswordForm() {
  const { t } = useTranslation();

  return (
    <form className="flex flex-col gap-3 mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-14">
      <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7">
        <InputWithIcon
          icon={<EnvelopeIcon />}
          placeholder={t("auth.emailPlaceholder")}
          type="email"
        />
      </div>

      <Button className="w-full my-4 sm:my-6 md:my-8 lg:my-10 xl:my-10">
        {t("auth.sendResetLink")}
      </Button>
    </form>
  );
}
