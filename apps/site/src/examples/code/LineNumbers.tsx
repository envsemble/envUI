import { HighlightedCodeBlock } from '@envsemble/envui/code';

const source = `export interface Project {
  name: string;
  owner: string;
  due: string;
}

export const project: Project = {
  name: 'Website refresh',
  owner: 'priya.shah@example.com',
  due: '2026-03-12',
};

export function isDue(project: Project, today: Date) {
  return new Date(project.due) <= today;
}
`;

export default function LineNumbers() {
  return (
    <HighlightedCodeBlock language="ts" label="project.ts" lineNumbers copyable>
      {source}
    </HighlightedCodeBlock>
  );
}
