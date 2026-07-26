const tagRegex = /(^|\s)#([\p{L}\p{N}_-]+)/gu;

export function extractTags(content: string): string[] {
  if (!content) {
    return [];
  }

  const tags = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(content)) !== null) {
    const prefix = match[1] ?? '';
    const rawTag = match[2];
    const hashIndex = match.index + prefix.length;

    if ((hashIndex === 0 || content[hashIndex - 1] === '\n') && content[hashIndex + 1] === ' ') {
      continue;
    }

    tags.add(rawTag.toLowerCase());
  }

  return Array.from(tags);
}
