import i18next from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next, I18nextProvider } from "react-i18next";
import { useLocalStorage } from "@uidotdev/usehooks";
import { useEffect } from "react";

import { i18nOptions, fallbackLng } from "./config-locales";

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(
    resourcesToBackend(
      (lang: string, ns: string) => import(`./langs/${lang}/${ns}.json`)
    )
  )
  .init({
    ...i18nOptions(fallbackLng),
    detection: { caches: [] },
  });

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

try {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("i18nextLng");
    if (stored) {
      try {
        JSON.parse(stored);
      } catch {
        localStorage.removeItem("i18nextLng");
      }
    }
  }
} catch {
  console.log("Error initializing i18n");
}

export function I18nProvider({ children }: Props) {
  const [language, setLanguage] = useLocalStorage("i18nextLng", fallbackLng);

  useEffect(() => {
    const currentLang = language || fallbackLng;
    const supportedLang = ["ar", "en"].includes(currentLang)
      ? currentLang
      : fallbackLng;

    i18next.changeLanguage(supportedLang);
    document.dir = supportedLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = supportedLang;

    if (language !== supportedLang) {
      setLanguage(supportedLang);
    }
  }, [language, setLanguage]);

  return <I18nextProvider i18n={i18next}>{children}</I18nextProvider>;
}
