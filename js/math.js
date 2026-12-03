(function (root) {
  'use strict';

  const symbols = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ',
    mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', rho: 'ρ', varrho: 'ϱ', sigma: 'σ',
    varsigma: 'ς', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ',
    Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    cdot: '·', times: '×', approx: '≈', sim: '∼', le: '≤', leq: '≤', ge: '≥', geq: '≥',
    ne: '≠', neq: '≠', propto: '∝', infty: '∞', partial: '∂', nabla: '∇', int: '∫',
    sum: '∑', pm: '±', mp: '∓', ll: '≪', gg: '≫', hbar: 'ℏ', ell: 'ℓ',
    to: '→', rightarrow: '→', leftarrow: '←', Leftrightarrow: '⇔', degree: '°',
    langle: '⟨', rangle: '⟩', vert: '|', Vert: '‖', mid: '|', ldots: '…',
    lbrace: '{', rbrace: '}', '%': '%', '{': '{', '}': '}', '$': '$', '_': '_',
    ',': '\u2009', ':': '\u2005', ';': '\u2004', ' ': '\u00a0',
    quad: '\u2003', qquad: '\u2003\u2003', '!': ''
  };
  const functions = new Set(['exp', 'ln', 'log', 'sin', 'cos', 'tan', 'max', 'min', 'sinh', 'cosh']);
  const wrap = (doc, tag, className, ...contents) => {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    node.append(...contents);
    return node;
  };

  // Recursive token reader. Every token is appended as a DOM node or text.
  function fallback(tex, doc) {
    let i = 0;
    function argument(depth) {
      while (tex[i] === ' ') i++;
      return read(depth);
    }
    function group(end, depth) {
      const out = doc.createDocumentFragment();
      while (i < tex.length && tex[i] !== end) out.append(read(depth));
      if (tex[i] === end) i++;
      return out;
    }
    function read(depth) {
      const c = tex[i++] || '';
      if (!c || depth > 64) return c;
      if (c === '{') return group('}', depth + 1);
      if (c === '^' || c === '_') return wrap(doc, c === '^' ? 'sup' : 'sub', '', argument(depth + 1));
      if (c !== '\\') return c === '-' ? '−' : c;
      const command = /^[A-Za-z]+/.exec(tex.slice(i))?.[0] ?? tex[i] ?? '';
      i += command.length;
      if (command === 'frac' || command === 'dfrac' || command === 'tfrac') {
        const top = wrap(doc, 'span', 'math-numerator', argument(depth + 1));
        const bottom = wrap(doc, 'span', 'math-denominator', argument(depth + 1));
        return wrap(doc, 'span', 'math-frac', top, bottom);
      }
      if (command === 'sqrt') {
        let index = '';
        if (tex[i] === '[') { i++; index = wrap(doc, 'sup', 'math-root-index', group(']', depth + 1)); }
        return wrap(doc, 'span', 'math-root', index, '√', wrap(doc, 'span', 'math-radicand', argument(depth + 1)));
      }
      if (command === 'left' || command === 'right' || command === 'big' || /^big[lr]$/.test(command)) {
        while (tex[i] === ' ') i++;
        if (tex[i] === '.') { i++; return ''; }
        return argument(depth + 1);
      }
      if (command === 'text' || command === 'mathrm' || command === 'operatorname' || command === 'mathbf') {
        return wrap(doc, 'span', command === 'mathbf' ? 'math-bold' : 'math-roman', argument(depth + 1));
      }
      if (command === 'bar' || command === 'overline') return wrap(doc, 'span', 'math-overline', argument(depth + 1));
      if (command === 'hat') return wrap(doc, 'span', 'math-hat', argument(depth + 1));
      if (functions.has(command)) return wrap(doc, 'span', 'math-operator', command);
      return Object.hasOwn(symbols, command) ? symbols[command] : '\\' + command;
    }
    return group(undefined, 0);
  }

  function render(tex, el, { display = false } = {}) {
    const formula = String(tex ?? '');
    if (root.katex?.render) {
      try {
        root.katex.render(formula, el, { displayMode: display, throwOnError: false, trust: false });
        return;
      } catch {
        // Keep the locally rendered equation available if a KaTeX bundle throws.
      }
    }
    const doc = el.ownerDocument;
    const node = wrap(doc, 'span', 'math-fallback' + (display ? ' math-display' : ''), fallback(formula, doc));
    node.setAttribute('role', 'math');
    node.setAttribute('aria-label', formula);
    el.replaceChildren(node);
  }

  function inlineParts(text) {
    const parts = [];
    let buffer = '', open = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '\\' && text[i + 1] === '$') { buffer += open ? '\\$' : '$'; i++; }
      else if (c === '$') {
        parts.push({ tex: open, value: buffer });
        buffer = '';
        open = !open;
      } else buffer += c;
    }
    parts.push({ tex: false, value: (open ? '$' : '') + (open ? buffer.replaceAll('\\$', '$') : buffer) });
    return parts;
  }

  function renderInline(text, el) {
    const doc = el.ownerDocument;
    const fragment = doc.createDocumentFragment();
    for (const part of inlineParts(String(text ?? ''))) {
      if (!part.tex) fragment.append(part.value);
      else {
        const span = doc.createElement('span');
        render(part.value, span);
        fragment.append(span);
      }
    }
    el.replaceChildren(fragment);
  }

  const api = { render, renderInline };
  root.DevMath = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
