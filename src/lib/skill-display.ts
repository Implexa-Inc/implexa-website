import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

// Generated Markdown may contain third-party material. Keep prose and code
// formatting only. The page provides source and installation links separately.
export async function renderSkillDescription(markdown: string): Promise<string> {
  const html = await marked.parse(markdown, { async: true, gfm: true, breaks: false });
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "strong", "em", "del", "code", "pre", "blockquote",
      "ol", "ul", "li", "h1", "h2", "h3", "h4", "h5", "h6",
      "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: {},
    nonTextTags: ["script", "style", "textarea", "option", "iframe", "form", "button", "svg", "noscript"],
  });
}
