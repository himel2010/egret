import { Language, LANGUAGE_VERSION } from "../constants"

const URL = "https://lustrous-executor.onrender.com/api/v2/piston/execute"

export type codeResponse =
  | {
      status: "executed"
      output: string
    }
  | {
      status: "code-error"
      error_message: string
    }

export const runCode = async (
  language: Language,
  code: string,
): Promise<codeResponse> => {
  const result = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language,
      version: LANGUAGE_VERSION[language],
      files: [{ content: code }],
    }),
  })
  if (!result.ok) throw new Error(`Executor HTTP ${result.status}`)

  const { run } = await result.json()

  if (run.stderr || (run.code !== 0 && run.code != null)) {
    return { status: "code-error", error_message: run.output }
  }
  return { status: "executed", output: run.output }
}
