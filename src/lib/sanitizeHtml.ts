const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'code',
  'pre',
  'h1',
  'h2',
  'h3',
  'h4',
  'ul',
  'ol',
  'li',
  'blockquote',
  'a',
  'img',
  'hr',
  'span',
  'div',
]);

const TEXT_ALIGN_TAGS = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'div']);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'target', 'rel']),
  img: new Set(['src', 'alt', 'title', 'width', 'height']),
};

function sanitizeNode(node: Node, doc: Document): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return doc.createTextNode(node.textContent ?? '');
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  if (!ALLOWED_TAGS.has(tag)) {
    // Strip dangerous containers completely; unwrap harmless unknown inline wrappers
    if (tag === 'script' || tag === 'style' || tag === 'iframe' || tag === 'object' || tag === 'embed') {
      return null;
    }
    const fragment = doc.createDocumentFragment();
    el.childNodes.forEach((child) => {
      const sanitizedChild = sanitizeNode(child, doc);
      if (sanitizedChild) fragment.appendChild(sanitizedChild);
    });
    return fragment;
  }

  const cleanEl = doc.createElement(tag);
  const allowedAttrs = ALLOWED_ATTRS[tag];

  if (allowedAttrs) {
    Array.from(el.attributes).forEach((attr) => {
      const attrName = attr.name.toLowerCase();
      if (!allowedAttrs.has(attrName)) return;

      if (attrName === 'href') {
        const val = attr.value.trim();
        if (/^(https?:|mailto:|tel:|\/|#)/i.test(val)) {
          cleanEl.setAttribute('href', val);
          if (/^https?:/i.test(val)) {
            cleanEl.setAttribute('target', '_blank');
            cleanEl.setAttribute('rel', 'noopener noreferrer');
          }
        }
      } else if (attrName === 'src' && tag === 'img') {
        const val = attr.value.trim();
        if (/^(https?:\/\/|\/|data:image\/(png|jpe?g|webp|gif);base64,)/i.test(val)) {
          cleanEl.setAttribute('src', val);
        }
      } else {
        cleanEl.setAttribute(attrName, attr.value);
      }
    });
  }

  if (TEXT_ALIGN_TAGS.has(tag)) {
    const rawStyle = el.getAttribute('style') ?? '';
    const alignMatch = rawStyle.match(/text-align\s*:\s*(left|center|right|justify)\b/i);
    if (alignMatch) {
      cleanEl.setAttribute('style', `text-align: ${alignMatch[1].toLowerCase()}`);
    }
  }

  el.childNodes.forEach((child) => {
    const sanitizedChild = sanitizeNode(child, doc);
    if (sanitizedChild) cleanEl.appendChild(sanitizedChild);
  });

  return cleanEl;
}

export function sanitizeNewsHtml(rawContent: string): string {
  const trimmed = rawContent.trim();
  if (!trimmed) return '';

  // Convert plain text (no HTML tags) into paragraph elements
  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(trimmed);
  const htmlInput = looksLikeHtml
    ? trimmed
    : trimmed
        .split(/\n{2,}/)
        .map((p) => `<p>${p.replace(/\n/g, '<br />')}</p>`)
        .join('');

  if (typeof DOMParser === 'undefined') {
    return htmlInput;
  }

  const parser = new DOMParser();
  const parsed = parser.parseFromString(htmlInput, 'text/html');
  const outDoc = document.implementation.createHTMLDocument('');
  const container = outDoc.createElement('div');

  parsed.body.childNodes.forEach((child) => {
    const sanitized = sanitizeNode(child, outDoc);
    if (sanitized) container.appendChild(sanitized);
  });

  return container.innerHTML;
}
