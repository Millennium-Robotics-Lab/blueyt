// Resolve the style's UserCSS defaults for local specimens and browser checks.
function defaults(source) {
  return Object.fromEntries([...source.matchAll(/^@var\s+(color|range|select|text)\s+([\w-]+)\s+"[^"]+"\s+(.+)$/gm)].map(([, type, name, value]) => {
    if (type === 'range') {
      const a = JSON.parse(value);
      value = String(a[0]) + (typeof a[4] === 'string' ? a[4] : '');
    }
    if (type === 'select') {
      const o = JSON.parse(value);
      value = o[Object.keys(o).find(k => k.endsWith('*')) || Object.keys(o)[0]];
    }
    return [name, value];
  }));
}

function configure(source, overrides = {}) {
  const values = { ...defaults(source), ...overrides };
  return source.replace(/\/\*\[\[([\w-]+)\]\]\*\//g, (match, name) => values[name] ?? match);
}

module.exports = { defaults, configure };
