import { CodeBlock, EnvUIProvider, Column } from '@envsemble/envui';
import { HighlightedCodeBlock } from '@envsemble/envui/code';

export const mount = 'standalone';

const source = 'npm install @envsemble/envui\nnpm run build';

export const scripts = {
  ps1: 'Get-Service -Name "env*" | Where-Object { $_.Status -eq 1 }',
  py: 'def greet(name):\n    return f"Hello, {name}"',
  cmd: '@echo off\nset TARGET=release',
  vbs: 'Dim name\nname = "World"',
};

export const file = [
  "import { readFile } from 'node:fs/promises';",
  '',
  'export async function readSettings(path: string) {',
  "  const text = await readFile(path, 'utf8');",
  '  const settings = JSON.parse(text) as { description: string; notifications: boolean; theme: string };',
  '  return settings;',
  '}',
  '',
  'export function describe(settings: { description: string }) {',
  '  return settings.description.trim();',
  '}',
  '',
].join('\n');

export default function CodeBlockFixture() {
  return (
    <Column gap={4}>
      <CodeBlock copyable data-testid="install">
        {source}
      </CodeBlock>
      <HighlightedCodeBlock language="ts" label="answer.ts" data-testid="highlighted">
        {'const answer = 42;'}
      </HighlightedCodeBlock>
      {Object.entries(scripts).map(([language, script]) => (
        <HighlightedCodeBlock key={language} language={language} data-testid={language}>
          {script}
        </HighlightedCodeBlock>
      ))}
      <HighlightedCodeBlock language="ts" label="settings.ts" lineNumbers data-testid="numbered">
        {file}
      </HighlightedCodeBlock>
      <CodeBlock lineNumbers data-testid="numbered-plain">
        {file}
      </CodeBlock>
      <CodeBlock lineNumbers wrap data-testid="numbered-wrapped" style={{ inlineSize: '20rem' }}>
        {file}
      </CodeBlock>
      <EnvUIProvider
        messages={{
          codeBlock: {
            title: 'Quelltext',
            copy: 'Quelltext kopieren',
            copied: 'Quelltext kopiert',
            copiedStatus: 'Kopiert.',
            label: ({ language }) => `Quelltext in ${language}`,
            plainText: 'Klartext',
            selected: 'Quelltext markiert. Kopieren Sie ihn mit der Tastatur.',
          },
        }}
      >
        <CodeBlock copyable data-testid="translated">
          Hallo
        </CodeBlock>
      </EnvUIProvider>
    </Column>
  );
}
