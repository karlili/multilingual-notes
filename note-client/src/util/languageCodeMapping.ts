const languageCodeToName: Record<string, string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
};

export function getLanguageName(languageCode?: string): string {
  if (!languageCode) return "";
  const normalized = languageCode.toLowerCase();
  return languageCodeToName[normalized] ?? languageCode;
}

export function registerLanguageName(
  languageCode: string,
  languageName: string,
): void {
  if (!languageCode || !languageName) return;
  languageCodeToName[languageCode.toLowerCase()] = languageName;
}

export function supportedLanguageCodes(): string[] {
  return Object.keys(languageCodeToName);
}
