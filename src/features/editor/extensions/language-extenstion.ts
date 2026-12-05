import { javascript } from "@codemirror/lang-javascript"
import { html } from "@codemirror/lang-html"
import { css } from "@codemirror/lang-css"
import { markdown } from "@codemirror/lang-markdown"
import { python } from "@codemirror/lang-python"
import { java } from "@codemirror/lang-java"
import { cpp } from "@codemirror/lang-cpp"
import { Extension } from "@codemirror/state"

export const getLanguageExtension = (filename: string): Extension => {
  const ext = filename.split(".").pop()?.toLowerCase()
  switch (ext) {
    case "js":
      return javascript()
    case "jsx":
      return javascript({ jsx: true })
    case "ts":
      return javascript({ typescript: true })
    case "tsx":
      return javascript({ typescript: true, jsx: true })
    case "html":
      return html()
    case "css":
      return css()
    case "md":
    case "mdx":
      return markdown()
    case "py":
      return python()
    case "java":
      return java()
    case "cpp":
    case "c":
      return cpp()
    default:
      return []
  }
}
