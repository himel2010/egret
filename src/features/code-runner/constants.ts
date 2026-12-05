export const LANGUAGE_VERSION = {
  python: "3.12",
  java: "21",
  c: "13 (gcc)",
} as const

export type Language = keyof typeof LANGUAGE_VERSION

export const LANGUAGES: Language[] = ["python", "java", "c"]
export const LANGUAGE_LABEL: Record<Language, string> = {
  python: "Python",
  java: "Java",
  c: "C",
}
