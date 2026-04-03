import { createHighlighter, type Highlighter } from "shiki";

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["one-dark-pro", "github-light"],
      langs: ["tsx", "typescript", "css", "bash", "json", "html"],
    });
  }
  return highlighterPromise;
}

export async function highlightCode(
  code: string,
  lang: string = "tsx",
  theme?: string
): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    themes: {
      dark: "one-dark-pro",
      light: "github-light",
    },
  });
}
