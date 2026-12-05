import { EditorView } from "codemirror"
import { syntaxHighlighting } from "@codemirror/language"
import { oneDarkHighlightStyle } from "@codemirror/theme-one-dark"

// Editor chrome reads the app's CSS variables (globals.css), so it follows the color scheme.
// Syntax token colors still come from One Dark.
const chrome = EditorView.theme(
  {
    "&": {
      outline: "none !important",
      height: "100%",
      color: "var(--foreground)",
      backgroundColor: "var(--background)",
    },
    ".cm-content": {
      fontFamily: "var(--font-plex-mono), monospace",
      fontSize: "14px",
      caretColor: "var(--primary)",
    },
    ".cm-scroller": {
      scrollbarWidth: "thin",
      scrollbarColor: "var(--border) transparent",
    },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--primary)" },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
      { backgroundColor: "color-mix(in oklch, var(--primary) 25%, transparent)" },
    ".cm-activeLine": { backgroundColor: "color-mix(in oklch, var(--accent) 35%, transparent)" },
    ".cm-gutters": {
      backgroundColor: "var(--background)",
      color: "var(--muted-foreground)",
      border: "none",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "color-mix(in oklch, var(--accent) 35%, transparent)",
      color: "var(--foreground)",
    },
    ".cm-selectionMatch": { backgroundColor: "color-mix(in oklch, var(--primary) 15%, transparent)" },
    "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
      backgroundColor: "var(--accent)",
      outline: "none",
    },
    ".cm-searchMatch": {
      backgroundColor: "color-mix(in oklch, var(--primary) 20%, transparent)",
      outline: "1px solid var(--primary)",
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: "color-mix(in oklch, var(--primary) 40%, transparent)",
    },
    ".cm-foldPlaceholder": {
      backgroundColor: "transparent",
      border: "none",
      color: "var(--muted-foreground)",
    },
    ".cm-panels": { backgroundColor: "var(--sidebar)", color: "var(--foreground)" },
    ".cm-panels.cm-panels-top": { borderBottom: "1px solid var(--border)" },
    ".cm-panels.cm-panels-bottom": { borderTop: "1px solid var(--border)" },
    ".cm-tooltip": {
      backgroundColor: "var(--popover)",
      color: "var(--popover-foreground)",
      border: "1px solid var(--border)",
    },
    ".cm-tooltip-autocomplete > ul > li[aria-selected]": {
      backgroundColor: "var(--accent)",
      color: "var(--accent-foreground)",
    },
  },
  { dark: true },
)

export const customTheme = [chrome, syntaxHighlighting(oneDarkHighlightStyle)]
