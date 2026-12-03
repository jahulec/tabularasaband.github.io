// Keep CMS rebuilds and the SEO maintenance command on the same release metadata.
export function applyPageMetadata(html, metadata) {
  if (!metadata) return html;
  const escape = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let next = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escape(metadata.title)}</title>`);
  const values = [
    ["name", "description", metadata.description],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["name", "twitter:title", metadata.title],
    ["name", "twitter:description", metadata.description],
    ["property", "og:image", metadata.image],
    ["property", "og:image:secure_url", metadata.image],
    ["property", "og:image:alt", metadata.imageAlt],
    ["name", "twitter:image", metadata.image],
    ["name", "twitter:image:alt", metadata.imageAlt],
  ];
  for (const [attribute, key, value] of values) {
    if (!value) continue;
    const tag = `<meta ${attribute}="${key}" content="${escape(value)}">`;
    const pattern = new RegExp(`<meta\\s+[^>]*${attribute}="${key}"[^>]*>`, "i");
    next = pattern.test(next) ? next.replace(pattern, () => tag) : next.replace("</head>", `${tag}\n</head>`);
  }
  return next;
}
