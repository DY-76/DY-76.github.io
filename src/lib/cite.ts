// APA-style citation used by the "Copy citation" buttons.
function apaName(full: string) {
  const parts = full.trim().split(/\s+/);
  const last = parts.pop()!;
  const initials = parts
    .map((p) => p.replace(/\.$/, ''))
    .map((p) => p.split('-').map((s) => s[0] + '.').join('-'))
    .join(' ');
  return `${last}, ${initials}`;
}

export function apa(p: {
  authors: string[]; year: number; title: string; venue: string; doi?: string; url?: string;
}) {
  const names = p.authors.map(apaName);
  const authorText =
    names.length === 1 ? names[0]
    : names.length === 2 ? `${names[0]}, & ${names[1]}`
    : `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}`;
  const link = p.doi ? `https://doi.org/${p.doi}` : p.url ?? '';
  return `${authorText} (${p.year}). ${p.title}. In ${p.venue}.${link ? ' ' + link : ''}`;
}
