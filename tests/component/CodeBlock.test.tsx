import { afterEach, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import * as fixture from '../fixture/CodeBlock.fixture.tsx';
import { mount } from './support/Mount.tsx';

function recordClipboard(mode: 'available' | 'neither') {
  const writes: string[] = [];
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value:
      mode === 'available' ? { writeText: async (text: string) => void writes.push(text) } : {},
  });
  document.execCommand = () => false;
  return writes;
}

afterEach(() => {
  Reflect.deleteProperty(navigator, 'clipboard');
  Reflect.deleteProperty(document, 'execCommand');
});

test('a code block copies its source and says so', async () => {
  const writes = recordClipboard('available');
  mount(fixture);
  const block = page.getByTestId('install');
  await expect
    .element(block.element().querySelector('pre')!)
    .toHaveAccessibleName('Plain text code');
  await block.getByRole('button', { name: 'Copy code' }).click();
  await expect.poll(() => writes).toEqual(['npm install @envsemble/envui\nnpm run build']);
  await expect.element(block.getByRole('button', { name: 'Code copied' })).toBeVisible();
  await expect.element(block.getByRole('status')).toHaveTextContent('Copied.');
});

test(
  'a code block that cannot copy selects its code for people to copy',
  { tags: ['engines'] },
  async () => {
    recordClipboard('neither');
    mount(fixture);
    const block = page.getByTestId('install');
    await block.getByRole('button', { name: 'Copy code' }).click();
    await expect
      .element(block.getByRole('status'))
      .toHaveTextContent('Code selected. Use your keyboard or context menu to copy.');
    expect(document.getSelection()?.toString()).toMatch(
      /^npm install @envsemble\/envui\s+npm run build\s*$/,
    );
    await expect.element(block.getByRole('button', { name: 'Copy code' })).toBeVisible();
  },
);

test('CodeBlock shows its source as plain text, HighlightedCodeBlock colors it by its language', async () => {
  mount(fixture);
  const plain = page.getByTestId('install').element().querySelector('code')!;
  expect(plain.children).toHaveLength(0);
  expect(plain.textContent).toBe('npm install @envsemble/envui\nnpm run build');
  const highlighted = page.getByTestId('highlighted');
  await expect
    .element(highlighted.element().querySelector('pre')!)
    .toHaveAccessibleName('answer.ts');
  await expect
    .poll(() => highlighted.element().querySelectorAll('code span').length)
    .toBeGreaterThan(1);
  expect(highlighted.element().querySelector('code')!.textContent).toBe('const answer = 42;');
});

test('HighlightedCodeBlock colors PowerShell, Python, batch and VBScript by their file extensions', async () => {
  mount(fixture);
  for (const [language, script] of Object.entries(fixture.scripts)) {
    const code = page.getByTestId(language).element().querySelector('code')!;
    await expect
      .poll(() => new Set([...code.children].map((token) => getComputedStyle(token).color)).size)
      .toBeGreaterThan(1);
    expect(code.textContent).toBe(script);
  }
});

const lineHeightOf = (element: Element) => Number.parseFloat(getComputedStyle(element).lineHeight);
const linesOf = (testId: string) => [
  ...page.getByTestId(testId).element().querySelectorAll('.env-code-block-line'),
];
const gutterOf = (line: Element) =>
  line.firstElementChild!.getBoundingClientRect().left - line.getBoundingClientRect().left;

test('line numbers take one line each, an empty one too, and none after the closing line ending', async () => {
  mount(fixture);
  const code = page.getByTestId('numbered-plain').element().querySelector('code')!;
  const lines = linesOf('numbered-plain');
  const sourceLines = fixture.file.split('\n').slice(0, -1);
  expect(lines.map((line) => line.textContent)).toEqual(sourceLines.map((line) => `${line}\n`));
  const lineHeight = lineHeightOf(code);
  for (const line of lines) expect(line.getBoundingClientRect().height).toBeCloseTo(lineHeight, 0);
  expect(code.getBoundingClientRect().height).toBeCloseTo(sourceLines.length * lineHeight, 0);
  const digitWidth = Number.parseFloat(getComputedStyle(code).fontSize) * 0.5;
  expect(gutterOf(lines[0]!)).toBeGreaterThan(2 * digitWidth);
  expect(code.textContent).toBe(fixture.file);
});

test(
  'selecting numbered code copies the source alone, its line endings included',
  { tags: ['engines'] },
  async () => {
    mount(fixture);
    const selected = (pre: HTMLPreElement) => {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = document.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
      return selection.toString();
    };
    const unnumbered = document.createElement('pre');
    unnumbered.textContent = fixture.file;
    document.body.append(unnumbered);
    const unnumberedText = selected(unnumbered);
    unnumbered.remove();
    expect([fixture.file, fixture.file.slice(0, -1)]).toContain(
      unnumberedText.replaceAll('\r\n', '\n'),
    );
    for (const testId of ['numbered', 'numbered-plain', 'numbered-wrapped'])
      expect(selected(page.getByTestId(testId).element().querySelector('pre')!)).toBe(
        unnumberedText,
      );
  },
);

test('numbered code keeps its layout when its highlighting arrives', async () => {
  mount(fixture);
  await expect
    .poll(() => page.getByTestId('numbered').element().querySelectorAll('code span').length)
    .toBeGreaterThan(linesOf('numbered').length * 2);
  const highlighted = linesOf('numbered');
  const plain = linesOf('numbered-plain');
  expect(highlighted.map(gutterOf)).toEqual(plain.map(gutterOf));
  expect(highlighted.map((line) => line.getBoundingClientRect().height)).toEqual(
    plain.map((line) => line.getBoundingClientRect().height),
  );
  expect(page.getByTestId('numbered').element().querySelector('code')!.textContent).toBe(
    fixture.file,
  );
});

test('a wrapped numbered line continues after the gutter', async () => {
  mount(fixture);
  const lines = linesOf('numbered-wrapped');
  const long = lines[4]!;
  const content = long.firstElementChild!;
  expect(long.getBoundingClientRect().height).toBeGreaterThan(1.5 * lineHeightOf(long));
  const range = document.createRange();
  range.selectNodeContents(content);
  const rowStarts = new Map<number, number>();
  for (const { top, left } of range.getClientRects())
    rowStarts.set(Math.round(top), Math.min(left, rowStarts.get(Math.round(top)) ?? left));
  expect(rowStarts.size).toBeGreaterThan(1);
  const start = content.getBoundingClientRect().left;
  for (const left of rowStarts.values()) expect(left).toBeCloseTo(start, 0);
  expect(gutterOf(long)).toBe(gutterOf(lines[0]!));
  expect(gutterOf(long)).toBeGreaterThan(0);
});

test('without lineNumbers the source renders as before', async () => {
  mount(fixture);
  const block = page.getByTestId('install').element();
  expect(block.hasAttribute('data-line-numbers')).toBe(false);
  expect(block.querySelector('code')!.outerHTML).toBe(
    '<code>npm install @envsemble/envui\nnpm run build</code>',
  );
  expect(page.getByTestId('highlighted').element().querySelector('.env-code-block-line')).toBe(
    null,
  );
});
