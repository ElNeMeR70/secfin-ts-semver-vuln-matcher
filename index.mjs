const toTuple = v => v.split('.').map(Number);
const cmp = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
export function isVulnerable(ver, minIncl, maxExcl) {
  const v = toTuple(ver);
  return cmp(v, toTuple(minIncl)) >= 0 && cmp(v, toTuple(maxExcl)) < 0;
}
