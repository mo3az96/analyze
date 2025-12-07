
export const fallbackLng = "ar"; 
export const languages = ["ar", "en"];

export const i18nOptions = (lng: string) => ({
  lng, 
  fallbackLng,
  supportedLngs: languages,
  ns: ["common"],
  defaultNS: "common",
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});
