import { Language } from "../constants"
import { runCode } from "../lib/api"

export const useCodeRunner = (language: Language, code: string) => {
  return runCode(language, code)
}
