/* FinalGuard — editor-state exporters. MVP: Markdown only. HTML / PDF later. */

function partsToString(parts) {
  return parts.map(function (part) {
    if (part.kind === 'text') return part.value;
    if (part.kind === 'span') return part.removed ? '' : part.currentText;
    return '';
  }).join('').replace(/\s+/g, ' ').trim();
}

export function toMarkdown(state) {
  let md = '# ' + state.title + '\n\n';
  md += '_' + state.court + '_\n\n';
  md += '**' + state.parties + '**\n\n';
  md += '---\n\n';
  state.sections.forEach(function (s) {
    md += '## ' + s.title + '\n\n';
    s.paras.forEach(function (parts) {
      const line = partsToString(parts);
      if (line) md += line + '\n\n';
    });
  });
  return md.trimEnd() + '\n';
}

export function download(filename, contents, mime) {
  if (typeof window === 'undefined') return;
  const blob = new Blob([contents], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
