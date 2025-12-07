import { useTranslation } from "react-i18next";
import { useLocalStorage } from "@uidotdev/usehooks";
import { fallbackLng } from "../locales/config-locales";

export default function Home() {
  const { t, i18n } = useTranslation();
  const [, setLanguage] = useLocalStorage("i18nextLng", fallbackLng);

  const toggleLanguage = () => {
    const newLanguage = i18n.language === "ar" ? "en" : "ar";
    setLanguage(newLanguage);
  };

  return (
    <div>
      <button
        onClick={toggleLanguage}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        {t("change_language")} ({i18n.language === "ar" ? "العربية" : "English"}
        )
      </button>
      <h1>{t("dashboard")}</h1>
      <p>{t("welcome", { name: "User" })}</p>
    </div>
  );
}
