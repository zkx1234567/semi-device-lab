/* 芯理 DeviceLab — public animation API `window.DevAnim` (Claude). Contract: docs/ARCHITECTURE.md §4. */
(function (root) {
  const L = root.DevLabs;
  root.DevAnim = {
    has: (id) => Object.prototype.hasOwnProperty.call(L.LABS, id),
    ids: () => Object.keys(L.LABS),
    setLang: (l) => L.setLang(l),
    createLab: (container, id, opts) => (root.DevPhys ? L.createLab(container, id, opts) : null),
    thumbnail: (canvas, id) => (root.DevPhys ? L.thumbnail(canvas, id) : false),
  };
})(typeof window !== 'undefined' ? window : globalThis);
