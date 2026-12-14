---
'@envsemble/envui': minor
---

CodeBlock and HighlightedCodeBlock take `lineNumbers`, which numbers the lines from 1 in a gutter at their start, as an editor does, for a file shown in full. The numbers are not part of the text: selecting and copying the code gives the source alone. With `wrap`, a wrapped line continues after the gutter. A line ending that closes the source starts no numbered line.
