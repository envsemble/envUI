import type { CodeToken } from './codeHighlighting.js';
import { tokenStyle } from './codeTokenStyle.js';
import '../../styles/Base.css';
import '../../styles/Code.css';

interface SourceLine {
  text: string;
  ending: string;
}

export function sourceLines(source: string): SourceLine[] {
  const parts = source.split(/(\r\n|\r|\n)/);
  const lines: SourceLine[] = [];
  for (let index = 0; index < parts.length; index += 2)
    lines.push({ text: parts[index] ?? '', ending: parts[index + 1] ?? '' });
  const endsWithLineEnding = lines.length > 1 && lines.at(-1)?.text === '';
  return endsWithLineEnding ? lines.slice(0, -1) : lines;
}

export function LineTokens({ line }: { line: CodeToken[] }) {
  return line.map((token, tokenIndex) => (
    <span key={tokenIndex} style={tokenStyle(token)} className="env-code-block-token">
      {token.content}
    </span>
  ));
}

export function NumberedLines({
  source,
  tokens,
}: {
  source: string;
  tokens?: CodeToken[][] | null;
}) {
  return sourceLines(source).map(({ text, ending }, index) => {
    const lineTokens = tokens?.[index];
    return (
      <span key={index} className="env-code-block-line">
        <span>
          {lineTokens ? <LineTokens line={lineTokens} /> : text}
          {ending}
        </span>
      </span>
    );
  });
}
