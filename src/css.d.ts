declare module 'markdown-it-container' {
  import type { MarkdownIt } from 'markdown-it';
  const markdownItContainer: (
    md: MarkdownIt,
    name: string,
    options?: Record<string, unknown>,
  ) => void;
  export default markdownItContainer;
}
