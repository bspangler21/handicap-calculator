import Markdown from "markdown-to-jsx";

interface ReleaseNotesContentProps {
  content: string;
}

export function ReleaseNotesContent({ content }: ReleaseNotesContentProps) {
  return <Markdown className="prose prose-sm max-w-none dark:prose-invert">{content}</Markdown>;
}
