// Recording mock 2D context used by the validator to prove base and altered motifs draw differently.
export function createMockContext() {
  const target = {
    ops: [],
    measureText: (text) => ({ width: String(text).length * 6 }),
  };
  return new Proxy(target, {
    get(obj, prop) {
      if (prop in obj) return obj[prop];
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
        return (...args) => {
          obj.ops.push([prop, args]);
          return { addColorStop() {} };
        };
      }
      return (...args) => {
        obj.ops.push([String(prop), args]);
        return undefined;
      };
    },
    set(obj, prop, value) {
      obj[prop] = value;
      obj.ops.push([`set:${String(prop)}`, value]);
      return true;
    },
  });
}

export function drawOps(kind, method, x, y, r, palette) {
  const ctx = createMockContext();
  kind[method](ctx, x, y, r, palette);
  return JSON.stringify(ctx.ops);
}
