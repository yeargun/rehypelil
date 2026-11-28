/*! @itslil/rehype 13.0.3 | LilScript reimplementation of rehype | MIT */


// rehype.raw.js
var bj = "http://www.w3.org/1999/xhtml";
var cj = "http://www.w3.org/1998/Math/MathML";
var dj = "http://www.w3.org/2000/svg";
var ej = "eof-in-script-html-comment-like-text";
var fj = "end-tag-without-matching-open-element";
var gj = "missing-quote-before-doctype-system-identifier";
var hj = "\uFFFD";
var ij = "";
var jj = "eof-in-tag";
var kj = "missing-whitespace-between-doctype-public-and-system-identifiers";
var lj = "eof-in-comment";
var mj = "missing-whitespace-after-doctype-public-keyword";
var nj = "missing-whitespace-after-doctype-system-keyword";
var oj = "missing-quote-before-doctype-public-identifier";
var pj = "#documentType";
var qj = "-";
var rj = "#document-fragment";
var sj = "misplaced-start-tag-for-head-element";
var tj = "invalid-first-character-of-tag-name";
var uj = "missing-doctype-public-identifier";
var vj = "missing-doctype-system-identifier";
var wj = "abrupt-doctype-public-identifier";
var xj = "abrupt-doctype-system-identifier";
var yj = "abrupt-closing-of-empty-comment";
var zj = "limited-quirks";
var Aj = "Expected usable value, not `";
var Bj = "</";
var Cj = "#text";
var Dj = "Expected node, not `";
var Ej = "no-quirks";
var Fj = "eof-before-tag-name";
var Gj = "\"&'`";
var Hj = "0123456789ABCDEF";
var Ij = "`";
var Jj = 108;
var Kj = 106;
var Lj = 115;
var Mj = 107;
var Nj = 110;
var Oj = 111;
var Pj = 112;
var Qj = 113;
var Rj = 102;
var Sj = 114;
var Tj = 1114111;
var Uj = 122;
var Vj = 49152;
var Pd = (a) => {
  var q = [];
  var e2 = a.length;
  var d2 = 0;
  while (d2 < e2) {
    Array.prototype.push.call(q, a[d2]);
    d2++;
  }
  return q;
};
var fc = (a) => {
  var q = [];
  var e2 = a.length;
  var d2 = 1;
  while (d2 < e2) {
    Array.prototype.push.call(q, a[d2]);
    d2++;
  }
  return q;
};
var Va = (a, o, f2) => {
  var e2 = a.length;
  if (o >= e2) {
    while (e2 < o) {
      Array.prototype.push.call(a, void 0);
      e2++;
    }
    Array.prototype.push.call(a, f2);
    return;
  }
  Array.prototype.splice.call(a, o, 1, f2);
};
var xf = (f2) => {
  if (f2 == null) return false;
  var B = typeof f2;
  return "object" != B && "function" != B ? false : !!Error.prototype.isPrototypeOf(f2);
};
var yf = (f2) => "string" == typeof f2 ? true : Qd(f2);
var Qd = (f2) => !f2 ? false : "object" != typeof f2 ? false : "byteLength" in f2 && "byteOffset" in f2;
var gc = (a) => {
  throw new Error(a);
};
var ib = (a) => {
  throw new TypeError(a);
};
var Rd = (G) => {
  if (G) throw G;
};
var Sd = (f2) => {
  if (!f2) throw new Error("we either bailed on an error or have a tree");
};
var Oc = (f2) => {
  if ("object" != typeof f2 || f2 == null) return false;
  var b = Object.getPrototypeOf(f2);
  var a = b == null || b === Object.prototype;
  a = a || Object.getPrototypeOf(b) == null;
  return !a ? false : Symbol.toStringTag in f2 ? false : Symbol.iterator in f2 ? false : true;
};
var hc = /* @__PURE__ */ (function() {
  let a = (d2) => {
    if (!d2) return false;
    if ("[object Object]" != Object.prototype.toString.call(d2) + "") return false;
    var g2 = !!Object.prototype.hasOwnProperty.call(d2, "constructor");
    var e2 = d2.constructor;
    if (e2) {
      var f2 = e2.prototype;
      f2 = f2 && !!Object.prototype.hasOwnProperty.call(f2, "isPrototypeOf");
    } else {
      f2 = false;
    }
    if (e2 && !g2 && !f2) return false;
    f2 = ij;
    g2 = false;
    for (e2 in d2) {
      f2 = e2;
      g2 = true;
    }
    return !g2 ? true : !!Object.prototype.hasOwnProperty.call(d2, f2);
  };
  let b = (d2, u, e2) => {
    if ("__proto__" == u) {
      Object.defineProperty(d2, "__proto__", { enumerable: true, configurable: true, writable: true, value: e2 });
      return;
    }
    d2[u] = e2;
  };
  let c2 = (d2, u) => {
    return "__proto__" == u ? !Lc.call(d2, u) ? void 0 : Object.getOwnPropertyDescriptor(d2, u).value : d2[u];
  };
  return function(d2, e2) {
    (d2 == null || "object" != typeof d2 && "function" != typeof d2) && (d2 = {});
    if (e2 == null) return d2;
    for (var h2 in e2) {
      var f2 = c2(d2, h2);
      var g2 = c2(e2, h2);
      if (!(d2 === g2)) {
        var i = !!g2;
        i && (a(g2) || Array.isArray(g2)) ? (Array.isArray(g2) ? f2 && Array.isArray(f2) || (f2 = []) : f2 && a(f2) || (f2 = {}), b(d2, h2, hc(f2, g2))) : "undefined" != typeof g2 && b(d2, h2, g2);
      }
    }
    return d2;
  };
})();
var zf = (f2) => !f2 ? false : "object" != typeof f2 ? false : "message" in f2 && "messages" in f2;
var ic = (f2) => {
  return zf(f2) ? f2 : new Cb(f2);
};
var Pc = (u, f2) => {
  "function" == typeof f2 || ib("Cannot `" + u + "` without `parser`");
};
var Qc = (u, f2) => {
  "function" == typeof f2 || ib("Cannot `" + u + "` without `compiler`");
};
var Rc = (u, a) => {
  !a || gc("Cannot call `" + u + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
};
var Td = (j) => {
  (!Oc(j) || "string" != typeof j.type) && ib("Expected node, got `" + j + Ij);
};
var Ud = (u, a, b) => {
  b || gc(Ij + u + "` finished async. Use `" + a + "` instead");
};
var Sc = (g2) => {
  var a = g2.parser;
  "function" == typeof a || (a = g2.Parser);
  return a;
};
var Tc = (g2) => {
  var a = g2.compiler;
  "function" == typeof a || (a = g2.Compiler);
  return a;
};
var Uc = (N, d2, P) => {
  var e2 = N.length;
  var o = -1, f2, g2;
  for (; ; ) {
    if (false) {
      o = -1;
      break;
    }
    o++;
    if (o >= e2) {
      o = -1;
      break;
    }
    if (N[o][0] === d2) break;
  }
  if (o == -1) {
    o = [];
    Array.prototype.push.call(o, d2);
    e2 = P.length;
    d2 = 0;
    while (d2 < e2) {
      Array.prototype.push.call(o, P[d2]);
      d2++;
    }
    Array.prototype.push.call(N, o);
    return;
  }
  if (P.length > 0) {
    e2 = P[0];
    f2 = fc(P);
    g2 = N[o][1];
    Oc(g2) && Oc(e2) && (e2 = hc(g2, e2));
    P = [];
    Array.prototype.push.call(P, d2);
    Array.prototype.push.call(P, e2);
    e2 = f2.length;
    d2 = 0;
    while (d2 < e2) {
      Array.prototype.push.call(P, f2[d2]);
      d2++;
    }
    Array.prototype.splice.call(N, o, 1, P);
  }
};
var Vd = (N, S, a) => {
  if (a == null) return;
  Array.isArray(a) || ib("Expected a list of plugins, not `" + a + Ij);
  var e2 = a.length;
  var o = -1;
  for (; ++o < e2; ) {
    zd.add(N, S, a[o]);
  }
};
var Wd = (t, S, U) => {
  !("plugins" in U) && !("settings" in U) && gc("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
  Vd(t, S, U.plugins);
  t = U.settings;
  if (t) {
    var k = hc(S.settings, t);
    S.settings = k;
  }
};
var Af = (N, S, f2) => {
  if ("function" == typeof f2) {
    Uc(N, f2, []);
    return;
  }
  if ("object" == typeof f2) {
    if (Array.isArray(f2)) {
      Uc(N, f2[0], fc(f2));
      return;
    }
    Wd(N, S, f2);
    return;
  }
  ib(Aj + f2 + Ij);
};
var Xd = () => {
  var f2 = {};
  var d2 = (0, function() {
    var t = f2.self;
    var s = Ad();
    var N = t.attachers;
    var e3 = N.length;
    var o = -1;
    var h2 = void 0;
    for (; ++o < e3; ) {
      s.use.apply(s, N[o]);
    }
    o = s.data;
    s.data(hc({}, t.namespace));
    return s;
  });
  f2.self = d2;
  d2.attachers = [];
  d2.compiler = void 0;
  d2.parser = void 0;
  d2.Compiler = void 0;
  d2.Parser = void 0;
  d2.freezeIndex = -1;
  d2.frozen = void 0;
  d2.namespace = {};
  var e2 = { fns: [], run: af, use: bf };
  d2.transformers = e2;
  e2 = d2;
  e2.use = cf;
  e2.parse = df;
  e2.run = ef;
  e2.runSync = ff;
  e2.stringify = gf;
  e2.process = hf;
  e2.processSync = jf;
  e2.data = kf;
  e2.freeze = lf;
  return d2;
};
var jc = (h2) => {
  h2 = nf[h2];
  return h2 === void 0 ? 0 : +h2 | 0;
};
var Bf = () => {
  let a = (a2, h2) => {
    while (a2.length <= h2) a2.push(false);
    a2[h2] = true;
  };
  a(W, 2);
  a(W, 4);
  a(W, 5);
  a(W, 6);
  a(W, 7);
  a(W, 9);
  a(W, 10);
  a(W, 11);
  a(W, 13);
  a(W, 14);
  a(W, 15);
  a(W, 16);
  a(W, 17);
  a(W, 18);
  a(W, 20);
  a(W, 21);
  a(W, 22);
  a(W, 24);
  a(W, 26);
  a(W, 27);
  a(W, 28);
  a(W, 29);
  a(W, 31);
  a(W, 32);
  a(W, 33);
  a(W, 34);
  a(W, 36);
  a(W, 38);
  a(W, 39);
  a(W, 40);
  a(W, 41);
  a(W, 42);
  a(W, 43);
  a(W, 44);
  a(W, 45);
  a(W, 46);
  a(W, 47);
  a(W, 48);
  a(W, 49);
  a(W, 50);
  a(W, 51);
  a(W, 56);
  a(W, 53);
  a(W, 55);
  a(W, 59);
  a(W, 60);
  a(W, 61);
  a(W, 62);
  a(W, 64);
  a(W, 66);
  a(W, 67);
  a(W, 74);
  a(W, 77);
  a(W, 76);
  a(W, 78);
  a(W, 79);
  a(W, 80);
  a(W, 83);
  a(W, 84);
  a(W, 85);
  a(W, 86);
  a(W, 93);
  a(W, 95);
  a(W, 96);
  a(W, 97);
  a(W, Rj);
  a(W, 104);
  a(W, Kj);
  a(W, Mj);
  a(W, Oj);
  a(W, Jj);
  a(W, 109);
  a(W, Nj);
  a(W, Pj);
  a(W, Qj);
  a(W, Sj);
  a(W, Lj);
  a(W, 116);
  a(W, 119);
  a(W, Uj);
  a(W, 123);
  a(gb, 69);
  a(gb, 70);
  a(gb, 71);
  a(gb, 72);
  a(gb, 73);
  a(gb, 3);
  a(cc, Sj);
  a(cc, 37);
  a(cc, 23);
  a(Ua, 41);
  a(Ua, 42);
  a(Ua, 43);
  a(Ua, 44);
  a(Ua, 45);
  a(Ua, 46);
};
var rb = (a, h2) => h2 < 0 || h2 >= a.length ? false : a[h2];
var Vc = (I, a) => I == bj ? rb(W, a) : I == cj ? rb(gb, a) : I == dj ? rb(cc, a) : false;
var Yd = (d2, u) => {
  var D = d2.attrs;
  if (!Array.isArray(D)) return Y;
  d2 = D.length - 1 | 0;
  while (d2 >= 0) {
    var a = D[d2];
    if (a.name === u) return a.value;
    d2--;
  }
  return Y;
};
var Cf;
var Df;
(function() {
  let a = (c2, e2) => {
    var d2 = 0;
    while (d2 < e2.length) {
      if (c2.startsWith(e2[d2] || "")) return true;
      d2++;
    }
    return false;
  };
  let b = (f2) => f2 == null;
  Cf = function(c2) {
    if ("html" != c2.name + "") return false;
    if (!b(c2.publicId)) return false;
    var d2 = c2.systemId;
    return b(d2) ? true : "about:legacy-compat" == d2 + "";
  };
  Df = function(c2) {
    if ("html" != c2.name + "") return "quirks";
    var e2 = c2.systemId;
    var d2;
    if (!b(e2) && "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd" == e2.toLowerCase()) return "quirks";
    d2 = c2.publicId;
    if (!b(d2)) {
      c2 = d2.toLowerCase();
      d2 = 0;
      while (d2 < Cd.length) {
        if (c2 == (Cd[d2] || "")) return "quirks";
        d2++;
      }
      if (b(e2)) {
        if (a(c2, Bd) || a(c2, of)) return "quirks";
        if (a(c2, Dd)) return zj;
      } else {
        if (a(c2, Bd)) return "quirks";
        if (a(c2, Dd) || a(c2, pf)) return zj;
      }
    }
    return Ej;
  };
})();
var Ef = () => {
  let a = (h2) => {
    while (Db.length <= h2) Db.push(false);
    Db[h2] = true;
  };
  a(8);
  a(12);
  a(13);
  a(14);
  a(15);
  a(18);
  a(19);
  a(22);
  a(27);
  a(28);
  a(29);
  a(30);
  a(31);
  a(41);
  a(42);
  a(43);
  a(44);
  a(45);
  a(46);
  a(47);
  a(50);
  a(52);
  a(53);
  a(59);
  a(61);
  a(66);
  a(67);
  a(75);
  a(80);
  a(83);
  a(86);
  a(91);
  a(92);
  a(98);
  a(99);
  a(101);
  a(100);
  a(103);
  a(105);
  a(Kj);
  a(117);
  a(118);
  a(119);
  a(121);
};
var Zd = (d2) => {
  var D = d2.attrs;
  var e2 = D.length;
  d2 = 0;
  while (d2 < e2) {
    var b = qf;
    var a = b[D[d2].name + ""];
    "string" == typeof a && (D[d2].name = a);
    d2++;
  }
};
var Wc = (d2) => {
  var D = d2.attrs;
  var e2 = D.length;
  d2 = 0;
  while (d2 < e2) {
    var b = rf;
    var a = b[D[d2].name + ""];
    b = a == null;
    b || (b = D[d2], b.prefix = a.prefix, b = D[d2], b.name = a.name, b = D[d2], b.namespace = a.namespace);
    d2++;
  }
};
var _d = (c2) => c2 >= 55296 && c2 <= 57343;
var Ff = (c2) => c2 >= 56320 && c2 <= 57343;
var ka = (c2) => String.fromCodePoint(c2) + "";
var Gf = (a) => {
  if (a >= 55296 && a <= 57343 || a > Tj) return 65533;
  var d2 = 0;
  while (d2 < Fd.length) {
    if ((Fd[d2] | 0) == a) return uf[d2] | 0;
    d2++;
  }
  return a;
};
var Hf;
var ae;
var be;
(function() {
  let a = (p) => p >= 48 && p <= 57;
  let b = (p) => p >= 65 && p <= 70 || p >= 97 && p <= Rj;
  Hf = function(p) {
    return p >= 65 && p <= 90 || p >= 97 && p <= Uj || a(p);
  };
  ae = function(c2, d2, e2) {
    var x = e2, f2, g2;
    while (x < d2.length) {
      f2 = d2.charCodeAt(x);
      if (a(f2) || b(f2)) {
        x++;
      } else {
        kc(c2, d2, e2, x, 16);
        return lc(c2, f2, 3);
      }
    }
    kc(c2, d2, e2, x, 16);
    return -1;
  };
  be = function(c2, d2, e2) {
    var x = e2, f2;
    while (x < d2.length) {
      f2 = d2.charCodeAt(x);
      if (a(f2)) {
        x++;
      } else {
        kc(c2, d2, e2, x, 10);
        return lc(c2, f2, 2);
      }
    }
    kc(c2, d2, e2, x, 10);
    return -1;
  };
})();
var Xc = (a) => {
  if (a.errors === void 0 || a.errors == null) return;
  a.errors.missingSemicolonAfterCharacterReference();
};
var $d = (a, b) => {
  if (a.errors === void 0 || a.errors == null) return;
  a.errors.absenceOfDigitsInNumericCharacterReference(b);
};
var If = (a, p) => {
  if (a.errors === void 0 || a.errors == null) return;
  a.errors.validateNumericCharacterReference(p);
};
var kc = (a, b, c2, e2, f2) => {
  if (c2 == e2) return;
  var d2 = c2, F, g2;
  while (d2 < e2) {
    F = b.charCodeAt(d2);
    F = F >= 48 && F <= 57 ? F - 48 : F >= 65 && F <= 70 ? F - 55 : F - 87;
    var s = (a.result * f2 | 0) + F | 0;
    a.result = s;
    d2++;
  }
  var w = a.consumed + (e2 - c2 | 0) | 0;
  a.consumed = w;
};
var lc = (a, b, c2) => {
  if (a.consumed <= c2) return $d(a, a.consumed), 0;
  if (59 == b) {
    var i = a.consumed + 1 | 0;
    a.consumed = i;
  } else {
    if (1 == a.decodeMode) return 0;
  }
  var l = a.result;
  var m = Gf(l);
  var n = a.consumed;
  var u = a.emitCodePoint;
  u(m, n);
  c2 = a.errors === void 0 || a.errors == null;
  c2 || (59 != b && Xc(a), If(a, a.result));
  return a.consumed;
};
var Yc = (a, U, b, c2) => {
  1 == b ? a.emitCodePoint(+a.decodeTree[U] & 16383, c2) : a.emitCodePoint(+a.decodeTree[U + 1] | 0, c2);
  3 == b && a.emitCodePoint(+a.decodeTree[U + 2] | 0, c2);
  return c2;
};
var ce = (c2, d2, x) => {
  if (x >= d2.length) return -1;
  if (120 == (d2.charCodeAt(x) | 32)) {
    c2.state = 3;
    var k = c2.consumed + 1 | 0;
    c2.consumed = k;
    return ae(c2, d2, x + 1 | 0);
  }
  c2.state = 2;
  return be(c2, d2, x);
};
var de = /* @__PURE__ */ (function() {
  let b = (p) => 61 == p || Hf(p);
  let c2 = (a) => a > 1 ? a : 1;
  let d2 = (a, f2, e2, g2) => {
    var h2 = (f2 & 16256) >> 7;
    f2 = f2 & 127;
    if (0 == h2) {
      return 0 != f2 && g2 == f2 ? e2 : -1;
    }
    if (0 != f2) {
      f2 = g2 - f2;
      return f2 < 0 || f2 >= h2 ? -1 : (+a[e2 + f2] | 0) - 1 | 0;
    }
    f2 = (e2 + h2 | 0) - 1 | 0;
    while (e2 <= f2) {
      var i = e2 + f2 >>> 1;
      var j = +a[i] | 0;
      if (j < g2) {
        e2 = i + 1 | 0;
      } else {
        if (j > g2) {
          f2 = i - 1 | 0;
        } else {
          return +a[i + h2] | 0;
        }
      }
    }
    return -1;
  };
  return function(a, e2, x) {
    var K = +a.decodeTree[a.treeIndex] | 0;
    var f2 = (K & Vj) >> 14;
    while (x < e2.length) {
      var g2 = e2.charCodeAt(x);
      var h2 = a.decodeTree;
      var q = d2(h2, K, a.treeIndex + c2(f2) | 0, g2);
      a.treeIndex = q;
      if (a.treeIndex < 0) {
        if (0 == a.result) return 0;
        return 2 == a.decodeMode && (0 == f2 || b(g2)) ? 0 : (Yc(a, a.result, (+a.decodeTree[a.result] & Vj) >> 14, a.consumed), Xc(a), a.consumed);
      }
      K = +a.decodeTree[a.treeIndex] | 0;
      f2 = (K & Vj) >> 14;
      if (0 != f2) {
        if (59 == g2) return Yc(a, a.treeIndex, f2, a.consumed + a.excess | 0);
        if (1 != a.decodeMode) {
          a.result = a.treeIndex;
          var P = a.consumed + a.excess | 0;
          a.consumed = P;
          a.excess = 0;
        }
      }
      var S = a.excess + 1 | 0;
      a.excess = S;
      x++;
    }
    return -1;
  };
})();
var Jf = (e2, f2, x) => {
  if (0 == e2.state) {
    if (35 == f2.charCodeAt(x)) {
      e2.state = 1;
      var l = e2.consumed + 1 | 0;
      e2.consumed = l;
      return ce(e2, f2, x + 1 | 0);
    }
    e2.state = 4;
    return de(e2, f2, x);
  }
  return 1 == e2.state ? ce(e2, f2, x) : 2 == e2.state ? be(e2, f2, x) : 3 == e2.state ? ae(e2, f2, x) : de(e2, f2, x);
};
var Kf = (a) => {
  if (4 == a.state) {
    var b;
    return 0 != a.result && (2 != a.decodeMode || a.result == a.treeIndex) ? (Yc(a, a.result, (+a.decodeTree[a.result] & Vj) >> 14, a.consumed), Xc(a), a.consumed) : 0;
  }
  return 2 == a.state ? lc(a, 0, 2) : 3 == a.state ? lc(a, 0, 3) : 1 == a.state ? ($d(a, a.consumed), 0) : 0;
};
function Lf(a, b) {
  a.handler = b;
  a.html = ij;
  a.pos = -1;
  a.lastGapPos = -2;
  a.gapStack = [];
  a.skipNextNewLine = false;
  a.lastChunkWritten = false;
  a.endOfChunkHit = false;
  a.bufferWaterline = 65536;
  a.isEol = false;
  a.lineStartPos = 0;
  a.droppedBufferSize = 0;
  a.line = 1;
  a.lastErrOffset = -1;
}
var mc = (a) => {
  var b = a.lastGapPos != a.pos ? 1 : 0;
  return (a.pos - a.lineStartPos | 0) + b | 0;
};
var nc = (a, p, b) => {
  let c2 = mc(a) + b | 0;
  b = (a.droppedBufferSize + a.pos | 0) + b | 0;
  return { code: p, startLine: a.line, endLine: a.line, startCol: c2, endCol: c2, startOffset: b, endOffset: b };
};
var Zc = (a, p) => {
  var R = a.handler.onParseError;
  var b;
  if (R == null) return;
  if (a.lastErrOffset == (a.droppedBufferSize + a.pos | 0)) return;
  a.lastErrOffset = a.droppedBufferSize + a.pos | 0;
  R.call(a.handler, nc(a, p, 0));
};
var Mf = (a, c2) => {
  if (a.pos != a.html.length - 1) {
    var b = a.html.charCodeAt(a.pos + 1);
    if (Ff(b)) {
      var n = a.pos + 1 | 0;
      a.pos = n;
      a.gapStack.push(a.lastGapPos);
      a.lastGapPos = a.pos;
      return (c2 - 55296) * 1024 + 9216 + b;
    }
  } else {
    if (!a.lastChunkWritten) return a.endOfChunkHit = true, -1;
  }
  Zc(a, "surrogate-in-input-stream");
  return c2;
};
var oc = (a) => {
  if (!(a.pos > a.bufferWaterline)) return;
  var e2 = a.html.slice(a.pos);
  a.html = e2;
  var h2 = a.lineStartPos - a.pos | 0;
  a.lineStartPos = h2;
  var k = a.droppedBufferSize + a.pos | 0;
  a.droppedBufferSize = k;
  a.pos = 0;
  a.lastGapPos = -2;
  a.gapStack = [];
};
var ee = (a, b) => {
  if (a.html.length > 0) {
    var g2 = a.html + b;
    a.html = g2;
  } else {
    a.html = b;
  }
  a.endOfChunkHit = false;
  a.lastChunkWritten = true;
};
var pc = (a, b, d2) => {
  if ((a.pos + b.length | 0) > a.html.length) return a.endOfChunkHit = !a.lastChunkWritten, false;
  if (d2) return a.html.slice(a.pos, a.pos + b.length | 0) == b;
  d2 = 0;
  while (d2 < b.length) {
    if ((a.html.charCodeAt(a.pos + d2) | 32) != b.charCodeAt(d2)) return false;
    d2++;
  }
  return true;
};
var qc = (a, p) => {
  p = a.pos + p | 0;
  return p >= a.html.length ? (a.endOfChunkHit = !a.lastChunkWritten, -1) : (p = a.html.charCodeAt(p), 13 == p ? 10 : p);
};
var Hb = (a) => {
  var d2 = a.pos + 1 | 0;
  a.pos = d2;
  if (a.isEol) {
    a.isEol = false;
    var g2 = a.line + 1 | 0;
    a.line = g2;
    a.lineStartPos = a.pos;
  }
  if (a.pos >= a.html.length) return a.endOfChunkHit = !a.lastChunkWritten, -1;
  var c2 = a.html.charCodeAt(a.pos);
  if (13 == c2) return a.isEol = true, a.skipNextNewLine = true, 10;
  if (10 == c2) {
    a.isEol = true;
    if (a.skipNextNewLine) {
      var u = a.line - 1 | 0;
      a.line = u;
      a.skipNextNewLine = false;
      a.gapStack.push(a.lastGapPos);
      a.lastGapPos = a.pos;
      return Hb(a);
    }
  }
  a.skipNextNewLine = false;
  _d(c2) && (c2 = Mf(a, c2));
  var R = a.handler.onParseError;
  R = R == null || c2 > 31 && c2 < 127 || 10 == c2 || 13 == c2 || c2 > 159 && c2 < 64976;
  R || Nf(a, c2);
  return c2;
};
var Nf;
var Qf;
(function() {
  let a = (c2) => 32 == c2 || 10 == c2 || 13 == c2 || 9 == c2 || 12 == c2 ? false : c2 >= 1 && c2 <= 31 ? true : c2 >= 127 && c2 <= 159;
  let b = (c2) => {
    if (c2 >= 64976 && c2 <= 65007) return true;
    var d2 = 0;
    while (d2 < Ed.length) {
      if ((Ed[d2] | 0) == c2) return true;
      d2++;
    }
    return false;
  };
  Nf = function(d2, c2) {
    a(c2) ? Zc(d2, "control-character-in-input-stream") : b(c2) && Zc(d2, "noncharacter-in-input-stream");
  };
  Qf = function(p) {
    return 0 == p ? "null-character-reference" : p > Tj ? "character-reference-outside-unicode-range" : _d(p) ? "surrogate-character-reference" : b(p) ? "noncharacter-character-reference" : a(p) || 13 == p ? "control-character-reference" : ij;
  };
})();
var Of = (a, b) => {
  var d2 = a.pos - b | 0;
  a.pos = d2;
  while (a.pos < a.lastGapPos) {
    a.lastGapPos = a.gapStack.pop();
    var k = a.pos - 1 | 0;
    a.pos = k;
  }
  a.isEol = false;
};
var Pf = (c2) => c2 >= 48 && c2 <= 57;
var bb;
var cd;
var fd;
var hd;
var yg;
(function() {
  let a = (c2) => c2 >= 65 && c2 <= 90;
  let b = (c2) => c2 >= 97 && c2 <= Uj;
  bb = function(c2) {
    return b(c2) || a(c2);
  };
  cd = function(c2, q) {
    ga(q) ? c2.state = 31 : 47 == q ? c2.state = 39 : 62 == q ? (c2.state = 0, kb(c2)) : 0 == q ? (ea(c2), _(c2.currentToken, "tagName", hj)) : q == -1 ? (X(c2, jj, 0), Z(c2)) : (a(q) && (q = q + 32 | 0), _(c2.currentToken, "tagName", ka(q)));
  };
  fd = function(c2, q) {
    ga(q) || 47 == q || 62 == q || q == -1 ? (je(c2), c2.state = 33, gd(c2, q)) : 61 == q ? (je(c2), c2.state = 34) : 34 == q || 39 == q || 60 == q ? (X(c2, "unexpected-character-in-attribute-name", 0), _(c2.currentAttr, "name", ka(q))) : 0 == q ? (ea(c2), _(c2.currentAttr, "name", hj)) : (a(q) && (q = q + 32 | 0), _(c2.currentAttr, "name", ka(q)));
  };
  hd = function(d2, c2) {
    if (a(c2)) {
      sb(d2, ka(c2 + 32 | 0));
      d2.state = 54;
      return;
    }
    if (ga(c2)) return;
    0 == c2 ? (ea(d2), sb(d2, hj), d2.state = 54) : 62 == c2 ? (X(d2, "missing-doctype-name", 0), sb(d2, Y), d2.currentToken.forceQuirks = true, ba(d2, d2.currentToken), d2.state = 0) : c2 == -1 ? (ra(d2), sb(d2, Y), d2.currentToken.forceQuirks = true, ba(d2, d2.currentToken), Z(d2)) : (sb(d2, ka(c2)), d2.state = 54);
  };
  yg = function(c2, q) {
    ga(q) ? c2.state = 55 : 62 == q ? (c2.state = 0, ba(c2, c2.currentToken)) : 0 == q ? (ea(c2), _(c2.currentToken, "name", hj)) : q == -1 ? (ra(c2), c2.currentToken.forceQuirks = true, ba(c2, c2.currentToken), Z(c2)) : (a(q) && (q = q + 32 | 0), _(c2.currentToken, "name", ka(q)));
  };
})();
var fe = (c2) => bb(c2) || Pf(c2);
var ga = (c2) => 32 == c2 || 10 == c2 || 9 == c2 || 12 == c2;
var ge = (c2) => ga(c2) || 47 == c2 || 62 == c2;
var _ = (a, Q, b) => {
  let e2 = a[Q] + "" + b;
  a[Q] = e2;
};
function Rf(c2, M, d2) {
  c2.options = M;
  c2.handler = d2;
  c2.sourceLoc = false;
  var e2 = M == null;
  e2 || (c2.sourceLoc = !!M.sourceCodeLocationInfo);
  c2.paused = false;
  c2.inLoop = false;
  c2.inForeignNode = false;
  c2.lastStartTagName = ij;
  c2.active = false;
  c2.state = 0;
  c2.returnState = 0;
  c2.entityStartPos = 0;
  c2.consumedAfterSnapshot = -1;
  c2.currentCharacterToken = Y;
  c2.currentToken = Y;
  c2.currentAttr = { name: ij, value: ij };
  e2 = { handler: null, html: "", pos: 0, lastGapPos: 0, gapStack: [], skipNextNewLine: false, lastChunkWritten: false, endOfChunkHit: false, bufferWaterline: 0, isEol: false, lineStartPos: 0, droppedBufferSize: 0, line: 0, lastErrOffset: 0 };
  Lf(e2, d2);
  c2.preprocessor = e2;
  c2.currentLocation = Fa(c2, -1);
  M = d2.onParseError;
  e2 = Y;
  M = M == null;
  M || (e2 = { missingSemicolonAfterCharacterReference: function() {
    X(c2, "missing-semicolon-after-character-reference", 1);
  }, absenceOfDigitsInNumericCharacterReference: function(b) {
    let i = c2.entityStartPos - c2.preprocessor.pos | 0;
    X(c2, "absence-of-digits-in-numeric-character-reference", i + (+b | 0) | 0);
  }, validateNumericCharacterReference: function(d3) {
    var G = Qf(+d3 | 0);
    G.length > 0 && X(c2, G, 1);
  } });
  M = { decodeTree: null, emitCodePoint: null, errors: null, state: 0, consumed: 0, result: 0, treeIndex: 0, excess: 0, decodeMode: 0 };
  M.decodeTree = tf;
  M.emitCodePoint = (i, b) => {
    c2.preprocessor.pos = (c2.entityStartPos + b | 0) - 1 | 0;
    bd(c2, i);
  };
  M.errors = e2;
  M.state = 0;
  M.consumed = 1;
  M.result = 0;
  M.treeIndex = 0;
  M.excess = 1;
  M.decodeMode = 1;
  c2.entityDecoder = M;
}
var X = (a, p, b) => {
  var R = a.handler.onParseError;
  var c2;
  if (R == null) return;
  R.call(a.handler, nc(a.preprocessor, p, b));
};
var Fa = (a, x) => {
  if (!a.sourceLoc) return Y;
  var c2 = a.preprocessor.line;
  var b = a.preprocessor;
  return { startLine: c2, startCol: mc(a.preprocessor) - x | 0, startOffset: (b.droppedBufferSize + b.pos | 0) - x | 0, endLine: -1, endCol: -1, endOffset: -1 };
};
var he = (a) => {
  if (a.inLoop) return;
  a.inLoop = true;
  while (a.active && !a.paused) {
    a.consumedAfterSnapshot = 0;
    var i = a.consumedAfterSnapshot + 1 | 0;
    a.consumedAfterSnapshot = i;
    var b = Hb(a.preprocessor);
    jb(a) || ke(a, b);
  }
  a.inLoop = false;
};
var jb = (a) => {
  return a.preprocessor.endOfChunkHit ? (Of(a.preprocessor, a.consumedAfterSnapshot), a.consumedAfterSnapshot = 0, a.active = false, true) : false;
};
var rc = (a, b) => {
  var e2 = a.consumedAfterSnapshot + b | 0;
  a.consumedAfterSnapshot = e2;
  var d2 = 0;
  while (d2 < b) {
    Hb(a.preprocessor);
    d2++;
  }
};
var Ib = (a, b, c2) => {
  return pc(a.preprocessor, b, c2) ? (rc(a, b.length - 1), true) : false;
};
var Sf = (a) => {
  let b = [];
  a.currentToken = { type: 3, tagName: ij, tagID: 0, selfClosing: false, ackSelfClosing: false, attrs: b, location: Fa(a, 1) };
};
var ie = (a) => {
  let b = [];
  a.currentToken = { type: 4, tagName: ij, tagID: 0, selfClosing: false, ackSelfClosing: false, attrs: b, location: Fa(a, 2) };
};
var Jb = (a, x) => {
  a.currentToken = { type: 5, data: ij, location: Fa(a, x) };
};
var sb = (a, b) => {
  a.currentToken = { type: 6, name: b, forceQuirks: false, publicId: Y, systemId: Y, location: a.currentLocation };
};
var je = (a) => {
  var b = a.currentToken;
  var d2 = a.currentAttr.name + "";
  if (Yd(b, d2) == null) {
    Array.prototype.push.call(b.attrs, a.currentAttr);
    var c2 = b.location;
    b = c2 == null || a.currentLocation == null;
    if (!b) {
      b = c2.attrs;
      var e2;
      b == null && (b = {}, c2.attrs = b);
      b[d2] = a.currentLocation;
      tb(a);
    }
  } else {
    X(a, "duplicate-attribute", 0);
  }
};
var tb = (a) => {
  if (a.currentLocation == null) return;
  a.currentLocation.endLine = a.preprocessor.line;
  var b = a.currentLocation;
  b.endCol = mc(a.preprocessor);
  b = a.preprocessor;
  a.currentLocation.endOffset = b.droppedBufferSize + b.pos | 0;
};
var _c = (a, b) => {
  $c(a, b.location);
  a.currentToken = Y;
  var L = b.location;
  L == null || (L.endLine = a.preprocessor.line, L.endCol = mc(a.preprocessor) + 1 | 0, b = a.preprocessor, L.endOffset = (b.droppedBufferSize + b.pos | 0) + 1 | 0);
  a.currentLocation = Fa(a, -1);
};
var kb = (a) => {
  var b = a.currentToken;
  _c(a, b);
  b.tagID = jc(b.tagName + "");
  3 == (+b.type | 0) ? (a.lastStartTagName = b.tagName + "", a.handler.onStartTag(b)) : (b.attrs.length > 0 && X(a, "end-tag-with-attributes", 0), !b.selfClosing || X(a, "end-tag-with-trailing-solidus", 0), a.handler.onEndTag(b));
  oc(a.preprocessor);
};
var Ga = (a, b) => {
  _c(a, b);
  a.handler.onComment(b);
  oc(a.preprocessor);
};
var ba = (a, b) => {
  _c(a, b);
  a.handler.onDoctype(b);
  oc(a.preprocessor);
};
var $c = (a, b) => {
  if (a.currentCharacterToken == null) return;
  var e2 = a.currentCharacterToken;
  var L = e2.location;
  var c2 = b == null || L == null;
  c2 || (L.endLine = b.startLine, L.endCol = b.startCol, L.endOffset = b.startOffset);
  b = +a.currentCharacterToken.type | 0;
  0 == b ? a.handler.onCharacter(a.currentCharacterToken) : 1 == b ? a.handler.onNullCharacter(a.currentCharacterToken) : 2 == b && a.handler.onWhitespaceCharacter(a.currentCharacterToken);
  a.currentCharacterToken = Y;
};
var Z = (a) => {
  var b = Fa(a, 0);
  b == null || (b.endLine = b.startLine, b.endCol = b.startCol, b.endOffset = b.startOffset);
  $c(a, b);
  a.handler.onEof({ type: 7, location: b });
  a.active = false;
};
var da = (a, b, k) => {
  if (!(a.currentCharacterToken == null)) {
    if ((+a.currentCharacterToken.type | 0) == b) {
      _(a.currentCharacterToken, "chars", k);
      return;
    }
    a.currentLocation = Fa(a, 0);
    $c(a, a.currentLocation);
    oc(a.preprocessor);
  }
  a.currentCharacterToken = { type: b, chars: k, location: a.currentLocation };
};
var la = (a, c2) => {
  var b = ga(c2) ? 2 : 0 == c2 ? 1 : 0;
  da(a, b, ka(c2));
};
var Kb = (a) => {
  a.returnState = a.state;
  a.state = 71;
  a.entityStartPos = a.preprocessor.pos;
  var c2 = ad(a) ? 2 : 0, b;
  b = a.entityDecoder;
  b.decodeMode = c2;
  b.state = 0;
  b.result = 0;
  b.treeIndex = 0;
  b.excess = 1;
  b.consumed = 1;
};
var ad = (a) => 35 == a.returnState || 36 == a.returnState || 37 == a.returnState;
var bd = (a, c2) => {
  ad(a) ? _(a.currentAttr, "value", ka(c2)) : la(a, c2);
};
var ke = (b, c2) => {
  var d2 = b.state;
  0 == d2 ? le(b, c2) : 1 == d2 ? sc(b, c2) : 2 == d2 ? tc(b, c2) : 3 == d2 ? ub(b, c2) : 4 == d2 ? Tf(b, c2) : 5 == d2 ? Uf(b, c2) : 6 == d2 ? Vf(b, c2) : 7 == d2 ? cd(b, c2) : 8 == d2 ? Wf(b, c2) : 9 == d2 ? Xf(b, c2) : 10 == d2 ? me(b, c2) : 11 == d2 ? Yf(b, c2) : 12 == d2 ? Zf(b, c2) : 13 == d2 ? ne(b, c2) : 14 == d2 ? _f(b, c2) : 15 == d2 ? $f(b, c2) : 16 == d2 ? oe(b, c2) : 17 == d2 ? ag(b, c2) : 18 == d2 ? bg(b, c2) : 19 == d2 ? Lb(b, c2) : 20 == d2 ? cg(b, c2) : 21 == d2 ? dg(b, c2) : 22 == d2 ? eg(b, c2) : 23 == d2 ? fg(b, c2) : 24 == d2 ? pe(b, c2) : 25 == d2 ? qe(b, c2) : 26 == d2 ? dd(b, c2) : 27 == d2 ? gg(b, c2) : 28 == d2 ? hg(b, c2) : 29 == d2 ? ig(b, c2) : 30 == d2 ? jg(b, c2) : 31 == d2 ? ed(b, c2) : 32 == d2 ? fd(b, c2) : 33 == d2 ? gd(b, c2) : 34 == d2 ? kg(b, c2) : 35 == d2 ? lg(b, c2) : 36 == d2 ? mg(b, c2) : 37 == d2 ? re(b, c2) : 38 == d2 ? ng(b, c2) : 39 == d2 ? og(b, c2) : 40 == d2 ? vc(b, c2) : 41 == d2 ? pg(b, c2) : 42 == d2 ? qg(b, c2) : 43 == d2 ? rg(b, c2) : 44 == d2 ? cb(b, c2) : 45 == d2 ? sg(b, c2) : 46 == d2 ? tg(b, c2) : 47 == d2 ? ug(b, c2) : 48 == d2 ? vg(b, c2) : 49 == d2 ? se(b, c2) : 50 == d2 ? te(b, c2) : 51 == d2 ? wg(b, c2) : 52 == d2 ? xg(b, c2) : 53 == d2 ? hd(b, c2) : 54 == d2 ? yg(b, c2) : 55 == d2 ? zg(b, c2) : 56 == d2 ? Ag(b, c2) : 57 == d2 ? Bg(b, c2) : 58 == d2 ? Cg(b, c2) : 59 == d2 ? Dg(b, c2) : 60 == d2 ? Eg(b, c2) : 61 == d2 ? Fg(b, c2) : 62 == d2 ? Gg(b, c2) : 63 == d2 ? Hg(b, c2) : 64 == d2 ? Ig(b, c2) : 65 == d2 ? Jg(b, c2) : 66 == d2 ? Kg(b, c2) : 67 == d2 ? Wa(b, c2) : 68 == d2 ? id(b, c2) : 69 == d2 ? Lg(b, c2) : 70 == d2 ? Mg(b, c2) : 71 == d2 ? Ng(b) : 72 == d2 ? Og(b, c2) : gc("Unknown state");
};
var le = (a, c2) => {
  60 == c2 ? a.state = 5 : 38 == c2 ? Kb(a) : 0 == c2 ? (ea(a), la(a, c2)) : c2 == -1 ? Z(a) : la(a, c2);
};
var sc = (a, c2) => {
  38 == c2 ? Kb(a) : 60 == c2 ? a.state = 8 : 0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? Z(a) : la(a, c2);
};
var tc = (a, c2) => {
  60 == c2 ? a.state = 11 : 0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? Z(a) : la(a, c2);
};
var ub = (a, c2) => {
  60 == c2 ? a.state = 14 : 0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? Z(a) : la(a, c2);
};
var Tf = (a, c2) => {
  0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? Z(a) : la(a, c2);
};
var Uf = (d2, c2) => {
  if (bb(c2)) {
    Sf(d2);
    d2.state = 7;
    cd(d2, c2);
    return;
  }
  33 == c2 ? d2.state = 41 : 47 == c2 ? d2.state = 6 : 63 == c2 ? (X(d2, "unexpected-question-mark-instead-of-tag-name", 0), Jb(d2, 1), d2.state = 40, vc(d2, c2)) : c2 == -1 ? (X(d2, Fj, 0), Sa(d2), Z(d2)) : (X(d2, tj, 0), Sa(d2), d2.state = 0, le(d2, c2));
};
var Vf = (d2, c2) => {
  if (bb(c2)) {
    ie(d2);
    d2.state = 7;
    cd(d2, c2);
    return;
  }
  62 == c2 ? (X(d2, "missing-end-tag-name", 0), d2.state = 0) : c2 == -1 ? (X(d2, Fj, 0), da(d2, 0, Bj), Z(d2)) : (X(d2, tj, 0), Jb(d2, 2), d2.state = 40, vc(d2, c2));
};
var Wf = (a, c2) => {
  47 == c2 ? a.state = 9 : (Sa(a), a.state = 1, sc(a, c2));
};
var Xf = (d2, c2) => {
  bb(c2) ? (d2.state = 10, me(d2, c2)) : (da(d2, 0, Bj), d2.state = 1, sc(d2, c2));
};
var uc = (a) => {
  if (!pc(a.preprocessor, a.lastStartTagName, false)) return !jb(a);
  ie(a);
  a.currentToken.tagName = a.lastStartTagName;
  var c2 = qc(a.preprocessor, a.lastStartTagName.length);
  return ga(c2) ? (rc(a, a.lastStartTagName.length), a.state = 31, false) : 47 == c2 ? (rc(a, a.lastStartTagName.length), a.state = 39, false) : 62 == c2 ? (rc(a, a.lastStartTagName.length), kb(a), a.state = 0, false) : !jb(a);
};
var me = (a, c2) => {
  uc(a) && (da(a, 0, Bj), a.state = 1, sc(a, c2));
};
var Yf = (a, c2) => {
  47 == c2 ? a.state = 12 : (Sa(a), a.state = 2, tc(a, c2));
};
var Zf = (d2, c2) => {
  bb(c2) ? (d2.state = 13, ne(d2, c2)) : (da(d2, 0, Bj), d2.state = 2, tc(d2, c2));
};
var ne = (a, c2) => {
  uc(a) && (da(a, 0, Bj), a.state = 2, tc(a, c2));
};
var _f = (a, c2) => {
  47 == c2 ? a.state = 15 : 33 == c2 ? (a.state = 17, da(a, 0, "<!")) : (Sa(a), a.state = 3, ub(a, c2));
};
var $f = (d2, c2) => {
  bb(c2) ? (d2.state = 16, oe(d2, c2)) : (da(d2, 0, Bj), d2.state = 3, ub(d2, c2));
};
var oe = (a, c2) => {
  uc(a) && (da(a, 0, Bj), a.state = 3, ub(a, c2));
};
var ag = (a, c2) => {
  45 == c2 ? (a.state = 18, da(a, 0, qj)) : (a.state = 3, ub(a, c2));
};
var bg = (a, c2) => {
  45 == c2 ? (a.state = 21, da(a, 0, qj)) : (a.state = 3, ub(a, c2));
};
var Lb = (a, c2) => {
  45 == c2 ? (a.state = 20, da(a, 0, qj)) : 60 == c2 ? a.state = 22 : 0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : la(a, c2);
};
var cg = (a, c2) => {
  45 == c2 ? (a.state = 21, da(a, 0, qj)) : 60 == c2 ? a.state = 22 : 0 == c2 ? (ea(a), a.state = 19, Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : (a.state = 19, la(a, c2));
};
var dg = (a, c2) => {
  45 == c2 ? da(a, 0, qj) : 60 == c2 ? a.state = 22 : 62 == c2 ? (a.state = 3, da(a, 0, ">")) : 0 == c2 ? (ea(a), a.state = 19, Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : (a.state = 19, la(a, c2));
};
var eg = (d2, c2) => {
  47 == c2 ? d2.state = 23 : bb(c2) ? (Sa(d2), d2.state = 25, qe(d2, c2)) : (Sa(d2), d2.state = 19, Lb(d2, c2));
};
var fg = (d2, c2) => {
  bb(c2) ? (d2.state = 24, pe(d2, c2)) : (da(d2, 0, Bj), d2.state = 19, Lb(d2, c2));
};
var pe = (a, c2) => {
  uc(a) && (da(a, 0, Bj), a.state = 19, Lb(a, c2));
};
var qe = (a, c2) => {
  var b;
  if (pc(a.preprocessor, "script", false) && ge(qc(a.preprocessor, 6))) {
    la(a, c2);
    c2 = 0;
    while (c2 < 6) {
      var m = a.consumedAfterSnapshot + 1 | 0;
      a.consumedAfterSnapshot = m;
      la(a, Hb(a.preprocessor));
      c2++;
    }
    a.state = 26;
  } else {
    jb(a) || (a.state = 19, Lb(a, c2));
  }
};
var dd = (a, c2) => {
  45 == c2 ? (a.state = 27, da(a, 0, qj)) : 60 == c2 ? (a.state = 29, Sa(a)) : 0 == c2 ? (ea(a), Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : la(a, c2);
};
var gg = (a, c2) => {
  45 == c2 ? (a.state = 28, da(a, 0, qj)) : 60 == c2 ? (a.state = 29, Sa(a)) : 0 == c2 ? (ea(a), a.state = 26, Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : (a.state = 26, la(a, c2));
};
var hg = (a, c2) => {
  45 == c2 ? da(a, 0, qj) : 60 == c2 ? (a.state = 29, Sa(a)) : 62 == c2 ? (a.state = 3, da(a, 0, ">")) : 0 == c2 ? (ea(a), a.state = 26, Ta(a)) : c2 == -1 ? (X(a, ej, 0), Z(a)) : (a.state = 26, la(a, c2));
};
var ig = (a, c2) => {
  47 == c2 ? (a.state = 30, da(a, 0, "/")) : (a.state = 26, dd(a, c2));
};
var jg = (a, c2) => {
  var b;
  if (pc(a.preprocessor, "script", false) && ge(qc(a.preprocessor, 6))) {
    la(a, c2);
    c2 = 0;
    while (c2 < 6) {
      var m = a.consumedAfterSnapshot + 1 | 0;
      a.consumedAfterSnapshot = m;
      la(a, Hb(a.preprocessor));
      c2++;
    }
    a.state = 19;
  } else {
    jb(a) || (a.state = 26, dd(a, c2));
  }
};
var ed = (b, c2) => {
  if (ga(c2)) return;
  47 == c2 || 62 == c2 || c2 == -1 ? (b.state = 33, gd(b, c2)) : 61 == c2 ? (X(b, "unexpected-equals-sign-before-attribute-name", 0), b.currentAttr = { name: "=", value: ij }, b.currentLocation = Fa(b, 0), b.state = 32) : (b.currentAttr = { name: ij, value: ij }, b.currentLocation = Fa(b, 0), b.state = 32, fd(b, c2));
};
var gd = (b, c2) => {
  if (ga(c2)) return;
  47 == c2 ? b.state = 39 : 61 == c2 ? b.state = 34 : 62 == c2 ? (b.state = 0, kb(b)) : c2 == -1 ? (X(b, jj, 0), Z(b)) : (b.currentAttr = { name: ij, value: ij }, b.currentLocation = Fa(b, 0), b.state = 32, fd(b, c2));
};
var kg = (a, c2) => {
  if (ga(c2)) return;
  34 == c2 ? a.state = 35 : 39 == c2 ? a.state = 36 : 62 == c2 ? (X(a, "missing-attribute-value", 0), a.state = 0, kb(a)) : (a.state = 37, re(a, c2));
};
var lg = (a, c2) => {
  34 == c2 ? a.state = 38 : 38 == c2 ? Kb(a) : 0 == c2 ? (ea(a), _(a.currentAttr, "value", hj)) : c2 == -1 ? (X(a, jj, 0), Z(a)) : _(a.currentAttr, "value", ka(c2));
};
var mg = (a, c2) => {
  39 == c2 ? a.state = 38 : 38 == c2 ? Kb(a) : 0 == c2 ? (ea(a), _(a.currentAttr, "value", hj)) : c2 == -1 ? (X(a, jj, 0), Z(a)) : _(a.currentAttr, "value", ka(c2));
};
var re = (a, c2) => {
  ga(c2) ? (tb(a), a.state = 31) : 38 == c2 ? Kb(a) : 62 == c2 ? (tb(a), a.state = 0, kb(a)) : 0 == c2 ? (ea(a), _(a.currentAttr, "value", hj)) : 34 == c2 || 39 == c2 || 60 == c2 || 61 == c2 || 96 == c2 ? (X(a, "unexpected-character-in-unquoted-attribute-value", 0), _(a.currentAttr, "value", ka(c2))) : c2 == -1 ? (X(a, jj, 0), Z(a)) : _(a.currentAttr, "value", ka(c2));
};
var ng = (a, c2) => {
  ga(c2) ? (tb(a), a.state = 31) : 47 == c2 ? (tb(a), a.state = 39) : 62 == c2 ? (tb(a), a.state = 0, kb(a)) : c2 == -1 ? (X(a, jj, 0), Z(a)) : (X(a, "missing-whitespace-between-attributes", 0), a.state = 31, ed(a, c2));
};
var og = (a, c2) => {
  62 == c2 ? (a.currentToken.selfClosing = true, a.state = 0, kb(a)) : c2 == -1 ? (X(a, jj, 0), Z(a)) : (X(a, "unexpected-solidus-in-tag", 0), a.state = 31, ed(a, c2));
};
var vc = (a, c2) => {
  62 == c2 ? (a.state = 0, Ga(a, a.currentToken)) : c2 == -1 ? (Ga(a, a.currentToken), Z(a)) : 0 == c2 ? (ea(a), _(a.currentToken, "data", hj)) : _(a.currentToken, "data", ka(c2));
};
var pg = (a, c2) => {
  Ib(a, "--", true) ? (Jb(a, 3), a.state = 42) : Ib(a, "doctype", false) ? (a.currentLocation = Fa(a, 8), a.state = 52) : Ib(a, "[CDATA[", true) ? a.inForeignNode ? a.state = 68 : (X(a, "cdata-in-html-content", 0), Jb(a, 8), a.currentToken.data = "[CDATA[", a.state = 40) : jb(a) || (X(a, "incorrectly-opened-comment", 0), Jb(a, 2), a.state = 40, vc(a, c2));
};
var qg = (a, c2) => {
  45 == c2 ? a.state = 43 : 62 == c2 ? (X(a, yj, 0), a.state = 0, Ga(a, a.currentToken)) : (a.state = 44, cb(a, c2));
};
var rg = (a, c2) => {
  45 == c2 ? a.state = 50 : 62 == c2 ? (X(a, yj, 0), a.state = 0, Ga(a, a.currentToken)) : c2 == -1 ? (X(a, lj, 0), Ga(a, a.currentToken), Z(a)) : (_(a.currentToken, "data", qj), a.state = 44, cb(a, c2));
};
var cb = (a, c2) => {
  45 == c2 ? a.state = 49 : 60 == c2 ? (_(a.currentToken, "data", "<"), a.state = 45) : 0 == c2 ? (ea(a), _(a.currentToken, "data", hj)) : c2 == -1 ? (X(a, lj, 0), Ga(a, a.currentToken), Z(a)) : _(a.currentToken, "data", ka(c2));
};
var sg = (a, c2) => {
  33 == c2 ? (_(a.currentToken, "data", "!"), a.state = 46) : 60 == c2 ? _(a.currentToken, "data", "<") : (a.state = 44, cb(a, c2));
};
var tg = (a, c2) => {
  45 == c2 ? a.state = 47 : (a.state = 44, cb(a, c2));
};
var ug = (a, c2) => {
  45 == c2 ? a.state = 48 : (a.state = 49, se(a, c2));
};
var vg = (a, c2) => {
  62 != c2 && c2 != -1 && X(a, "nested-comment", 0);
  a.state = 50;
  te(a, c2);
};
var se = (a, c2) => {
  45 == c2 ? a.state = 50 : c2 == -1 ? (X(a, lj, 0), Ga(a, a.currentToken), Z(a)) : (_(a.currentToken, "data", qj), a.state = 44, cb(a, c2));
};
var te = (a, c2) => {
  62 == c2 ? (a.state = 0, Ga(a, a.currentToken)) : 33 == c2 ? a.state = 51 : 45 == c2 ? _(a.currentToken, "data", qj) : c2 == -1 ? (X(a, lj, 0), Ga(a, a.currentToken), Z(a)) : (_(a.currentToken, "data", "--"), a.state = 44, cb(a, c2));
};
var wg = (a, c2) => {
  45 == c2 ? (_(a.currentToken, "data", "--!"), a.state = 49) : 62 == c2 ? (X(a, "incorrectly-closed-comment", 0), a.state = 0, Ga(a, a.currentToken)) : c2 == -1 ? (X(a, lj, 0), Ga(a, a.currentToken), Z(a)) : (_(a.currentToken, "data", "--!"), a.state = 44, cb(a, c2));
};
var xg = (b, c2) => {
  ga(c2) ? b.state = 53 : 62 == c2 ? (b.state = 53, hd(b, c2)) : c2 == -1 ? (ra(b), sb(b, Y), b.currentToken.forceQuirks = true, ba(b, b.currentToken), Z(b)) : (X(b, "missing-whitespace-before-doctype-name", 0), b.state = 53, hd(b, c2));
};
var zg = (a, c2) => {
  if (ga(c2)) return;
  62 == c2 ? (a.state = 0, ba(a, a.currentToken)) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : Ib(a, "public", false) ? a.state = 56 : Ib(a, "system", false) ? a.state = 62 : jb(a) || (X(a, "invalid-character-sequence-after-doctype-name", 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Ag = (a, c2) => {
  ga(c2) ? a.state = 57 : 34 == c2 ? (X(a, mj, 0), a.currentToken.publicId = ij, a.state = 58) : 39 == c2 ? (X(a, mj, 0), a.currentToken.publicId = ij, a.state = 59) : 62 == c2 ? (X(a, uj, 0), a.currentToken.forceQuirks = true, a.state = 0, ba(a, a.currentToken)) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, oj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Bg = (a, c2) => {
  if (ga(c2)) return;
  34 == c2 ? (a.currentToken.publicId = ij, a.state = 58) : 39 == c2 ? (a.currentToken.publicId = ij, a.state = 59) : 62 == c2 ? (X(a, uj, 0), a.currentToken.forceQuirks = true, a.state = 0, ba(a, a.currentToken)) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, oj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Cg = (a, c2) => {
  34 == c2 ? a.state = 60 : 0 == c2 ? (ea(a), _(a.currentToken, "publicId", hj)) : 62 == c2 ? (X(a, wj, 0), a.currentToken.forceQuirks = true, ba(a, a.currentToken), a.state = 0) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : _(a.currentToken, "publicId", ka(c2));
};
var Dg = (a, c2) => {
  39 == c2 ? a.state = 60 : 0 == c2 ? (ea(a), _(a.currentToken, "publicId", hj)) : 62 == c2 ? (X(a, wj, 0), a.currentToken.forceQuirks = true, ba(a, a.currentToken), a.state = 0) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : _(a.currentToken, "publicId", ka(c2));
};
var Eg = (a, c2) => {
  ga(c2) ? a.state = 61 : 62 == c2 ? (a.state = 0, ba(a, a.currentToken)) : 34 == c2 ? (X(a, kj, 0), a.currentToken.systemId = ij, a.state = 64) : 39 == c2 ? (X(a, kj, 0), a.currentToken.systemId = ij, a.state = 65) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, gj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Fg = (a, c2) => {
  if (ga(c2)) return;
  62 == c2 ? (ba(a, a.currentToken), a.state = 0) : 34 == c2 ? (a.currentToken.systemId = ij, a.state = 64) : 39 == c2 ? (a.currentToken.systemId = ij, a.state = 65) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, gj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Gg = (a, c2) => {
  ga(c2) ? a.state = 63 : 34 == c2 ? (X(a, nj, 0), a.currentToken.systemId = ij, a.state = 64) : 39 == c2 ? (X(a, nj, 0), a.currentToken.systemId = ij, a.state = 65) : 62 == c2 ? (X(a, vj, 0), a.currentToken.forceQuirks = true, a.state = 0, ba(a, a.currentToken)) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, gj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Hg = (a, c2) => {
  if (ga(c2)) return;
  34 == c2 ? (a.currentToken.systemId = ij, a.state = 64) : 39 == c2 ? (a.currentToken.systemId = ij, a.state = 65) : 62 == c2 ? (X(a, vj, 0), a.currentToken.forceQuirks = true, a.state = 0, ba(a, a.currentToken)) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, gj, 0), a.currentToken.forceQuirks = true, a.state = 67, Wa(a, c2));
};
var Ig = (a, c2) => {
  34 == c2 ? a.state = 66 : 0 == c2 ? (ea(a), _(a.currentToken, "systemId", hj)) : 62 == c2 ? (X(a, xj, 0), a.currentToken.forceQuirks = true, ba(a, a.currentToken), a.state = 0) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : _(a.currentToken, "systemId", ka(c2));
};
var Jg = (a, c2) => {
  39 == c2 ? a.state = 66 : 0 == c2 ? (ea(a), _(a.currentToken, "systemId", hj)) : 62 == c2 ? (X(a, xj, 0), a.currentToken.forceQuirks = true, ba(a, a.currentToken), a.state = 0) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : _(a.currentToken, "systemId", ka(c2));
};
var Kg = (a, c2) => {
  if (ga(c2)) return;
  62 == c2 ? (ba(a, a.currentToken), a.state = 0) : c2 == -1 ? (ra(a), a.currentToken.forceQuirks = true, ba(a, a.currentToken), Z(a)) : (X(a, "unexpected-character-after-doctype-system-identifier", 0), a.state = 67, Wa(a, c2));
};
var Wa = (a, c2) => {
  62 == c2 ? (ba(a, a.currentToken), a.state = 0) : 0 == c2 ? ea(a) : c2 == -1 && (ba(a, a.currentToken), Z(a));
};
var id = (a, c2) => {
  93 == c2 ? a.state = 69 : c2 == -1 ? (X(a, "eof-in-cdata", 0), Z(a)) : la(a, c2);
};
var Lg = (a, c2) => {
  93 == c2 ? a.state = 70 : (da(a, 0, "]"), a.state = 68, id(a, c2));
};
var Mg = (a, c2) => {
  62 == c2 ? a.state = 0 : 93 == c2 ? da(a, 0, "]") : (da(a, 0, "]]"), a.state = 68, id(a, c2));
};
var Ng = (a) => {
  var b = Jf(a.entityDecoder, a.preprocessor.html, a.preprocessor.pos);
  if (b < 0) {
    if (a.preprocessor.lastChunkWritten) {
      b = Kf(a.entityDecoder);
    } else {
      a.active = false;
      a.preprocessor.pos = a.preprocessor.html.length - 1;
      a.consumedAfterSnapshot = 0;
      a.preprocessor.endOfChunkHit = true;
      return;
    }
  }
  0 == b ? (a.preprocessor.pos = a.entityStartPos, bd(a, 38), !ad(a) && fe(qc(a.preprocessor, 1)) ? a.state = 72 : a.state = a.returnState) : a.state = a.returnState;
};
var Og = (a, c2) => {
  fe(c2) ? bd(a, c2) : (59 == c2 && X(a, "unknown-named-character-reference", 0), a.state = a.returnState, ke(a, c2));
};
var Ma = (A, a, D) => ({ nodeName: A, tagName: A, attrs: D, namespaceURI: a, childNodes: [], parentNode: Y });
var Na = (a, b) => {
  Array.prototype.push.call(a.childNodes, b);
  b.parentNode = a;
};
var Pg = (H) => {
  var a = H.mode;
  return "string" == typeof a ? a : Ej;
};
var wc = (j) => {
  var m = j.parentNode;
  var y;
  if (m == null) return;
  y = m.childNodes;
  y.splice(+y.indexOf(j) | 0, 1);
  j.parentNode = Y;
};
var ue = (V, D) => {
  var b = {};
  var a = V.attrs;
  var e2 = a.length;
  V = 0;
  while (V < e2) {
    b[a[V].name + ""] = true;
    V++;
  }
  var C = D.length;
  V = 0;
  while (V < C) {
    e2 = D[V];
    e2.name + "" in b || Array.prototype.push.call(a, e2);
    V++;
  }
};
var Oa = (r) => {
  var u = r.tagName;
  return "string" == typeof u ? u : u + "";
};
var ca = (r) => {
  var I = r.namespaceURI;
  return "string" == typeof I ? I : I + "";
};
var Pa = (a, h2) => h2 < 0 || h2 >= a.length ? false : a[h2];
var Qg = () => {
  let a = (a2, h2) => {
    while (a2.length <= h2) a2.push(false);
    a2[h2] = true;
  };
  a(sa, 22);
  a(sa, 29);
  a(sa, 59);
  a(sa, 81);
  a(sa, 82);
  a(sa, 83);
  a(sa, 87);
  a(sa, 88);
  a(sa, 89);
  a(sa, 90);
  var V = 0;
  while (V < sa.length) {
    sa[V] && a(Da, V);
    V++;
  }
  a(Da, 17);
  a(Da, 21);
  a(Da, Mj);
  a(Da, Oj);
  a(Da, Nj);
  a(Da, Pj);
  a(Da, Qj);
  a(Da, Lj);
  a(fa, 4);
  a(fa, 17);
  a(fa, 51);
  a(fa, 64);
  a(fa, 79);
  a(fa, Kj);
  a(fa, Oj);
  a(fa, Jj);
  a(fa, Pj);
  V = 0;
  while (V < fa.length) {
    fa[V] && (a(dc, V), a(Nc, V));
    V++;
  }
  a(dc, 80);
  a(dc, 119);
  a(Nc, 16);
  a(Za, 3);
  a(Za, 69);
  a(Za, 71);
  a(Za, 70);
  a(Za, 72);
  a(Za, 73);
  a(Eb, 23);
  a(Eb, 37);
  a(Eb, Sj);
  a(_a, Lj);
  a(_a, Jj);
  a(_a, 51);
  a(La, Mj);
  a(La, Nj);
  a(La, Qj);
  a(La, Jj);
  a(La, 51);
  a($a, Kj);
  a($a, Jj);
  a($a, 51);
  a(ec, Oj);
  a(ec, Pj);
};
var xc = (f2) => f2 > 0 ? f2 : 0;
var vb = (a, r) => +a.items.lastIndexOf(r, a.stackTop) | 0;
var ma = (a, s) => +a.tagIDs[s] | 0;
var ia = (a, s) => a.items[s];
var yc = (a) => {
  var b = a.currentTagId == Jj && ca(a.current) == bj;
  return b;
};
var Mb = (a) => {
  return yc(a) ? a.current.content : a.current;
};
var zc = (a) => {
  a.current = a.items[a.stackTop];
  a.currentTagId = ma(a, a.stackTop);
};
var wb = (a, r, b) => {
  var d2 = a.stackTop + 1 | 0;
  a.stackTop = d2;
  Va(a.items, a.stackTop, r);
  a.current = r;
  Va(a.tagIDs, a.stackTop, b);
  a.currentTagId = b;
  if (yc(a)) {
    var k = a.tmplCount + 1 | 0;
    a.tmplCount = k;
  }
  a.handler.onItemPush(r, b, true);
};
var aa = (a) => {
  var c2 = a.current;
  if (a.tmplCount > 0 && yc(a)) {
    var g2 = a.tmplCount - 1 | 0;
    a.tmplCount = g2;
  }
  var i = a.stackTop - 1 | 0;
  a.stackTop = i;
  zc(a);
  a.handler.onItemPop(c2, true);
};
var ya = (a, s) => {
  while (a.stackTop >= s) {
    var c2 = a.current;
    if (a.tmplCount > 0 && yc(a)) {
      var i = a.tmplCount - 1 | 0;
      a.tmplCount = i;
    }
    var k = a.stackTop - 1 | 0;
    a.stackTop = k;
    zc(a);
    a.handler.onItemPop(c2, a.stackTop < s);
  }
};
var ja = (a, A) => {
  var b = a.stackTop + 1 | 0;
  while (true) {
    b = +a.tagIDs.lastIndexOf(A, b - 1 | 0) | 0;
    var c2;
    if (b <= 0 || ca(ia(a, b)) == bj) break;
  }
  ya(a, xc(b));
};
var xb = (a, b) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    var c2;
    if (Pa(b, ma(a, d2)) && ca(ia(a, d2)) == bj) return d2;
    d2--;
  }
  return -1;
};
var Rg = (a) => {
  var d2 = a.stackTop;
  for (; ; ) {
    if (d2 < 0) {
      d2 = -1;
      break;
    }
    var b;
    if (rb(Ua, ma(a, d2)) && ca(ia(a, d2)) == bj) break;
    d2--;
  }
  ya(a, xc(d2));
};
var za = (a, b) => {
  ya(a, xb(a, b) + 1 | 0);
};
var Nb = (a, r) => {
  var s = vb(a, r);
  if (s < 0) return;
  if (s == a.stackTop) {
    aa(a);
    return;
  }
  a.items.splice(s, 1);
  a.tagIDs.splice(s, 1);
  var h2 = a.stackTop - 1 | 0;
  a.stackTop = h2;
  zc(a);
  a.handler.onItemPop(r, false);
};
var jd = (a) => a.stackTop >= 1 && 14 == ma(a, 1) ? ia(a, 1) : Y;
var kd = (a, r) => {
  r = vb(a, r) - 1 | 0;
  return r >= 0 ? ia(a, r) : Y;
};
var Sg = (a) => 0 == a.stackTop && 51 == ma(a, 0);
var ta = (a, A, b) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    var n = ma(a, d2);
    var I = ca(ia(a, d2));
    if (I == bj) {
      if (n == A) return true;
      if (Pa(b, n)) return false;
    } else {
      if (I == dj) {
        if (Pa(Eb, n)) return false;
      } else {
        if (I == cj && Pa(Za, n)) return false;
      }
    }
    d2--;
  }
  return true;
};
var Qa = (a) => ta(a, 83, Nc);
var Tg = (a) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    var n = ma(a, d2);
    var I = ca(ia(a, d2));
    if (I == bj) {
      if (rb(Ua, n)) return true;
      if (Pa(fa, n)) return false;
    } else {
      if (I == dj) {
        if (Pa(Eb, n)) return false;
      } else {
        if (I == cj && Pa(Za, n)) return false;
      }
    }
    d2--;
  }
  return true;
};
var pa = (a, A) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    if (ca(ia(a, d2)) == bj) {
      var n = ma(a, d2);
      if (n == A) return true;
      if (n == Kj || 51 == n) return false;
    }
    d2--;
  }
  return true;
};
var ve = (a) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    if (ca(ia(a, d2)) == bj) {
      var n = ma(a, d2);
      var b;
      if (n == Mj || n == Qj || n == Nj) return true;
      if (n == Kj || 51 == n) return false;
    }
    d2--;
  }
  return true;
};
var we = (a) => {
  var d2 = a.stackTop;
  while (d2 >= 0) {
    if (ca(ia(a, d2)) == bj) {
      var n = ma(a, d2);
      if (96 == n) return true;
      if (82 != n && 81 != n) return false;
    }
    d2--;
  }
  return true;
};
var Ha = (a) => {
  while (Pa(sa, a.currentTagId)) aa(a);
};
var Ug = (a) => {
  while (Pa(Da, a.currentTagId)) aa(a);
};
var yb = (a, b) => {
  for (; ; ) {
    var c2 = a.currentTagId != b && Pa(Da, a.currentTagId);
    if (!c2) {
      break;
    }
    aa(a);
  }
};
var Vg = (a, d2, r) => {
  var b = [];
  var c2 = r.length;
  var f2 = Oa(d2);
  var g2 = ca(d2);
  var e2 = a.entries.length;
  d2 = 0;
  while (d2 < e2) {
    var P = a.entries[d2];
    if (0 == (+P.type | 0)) break;
    r = P.element;
    Oa(r) == f2 && ca(r) == g2 && (P = r.attrs, P.length == c2 && Array.prototype.push.call(b, { idx: d2, attrs: P }));
    d2++;
  }
  return b;
};
var Wg = (a, b) => {
  var e2 = a.length;
  var d2 = 0, c2, f2;
  while (d2 < e2) {
    c2 = a[d2];
    f2 = b[c2.name + ""];
    if (!(f2 === c2.value)) return false;
    d2++;
  }
  return true;
};
var ld = (a, d2) => {
  if (a.entries.length < 3) return;
  var V = d2.attrs;
  var b = Vg(a, d2, V);
  if (b.length < 3) return;
  var c2 = {};
  var C = V.length;
  d2 = 0;
  while (d2 < C) {
    var e2 = V[d2];
    var f2 = e2.name + "";
    c2[f2] = e2.value;
    d2++;
  }
  C = b.length;
  d2 = 0;
  V = 0;
  while (V < C) {
    e2 = b[V];
    Wg(e2.attrs, c2) && (d2 = d2 + 1 | 0, d2 >= 3 && a.entries.splice(e2.idx, 1));
    V++;
  }
};
var Ob = (a, P) => {
  P = +a.entries.indexOf(P) | 0;
  P != -1 && a.entries.splice(P, 1);
};
var db = (a) => {
  var b = +a.entries.indexOf(Fb) | 0;
  b == -1 ? a.entries.length = 0 : a.entries.splice(0, b + 1 | 0);
};
var xe = (a, A) => {
  var e2 = a.entries.length;
  var d2 = 0, P;
  while (d2 < e2) {
    P = a.entries[d2];
    if (0 == (+P.type | 0)) return Y;
    if (Oa(P.element) == A) return P;
    d2++;
  }
  return Y;
};
var Xg = (a, r) => {
  var e2 = a.entries.length;
  var d2 = 0, P, b;
  while (d2 < e2) {
    P = a.entries[d2];
    if (1 == (+P.type | 0) && P.element === r) return P;
    d2++;
  }
  return Y;
};
var Pb = (a, h2) => h2 < 0 || h2 >= a.length ? false : a[h2];
var Yg = () => {
  let a = (a2, h2) => {
    while (a2.length <= h2) a2.push(false);
    a2[h2] = true;
  };
  a(ab, Kj);
  a(ab, Mj);
  a(ab, Nj);
  a(ab, Qj);
  a(ab, Lj);
  a(Ea, 17);
  a(Ea, 20);
  a(Ea, 21);
  a(Ea, Mj);
  a(Ea, Oj);
  a(Ea, Nj);
  a(Ea, Pj);
  a(Ea, Qj);
  a(Ea, Lj);
};
var ua = (b) => {
  b.ackSelfClosing = true;
};
function ye(a, M, H, b, R) {
  a.fragmentContext = b;
  a.scriptHandler = R;
  var f2 = Y;
  a.currentToken = f2;
  a.stopped = false;
  a.insertionMode = 0;
  a.originalInsertionMode = 0;
  var g2 = Y;
  a.headElement = g2;
  var h2 = Y;
  a.formElement = h2;
  a.currentNotInHTML = false;
  a.tmplInsertionModeStack = [];
  a.pendingCharacterTokens = [];
  a.hasNonWhitespacePendingCharacterToken = false;
  a.framesetOk = true;
  a.skipNextNewLine = false;
  a.fosterParentingEnabled = false;
  a.scriptingEnabled = true;
  a.sourceLoc = false;
  var k = Y;
  a.onParseError = k;
  R = M == null;
  R || ("scriptingEnabled" in M && (a.scriptingEnabled = !!M.scriptingEnabled), a.sourceLoc = !!M.sourceCodeLocationInfo, R = M.onParseError, M = R == null, M || (a.onParseError = R, a.sourceLoc = true));
  H == null ? a.document = { nodeName: "#document", mode: Ej, childNodes: [] } : a.document = H;
  var s = a.sourceLoc;
  var t = a.scriptingEnabled;
  var c2 = { sourceCodeLocationInfo: s, scriptingEnabled: t };
  var u = a.onParseError;
  var d2 = { onParseError: u, onStartTag: function(B) {
    a.skipNextNewLine = false;
    a.currentToken = B;
    Sb(a, B);
    var i;
    B.selfClosing && !B.ackSelfClosing && na(a, B, "non-void-html-element-start-tag-with-trailing-solidus", false);
  }, onEndTag: function(B) {
    md(a, B);
  }, onComment: function(B) {
    Ge(a, B);
  }, onDoctype: function(B) {
    He(a, B);
  }, onCharacter: function(B) {
    Ee(a, B);
  }, onNullCharacter: function(B) {
    Fe(a, B);
  }, onWhitespaceCharacter: function(B) {
    Je(a, B);
  }, onEof: function(B) {
    Cc(a, B);
  } };
  var e2 = { options: null, handler: null, sourceLoc: false, paused: false, inLoop: false, inForeignNode: false, lastStartTagName: "", active: false, state: 0, returnState: 0, entityStartPos: 0, consumedAfterSnapshot: 0, currentCharacterToken: null, currentToken: null, currentAttr: null, currentLocation: null, preprocessor: null, entityDecoder: null };
  Rf(e2, c2, d2);
  a.tokenizer = e2;
  c2 = { entries: null, bookmark: null };
  c2.entries = [];
  var ek = Y;
  c2.bookmark = ek;
  a.activeFormattingElements = c2;
  b == null ? (a.fragmentContextID = 0, Ac(a, a.document, a.fragmentContextID)) : (a.fragmentContextID = jc(Oa(b)), Ac(a, b, a.fragmentContextID));
  H = a.document;
  var Xj = { onItemPush: function(j, k2, b2) {
    k2 = +k2 | 0;
    var i = !!b2;
    i && a.openElements.stackTop > 0 && Ac(a, j, k2);
  }, onItemPop: function(j, s2) {
    var i = !!s2;
    a.sourceLoc && mb(j, a.currentToken);
    if (i) {
      var f3 = a.openElements;
      var K = f3.current;
      var h3 = a.openElements;
      var b2 = h3.currentTagId;
      0 == a.openElements.stackTop && !(a.fragmentContext === void 0 || a.fragmentContext == null) && (K = a.fragmentContext, b2 = a.fragmentContextID);
      Ac(a, K, b2);
    }
  } };
  M = { handler: null, items: null, tagIDs: null, stackTop: 0, tmplCount: 0, currentTagId: 0, current: null };
  M.handler = Xj;
  M.items = [];
  M.tagIDs = [];
  M.stackTop = -1;
  M.tmplCount = 0;
  M.currentTagId = 0;
  M.current = H;
  a.openElements = M;
}
var na = (a, b, p, c2) => {
  if (a.onParseError === void 0 || a.onParseError == null) return;
  var L = b.location;
  L == null && (L = vf);
  b = L.endLine;
  var d2 = L.endCol;
  var e2 = L.endOffset;
  c2 && (b = L.startLine, d2 = L.startCol, e2 = L.startOffset);
  c2 = L.startLine;
  var f2 = L.startCol;
  a.onParseError({ code: p, startLine: c2, startCol: f2, startOffset: L.startOffset, endLine: b, endCol: d2, endOffset: e2 });
};
var Ac;
var ch;
var Se;
(function() {
  let a = (n, I) => I == cj && (69 == n || 70 == n || 71 == n || 72 == n || 73 == n);
  let b = (n, I, D) => {
    if (I == cj && 3 == n) {
      var e2 = D.length;
      var d2 = 0;
      while (d2 < e2) {
        if ("encoding" == D[d2].name + "") return n = D[d2].value.toLowerCase(), n = "text/html" == n || "application/xhtml+xml" == n, n;
        d2++;
      }
    }
    return I == dj && (37 == n || 23 == n || n == Sj);
  };
  let c2 = (n, I, D, d2) => (d2 == null || d2 + "" == bj) && b(n, I, D) || (d2 == null || d2 + "" == cj) && a(n, I);
  Ac = function(d2, K, e2) {
    var f2 = K === d2.document || !(K == null) && ca(K) == bj;
    f2 = !f2;
    d2.currentNotInHTML = f2;
    var g2 = d2.tokenizer;
    f2 && !(K == null) ? (d2 = Y, f2 = ca(K), f2 = !c2(e2, f2, K.attrs, d2)) : f2 = false;
    g2.inForeignNode = f2;
  };
  ch = function(d2, e2) {
    if (!d2.currentNotInHTML) return false;
    var j = d2.openElements;
    var K = j.current;
    var k = d2.openElements;
    var g2 = k.currentTagId;
    0 == d2.openElements.stackTop && !(d2.fragmentContext === void 0 || d2.fragmentContext == null) && (K = d2.fragmentContext, g2 = d2.fragmentContextID);
    if (120 == (+e2.tagID | 0) && "annotation-xml" == Oa(K) && ca(K) == cj) return false;
    return d2.tokenizer.inForeignNode ? true : (68 == (+e2.tagID | 0) || 63 == (+e2.tagID | 0) ? (d2 = ca(K), d2 = !c2(g2, d2, K.attrs, bj)) : d2 = false, d2);
  };
  Se = function(d2) {
    for (; ; ) {
      if (ca(d2.openElements.current) != bj) {
        var f2 = d2.openElements.currentTagId;
        var e2 = d2.openElements.current;
        var g2 = Y;
        var h2 = ca(e2);
        f2 = !c2(f2, h2, e2.attrs, g2);
      } else {
        f2 = false;
      }
      if (!f2) {
        break;
      }
      aa(d2.openElements);
    }
  };
})();
var eb = (a, b, c2) => {
  $(a, b);
  a.tokenizer.state = c2;
  a.originalInsertionMode = a.insertionMode;
  a.insertionMode = 7;
};
var Zg = (a) => 0 == a.openElements.stackTop && !(a.fragmentContext === void 0 || a.fragmentContext == null) ? a.fragmentContext : a.openElements.current;
var _g = (a) => {
  var j = a.fragmentContext;
  while (!(j == null)) {
    if ("form" == Oa(j)) {
      a.formElement = j;
      return;
    }
    var b = j.parentNode;
    j = b;
  }
};
var $g = (a) => {
  if (a.fragmentContext === void 0 || a.fragmentContext == null || ca(a.fragmentContext) != bj) return;
  var h2 = a.fragmentContextID;
  var b;
  h2 == Sj || 109 == h2 ? a.tokenizer.state = Mc : h2 == Rj || 123 == h2 || 56 == h2 || 77 == h2 || 76 == h2 || 78 == h2 ? a.tokenizer.state = hb : 93 == h2 ? a.tokenizer.state = Gd : 85 == h2 && (a.tokenizer.state = Hd);
};
var ah = /* @__PURE__ */ (function() {
  let a = (H, u, c2, f2) => {
    var y = H.childNodes;
    var e2 = y.length;
    var d2 = 0, j;
    while (d2 < e2) {
      j = y[d2];
      if (j.nodeName === pj) {
        j.name = u;
        j.publicId = c2;
        j.systemId = f2;
        return;
      }
      d2++;
    }
    Na(H, { nodeName: pj, name: u, publicId: c2, systemId: f2, parentNode: Y });
  };
  let b = (c2, f2) => {
    f2 = c2[f2];
    return f2 == null ? ij : f2 + "";
  };
  return function(d2, j) {
    var f2 = d2.document;
    var e2 = b(j, "name");
    var g2 = b(j, "publicId");
    a(f2, e2, g2, b(j, "systemId"));
    var c2 = j.location;
    if (c2 == null) return;
    f2 = d2.document.childNodes;
    e2 = f2.length;
    d2 = 0;
    while (d2 < e2) {
      j = f2[d2];
      if (j.nodeName === pj) {
        j.sourceCodeLocation = c2;
        return;
      }
      d2++;
    }
  };
})();
var Qb = (a, r, m) => {
  if (a.sourceLoc) {
    var L = Y;
    var b = m == null;
    b || (L = Object.assign({}, m, { startTag: m }));
    r.sourceCodeLocation = L;
  }
  if (Be(a)) {
    De(a, r);
    return;
  }
  m = Mb(a.openElements);
  m == null && (m = a.document);
  Na(m, r);
};
var va = (a, b, c2) => {
  let d2 = b.tagName + "";
  c2 = Ma(d2, c2, b.attrs);
  Qb(a, c2, b.location);
};
var Bc = (a, b, r) => {
  let c2 = b.tagName + "";
  r = Ma(c2, r, b.attrs);
  Qb(a, r, b.location);
  c2 = a.openElements;
  wb(c2, r, +b.tagID | 0);
};
var lb = (a, r, b) => {
  r = Ma(r, bj, []);
  Qb(a, r, Y);
  wb(a.openElements, r, b);
};
var bh = (a, b) => {
  var c2 = b.tagName + "";
  c2 = Ma(c2, bj, b.attrs);
  var d2 = { nodeName: rj, childNodes: [] };
  c2.content = d2;
  Qb(a, c2, b.location);
  var e2 = a.openElements;
  wb(e2, c2, +b.tagID | 0);
  a.sourceLoc && (d2.sourceCodeLocation = Y);
};
var ze = (a) => {
  var r = Ma("html", bj, []);
  a.sourceLoc && (r.sourceCodeLocation = Y);
  Na(a.openElements.current, r);
  wb(a.openElements, r, 51);
};
var Rb = (a, b, m) => {
  var c2 = { nodeName: "#comment", data: b.data + "", parentNode: Y };
  Na(m, c2);
  a.sourceLoc && (c2.sourceCodeLocation = b.location);
};
var Ia = /* @__PURE__ */ (function() {
  let a = (c2, d2) => {
    var y = c2.childNodes;
    var e2 = y.length;
    if (e2 > 0) {
      e2 = y[e2 - 1];
      if (e2.nodeName === Cj) {
        var l = e2.value + "" + d2;
        e2.value = l;
        return;
      }
    }
    Na(c2, { nodeName: Cj, value: d2, parentNode: Y });
  };
  let b = (c2, d2, e2) => {
    var y = c2.childNodes;
    var s = +y.indexOf(e2) | 0;
    if (s > 0) {
      s = y[s - 1];
      if (s.nodeName === Cj) {
        var l = s.value + "" + d2;
        s.value = l;
        return;
      }
    }
    d2 = { nodeName: Cj, value: d2, parentNode: Y };
    s = c2.childNodes;
    s.splice(+s.indexOf(e2) | 0, 0, d2);
    d2.parentNode = c2;
  };
  return function(c2, d2) {
    var e2 = Y;
    if (Be(c2)) {
      var L = Ce(c2);
      var m = L.parent;
      e2 = L.beforeElement;
      L = e2 == null;
      !L ? b(m, d2.chars + "", e2) : a(m, d2.chars + "");
    } else {
      m = Mb(c2.openElements);
      a(m, d2.chars + "");
    }
    L = d2.location;
    if (L == null) return;
    var g2 = m.childNodes;
    var k = g2.length;
    var l = k;
    var f2 = l;
    d2 = e2 == null;
    d2 || (f2 = +g2.lastIndexOf(e2) | 0);
    d2 = g2[f2 - 1];
    e2 = d2.sourceCodeLocation;
    e2 = e2 == null;
    if (!e2) {
      c2 = L.endLine;
      e2 = L.endCol;
      c2 = { endLine: c2, endCol: e2, endOffset: L.endOffset };
      var H = Object.assign({}, d2.sourceCodeLocation, c2);
      d2.sourceCodeLocation = H;
    } else {
      c2.sourceLoc && (d2.sourceCodeLocation = L);
    }
  };
})();
var Ae = (a, b) => {
  while (true) {
    var c2 = a.childNodes[0];
    var d2;
    if (c2 == null) return;
    wc(c2);
    Na(b, c2);
  }
};
var mb = (r, a) => {
  if (a == null) return;
  if (r.sourceCodeLocation === void 0 || r.sourceCodeLocation == null) return;
  var b = a.location;
  var c2, n, d2;
  if (b == null) return;
  n = Oa(r);
  c2 = b.startLine;
  d2 = b.startCol;
  c2 = { endLine: c2, endCol: d2, endOffset: b.startOffset };
  4 == (+a.type | 0) && n == a.tagName + "" && (a = Object.assign({}, b), c2 = b.endLine, n = b.endCol, c2 = { endTag: a, endLine: c2, endCol: n, endOffset: b.endOffset });
  var z = Object.assign({}, r.sourceCodeLocation, c2);
  r.sourceCodeLocation = z;
};
var nb = (a, b) => {
  var c2 = +b.type | 0;
  0 == c2 ? Ee(a, b) : 1 == c2 ? Fe(a, b) : 5 == c2 ? Ge(a, b) : 6 == c2 ? He(a, b) : 3 == c2 ? Sb(a, b) : 4 == c2 ? md(a, b) : 7 == c2 ? Cc(a, b) : 2 == c2 && Je(a, b);
};
var ha = (a) => {
  var V = a.activeFormattingElements.entries.length;
  if (0 == V) return;
  var P = 0, b, c2;
  for (; ; ) {
    if (P >= V) {
      P = -1;
      break;
    }
    b = a.activeFormattingElements.entries[P];
    0 == (+b.type | 0) ? c2 = true : (c2 = a.openElements, c2 = vb(c2, b.element) > -1);
    if (c2) break;
    P++;
  }
  V--;
  P != -1 && (V = P - 1);
  while (V >= 0) {
    P = a.activeFormattingElements.entries[V];
    b = P.token;
    Bc(a, b, ca(P.element));
    P.element = a.openElements.current;
    V--;
  }
};
var Ra = (a) => {
  yb(a.openElements, 83);
  ja(a.openElements, 83);
};
var Xa = (a) => {
  var d2 = a.openElements.stackTop;
  while (d2 >= 0) {
    var g2 = a.openElements;
    var b = ma(g2, d2);
    0 == d2 && !(a.fragmentContext === void 0 || a.fragmentContext == null) && (b = a.fragmentContextID);
    if (b == Lj) {
      a.insertionMode = 13;
      return;
    }
    if (b == Mj || b == Qj || b == Nj) {
      a.insertionMode = 12;
      return;
    }
    if (17 == b) {
      a.insertionMode = 10;
      return;
    }
    if (21 == b) {
      a.insertionMode = 11;
      return;
    }
    if (b == Kj) {
      a.insertionMode = 8;
      return;
    }
    if (14 == b) {
      a.insertionMode = 6;
      return;
    }
    if (40 == b) {
      a.insertionMode = 19;
      return;
    }
    if (96 == b) {
      dh(a, d2);
      return;
    }
    if (b == Jj) {
      a.insertionMode = +a.tmplInsertionModeStack[0] | 0;
      return;
    }
    if (51 == b) {
      a.headElement === void 0 || a.headElement == null ? a.insertionMode = 2 : a.insertionMode = 5;
      return;
    }
    if ((b == Oj || b == Pj) && d2 > 0) {
      a.insertionMode = 14;
      return;
    }
    if (47 == b && d2 > 0) {
      a.insertionMode = 3;
      return;
    }
    d2--;
  }
  a.insertionMode = 6;
};
var dh = (a, d2) => {
  if (d2 > 0) {
    d2--;
    while (d2 > 0) {
      var n = ma(a.openElements, d2);
      if (n == Jj) break;
      if (n == Kj) {
        a.insertionMode = 16;
        return;
      }
      d2--;
    }
  }
  a.insertionMode = 15;
};
var Be = (a) => {
  var b = a.fosterParentingEnabled && Pb(ab, a.openElements.currentTagId);
  return b;
};
var Ce = (a) => {
  var d2 = a.openElements.stackTop;
  while (d2 >= 0) {
    var b = ia(a.openElements, d2);
    var c2 = ma(a.openElements, d2);
    if (c2 == Jj) {
      if (ca(b) == bj) return { parent: b.content, beforeElement: Y };
    } else {
      if (c2 == Kj) {
        c2 = b.parentNode;
        var e2 = c2 == null;
        return !e2 ? { parent: c2, beforeElement: b } : { parent: ia(a.openElements, d2 - 1), beforeElement: Y };
      }
    }
    d2--;
  }
  return { parent: a.openElements.items[0], beforeElement: Y };
};
var De = (a, r) => {
  a = Ce(a);
  var b = a.beforeElement;
  var c2 = b == null, y;
  !c2 ? (c2 = a.parent, y = c2.childNodes, y.splice(+y.indexOf(b) | 0, 0, r), r.parentNode = c2) : Na(a.parent, r);
};
var Ee = (c2, d2) => {
  c2.skipNextNewLine = false;
  if (c2.tokenizer.inForeignNode) {
    Ia(c2, d2);
    c2.framesetOk = false;
    return;
  }
  var C = c2.insertionMode;
  0 == C ? Tb(c2, d2) : 1 == C ? Ub(c2, d2) : 2 == C ? Vb(c2, d2) : 3 == C ? Wb(c2, d2) : 4 == C ? Xb(c2, d2) : 5 == C ? Yb(c2, d2) : 6 == C || 10 == C || 14 == C || 17 == C ? (ha(c2), Ia(c2, d2), c2.framesetOk = false) : 7 == C || 15 == C || 16 == C ? Ia(c2, d2) : 8 == C || 12 == C || 13 == C ? qd(c2, d2) : 9 == C ? (Array.prototype.push.call(c2.pendingCharacterTokens, d2), c2.hasNonWhitespacePendingCharacterToken = true) : 11 == C ? Fc(c2, d2) : 18 == C ? Ic(c2, d2) : 21 == C && Jc(c2, d2);
};
var Fe = (c2, d2) => {
  c2.skipNextNewLine = false;
  if (c2.tokenizer.inForeignNode) {
    d2.chars = hj;
    Ia(c2, d2);
    return;
  }
  var C = c2.insertionMode;
  0 == C ? Tb(c2, d2) : 1 == C ? Ub(c2, d2) : 2 == C ? Vb(c2, d2) : 3 == C ? Wb(c2, d2) : 4 == C ? Xb(c2, d2) : 5 == C ? Yb(c2, d2) : 7 == C ? Ia(c2, d2) : 8 == C || 12 == C || 13 == C ? qd(c2, d2) : 11 == C ? Fc(c2, d2) : 18 == C ? Ic(c2, d2) : 21 == C && Jc(c2, d2);
};
var Ge = (a, b) => {
  a.skipNextNewLine = false;
  if (a.currentNotInHTML) {
    Rb(a, b, Mb(a.openElements));
    return;
  }
  var C = a.insertionMode;
  9 == C ? $b(a, b) : 18 == C ? Rb(a, b, a.openElements.items[0]) : 21 == C || 22 == C ? Rb(a, b, a.document) : 7 != C && Rb(a, b, Mb(a.openElements));
};
var He = (a, b) => {
  a.skipNextNewLine = false;
  var C = a.insertionMode;
  0 == C ? kh(a, b) : 2 == C || 3 == C || 4 == C || 5 == C ? na(a, b, "misplaced-doctype", false) : 9 == C && $b(a, b);
};
var Sb = (a, b) => {
  ch(a, b) ? ui(a, b) : Ie(a, b);
};
var Ie = (a, b) => {
  var C = a.insertionMode;
  0 == C ? Tb(a, b) : 1 == C ? lh(a, b) : 2 == C ? nh(a, b) : 3 == C ? Ja(a, b) : 4 == C ? qh(a, b) : 5 == C ? sh(a, b) : 6 == C ? oa(a, b) : 8 == C ? zb(a, b) : 9 == C ? $b(a, b) : 10 == C ? ei(a, b) : 11 == C ? rd(a, b) : 12 == C ? Gc(a, b) : 13 == C ? Hc(a, b) : 14 == C ? hi(a, b) : 15 == C ? Oe(a, b) : 16 == C ? ji(a, b) : 17 == C ? li(a, b) : 18 == C ? ni(a, b) : 19 == C ? oi(a, b) : 20 == C ? qi(a, b) : 21 == C ? si(a, b) : 22 == C && ti(a, b);
};
var md = (a, b) => {
  a.skipNextNewLine = false;
  a.currentToken = b;
  a.currentNotInHTML ? vi(a, b) : nd(a, b);
};
var nd = (a, b) => {
  var C = a.insertionMode;
  0 == C ? Tb(a, b) : 1 == C ? mh(a, b) : 2 == C ? oh(a, b) : 3 == C ? ph(a, b) : 4 == C ? rh(a, b) : 5 == C ? th(a, b) : 6 == C ? Ec(a, b) : 7 == C ? Zh(a, b) : 8 == C ? Zb(a, b) : 9 == C ? $b(a, b) : 10 == C ? fi(a, b) : 11 == C ? gi(a, b) : 12 == C ? sd(a, b) : 13 == C ? Ne(a, b) : 14 == C ? ii(a, b) : 15 == C ? Pe(a, b) : 16 == C ? ki(a, b) : 17 == C ? mi(a, b) : 18 == C ? Re(a, b) : 19 == C ? pi(a, b) : 20 == C ? ri(a, b) : 21 == C && Jc(a, b);
};
var Cc = (a, b) => {
  var C = a.insertionMode;
  0 == C ? Tb(a, b) : 1 == C ? Ub(a, b) : 2 == C ? Vb(a, b) : 3 == C ? Wb(a, b) : 4 == C ? Xb(a, b) : 5 == C ? Yb(a, b) : 6 == C || 8 == C || 10 == C || 11 == C || 12 == C || 13 == C || 14 == C || 15 == C || 16 == C ? Me(a, b) : 7 == C ? _h(a, b) : 9 == C ? $b(a, b) : 17 == C ? Qe(a, b) : (18 == C || 19 == C || 20 == C || 21 == C || 22 == C) && pd(a, b);
};
var Je = (c2, d2) => {
  if (c2.skipNextNewLine) {
    c2.skipNextNewLine = false;
    var C = d2.chars + "";
    if (10 == C.charCodeAt(0)) {
      if (1 == C.length) return;
      d2.chars = C.slice(1);
    }
  }
  if (c2.tokenizer.inForeignNode) {
    Ia(c2, d2);
    return;
  }
  C = c2.insertionMode;
  var e2;
  3 == C || 4 == C || 5 == C || 7 == C || 11 == C || 15 == C || 16 == C || 19 == C || 20 == C ? Ia(c2, d2) : 6 == C || 10 == C || 14 == C || 17 == C || 18 == C || 21 == C || 22 == C ? (ha(c2), Ia(c2, d2)) : 8 == C || 12 == C || 13 == C ? qd(c2, d2) : 9 == C && Array.prototype.push.call(c2.pendingCharacterTokens, d2);
};
var eh = (a, b) => {
  var c2 = a.activeFormattingElements;
  c2 = xe(c2, b.tagName + "");
  var d2 = c2 == null;
  if (!d2) {
    d2 = a.openElements;
    return !(vb(d2, c2.element) > -1) ? (Ob(a.activeFormattingElements, c2), Y) : (d2 = a.openElements, !ta(d2, +b.tagID | 0, fa) ? Y : c2);
  }
  Le(a, b);
  return Y;
};
var fh = (a, b) => {
  var c2 = Y;
  var s = a.openElements.stackTop;
  while (s >= 0) {
    var d2 = ia(a.openElements, s);
    if (d2 === b.element) break;
    var e2 = ma(a.openElements, s);
    Vc(ca(d2), e2) && (c2 = d2);
    s--;
  }
  c2 == null && (s < 0 && (s = 0), ya(a.openElements, s), Ob(a.activeFormattingElements, b));
  return c2;
};
var gh = (s, a) => {
  var I = ca(a.element);
  var b = a.token;
  var c2 = b.tagName + "";
  I = Ma(c2, I, b.attrs);
  c2 = s.openElements;
  var d2 = a.element;
  s = vb(c2, d2);
  Va(c2.items, s, I);
  s == c2.stackTop && (c2.current = I);
  a.element = I;
  return I;
};
var hh = (a, b, c2) => {
  var r = kd(a.openElements, b);
  var f2 = b, d2 = 0, i, e2, g2, h2;
  while (!(r === c2)) {
    i = kd(a.openElements, r);
    e2 = Xg(a.activeFormattingElements, r);
    g2 = e2 == null;
    h2 = !g2 && d2 >= 3;
    g2 || h2 ? (h2 && Ob(a.activeFormattingElements, e2), Nb(a.openElements, r), r = f2) : (r = gh(a, e2), f2 === b && (a.activeFormattingElements.bookmark = e2), wc(f2), Na(r, f2));
    f2 = r;
    r = i;
    d2++;
  }
  return f2;
};
var ih = (a, b, c2) => {
  var d2 = jc(Oa(b));
  if (Pb(ab, d2)) {
    De(a, c2);
    return;
  }
  d2 == Jj && ca(b) == bj && (a = b.content, b = a);
  Na(b, c2);
};
var jh = (a, c2, d2) => {
  var I = ca(d2.element);
  var b = d2.token;
  var e2 = b.tagName + "";
  e2 = Ma(e2, I, b.attrs);
  Ae(c2, e2);
  Na(c2, e2);
  I = a.activeFormattingElements;
  I.entries.splice(+I.entries.indexOf(I.bookmark) | 0, 0, { type: 1, element: e2, token: b });
  Ob(a.activeFormattingElements, d2);
  Nb(a.openElements, d2.element);
  I = a.openElements;
  var f2 = +b.tagID | 0;
  a = vb(I, c2) + 1 | 0;
  I.items.splice(a, 0, e2);
  I.tagIDs.splice(a, 0, f2);
  var z = I.stackTop + 1 | 0;
  I.stackTop = z;
  a == I.stackTop && zc(I);
  c2 = I.current === void 0 || I.current == null;
  c2 || I.handler.onItemPush(I.current, I.currentTagId, a == I.stackTop);
};
var od = (a, b) => {
  var d2 = 0, c2, e2, f2, g2, h2;
  while (d2 < 8) {
    c2 = eh(a, b);
    if (c2 == null) return;
    e2 = fh(a, c2);
    if (e2 == null) return;
    a.activeFormattingElements.bookmark = c2;
    g2 = hh(a, e2, c2.element);
    f2 = kd(a.openElements, c2.element);
    wc(g2);
    h2 = f2 == null;
    h2 || ih(a, f2, g2);
    jh(a, e2, c2);
    d2++;
  }
};
var pd = (a, b) => {
  a.stopped = true;
  var d2 = b.location;
  if (d2 == null) return;
  d2 = a.fragmentContext === void 0 || a.fragmentContext == null;
  var c2 = !d2 ? 0 : 2, e2;
  d2 = a.openElements.stackTop;
  while (d2 >= c2) {
    mb(ia(a.openElements, d2), b);
    d2--;
  }
  (a.fragmentContext === void 0 || a.fragmentContext == null) && a.openElements.stackTop >= 0 && (e2 = a.openElements.items[0], d2 = e2.sourceCodeLocation, c2 = d2 == null, !c2 && (d2.endTag === void 0 || d2.endTag == null) && (mb(e2, b), a.openElements.stackTop >= 1 && (c2 = ia(a.openElements, 1), d2 = c2.sourceCodeLocation, a = d2 == null, !a && (d2.endTag === void 0 || d2.endTag == null) && mb(c2, b))));
};
var kh = (c2, d2) => {
  ah(c2, d2);
  var e2 = Df(d2);
  !d2.forceQuirks || (e2 = "quirks");
  Cf(d2) || na(c2, d2, "non-conforming-doctype", false);
  c2.document.mode = e2;
  c2.insertionMode = 1;
};
var Tb = (a, b) => {
  na(a, b, "missing-doctype", true);
  a.document.mode = "quirks";
  a.insertionMode = 1;
  nb(a, b);
};
var lh = (a, b) => {
  51 == (+b.tagID | 0) ? ($(a, b), a.insertionMode = 2) : Ub(a, b);
};
var mh = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  (51 == d2 || 47 == d2 || 14 == d2 || 15 == d2) && Ub(a, b);
};
var Ub = (a, b) => {
  ze(a);
  a.insertionMode = 2;
  nb(a, b);
};
var nh = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 47 == c2 ? ($(a, b), a.headElement = a.openElements.current, a.insertionMode = 3) : Vb(a, b);
};
var oh = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  47 == d2 || 14 == d2 || 51 == d2 || 15 == d2 ? Vb(a, b) : na(a, b, fj, false);
};
var Vb = (a, b) => {
  lb(a, "head", 47);
  a.headElement = a.openElements.current;
  a.insertionMode = 3;
  nb(a, b);
};
var Ja = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 9 == c2 || 10 == c2 || 11 == c2 || 60 == c2 || 67 == c2 ? (va(a, b, bj), ua(b)) : c2 == Sj ? eb(a, b, Mc) : 78 == c2 ? a.scriptingEnabled ? eb(a, b, hb) : ($(a, b), a.insertionMode = 4) : 76 == c2 || c2 == Rj ? eb(a, b, hb) : 93 == c2 ? eb(a, b, Gd) : c2 == Jj ? (bh(a, b), a.activeFormattingElements.entries.unshift(Fb), a.framesetOk = false, a.insertionMode = 17, a.tmplInsertionModeStack.unshift(17)) : 47 == c2 ? na(a, b, sj, false) : Wb(a, b);
};
var ph = (a, b) => {
  var c2 = +b.tagID | 0;
  47 == c2 ? (aa(a.openElements), a.insertionMode = 5) : 14 == c2 || 15 == c2 || 51 == c2 ? Wb(a, b) : c2 == Jj ? ob(a, b) : na(a, b, fj, false);
};
var ob = (a, b) => {
  a.openElements.tmplCount > 0 ? (Ug(a.openElements), a.openElements.currentTagId != Jj && na(a, b, "closing-of-element-with-open-child-elements", false), ja(a.openElements, Jj), db(a.activeFormattingElements), a.tmplInsertionModeStack.shift(), Xa(a)) : na(a, b, fj, false);
};
var Wb = (a, b) => {
  aa(a.openElements);
  a.insertionMode = 5;
  nb(a, b);
};
var qh = (a, b) => {
  var d2 = +b.tagID | 0;
  51 == d2 ? oa(a, b) : 10 == d2 || 11 == d2 || 47 == d2 || 60 == d2 || 67 == d2 || 76 == d2 || d2 == Rj ? Ja(a, b) : 78 == d2 ? na(a, b, "nested-noscript-in-head", false) : Xb(a, b);
};
var rh = (a, b) => {
  var c2 = +b.tagID | 0;
  78 == c2 ? (aa(a.openElements), a.insertionMode = 3) : 15 == c2 ? Xb(a, b) : na(a, b, fj, false);
};
var Xb = (a, b) => {
  var c2 = 7 == (+b.type | 0) ? "open-elements-left-after-eof" : "disallowed-content-in-noscript-in-head";
  na(a, b, c2, false);
  aa(a.openElements);
  a.insertionMode = 3;
  nb(a, b);
};
var sh = (a, b) => {
  var d2 = +b.tagID | 0;
  51 == d2 ? oa(a, b) : 14 == d2 ? ($(a, b), a.framesetOk = false, a.insertionMode = 6) : 40 == d2 ? ($(a, b), a.insertionMode = 19) : 9 == d2 || 10 == d2 || 11 == d2 || 60 == d2 || 67 == d2 || 76 == d2 || 93 == d2 || d2 == Rj || d2 == Jj || d2 == Sj ? (na(a, b, "abandoned-head-element-child", false), wb(a.openElements, a.headElement, 47), Ja(a, b), Nb(a.openElements, a.headElement)) : 47 == d2 ? na(a, b, sj, false) : Yb(a, b);
};
var th = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  14 == d2 || 51 == d2 || 15 == d2 ? Yb(a, b) : d2 == Jj ? ob(a, b) : na(a, b, fj, false);
};
var Yb = (a, b) => {
  lb(a, "body", 14);
  a.insertionMode = 6;
  Dc(a, b);
};
var Dc = (c2, d2) => {
  var e2 = +d2.type | 0;
  0 == e2 ? (ha(c2), Ia(c2, d2), c2.framesetOk = false) : 2 == e2 ? (ha(c2), Ia(c2, d2)) : 5 == e2 ? Rb(c2, d2, Mb(c2.openElements)) : 3 == e2 ? oa(c2, d2) : 4 == e2 ? Ec(c2, d2) : 7 == e2 && Me(c2, d2);
};
var uh = (a, b) => {
  if (0 == a.openElements.tmplCount) {
    var c2 = a.openElements.items[0];
    ue(c2, b.attrs);
  }
};
var vh = (a, b) => {
  var c2 = jd(a.openElements);
  var d2 = c2 == null;
  !d2 && 0 == a.openElements.tmplCount && (a.framesetOk = false, ue(c2, b.attrs));
};
var wh = (a, b) => {
  var e2 = a.openElements;
  var c2 = jd(e2);
  a.framesetOk && !(c2 == null) && (wc(c2), c2 = a.openElements, c2.tmplCount = 0, ya(c2, 1), $(a, b), a.insertionMode = 19);
};
var xh = (a, b) => {
  Qa(a.openElements) && Ra(a);
  $(a, b);
};
var yh = (a, b) => {
  Qa(a.openElements) && Ra(a);
  rb(Ua, a.openElements.currentTagId) && aa(a.openElements);
  $(a, b);
};
var zh = (a, b) => {
  Qa(a.openElements) && Ra(a);
  $(a, b);
  a.skipNextNewLine = true;
  a.framesetOk = false;
};
var Ah = (a, b) => {
  var e2 = a.openElements;
  var f2 = e2.tmplCount;
  var d2 = f2 > 0;
  (a.formElement === void 0 || a.formElement == null || d2) && (Qa(a.openElements) && Ra(a), $(a, b), d2 || (a.formElement = a.openElements.current));
};
var Bh = (a, b) => {
  a.framesetOk = false;
  var f2 = +b.tagID | 0;
  var d2 = a.openElements.stackTop;
  while (d2 >= 0) {
    var i = a.openElements;
    var c2 = ma(i, d2);
    if (59 == f2 && 59 == c2 || (22 == f2 || 29 == f2) && (22 == c2 || 29 == c2)) {
      yb(a.openElements, c2);
      ja(a.openElements, c2);
      break;
    }
    if (2 != c2 && 27 != c2 && 83 != c2 && Vc(ca(ia(a.openElements, d2)), c2)) break;
    d2--;
  }
  Qa(a.openElements) && Ra(a);
  $(a, b);
};
var Ch = (a, b) => {
  Qa(a.openElements) && Ra(a);
  $(a, b);
  a.tokenizer.state = Hd;
};
var Dh = (a, b) => {
  ta(a.openElements, 16, fa) && (Ha(a.openElements), ja(a.openElements, 16));
  ha(a);
  $(a, b);
  a.framesetOk = false;
};
var Eh = (a, b) => {
  var c2 = xe(a.activeFormattingElements, "a");
  var d2 = c2 == null;
  d2 || (od(a, b), d2 = a.openElements, Nb(d2, c2.element), Ob(a.activeFormattingElements, c2));
  ha(a);
  $(a, b);
  c2 = a.activeFormattingElements;
  d2 = a.openElements.current;
  ld(c2, d2);
  c2.entries.unshift({ type: 1, element: d2, token: b });
};
var Fh = (a, b) => {
  ha(a);
  ta(a.openElements, 75, fa) && (od(a, b), ha(a));
  $(a, b);
  var c2 = a.activeFormattingElements;
  var d2 = a.openElements.current;
  ld(c2, d2);
  c2.entries.unshift({ type: 1, element: d2, token: b });
};
var Gh = (a, b) => {
  var c2;
  "quirks" != Pg(a.document) && Qa(a.openElements) && Ra(a);
  $(a, b);
  a.framesetOk = false;
  a.insertionMode = 8;
};
var Ke = (b) => {
  b = Yd(b, "type");
  var a;
  return b == null ? false : "hidden" == b.toLowerCase();
};
var Hh = (a, b) => {
  ha(a);
  va(a, b, bj);
  Ke(b) || (a.framesetOk = false);
  ua(b);
};
var Ih = (a, b) => {
  Qa(a.openElements) && Ra(a);
  va(a, b, bj);
  a.framesetOk = false;
  ua(b);
};
var Jh = (a, b) => {
  Qa(a.openElements) && Ra(a);
  ha(a);
  a.framesetOk = false;
  eb(a, b, hb);
};
var Kh = (a, b) => {
  ha(a);
  $(a, b);
  a.framesetOk = false;
  var C = a.insertionMode;
  8 == C || 10 == C || 12 == C || 13 == C || 14 == C ? a.insertionMode = 16 : a.insertionMode = 15;
};
var Lh = (a, b) => {
  82 == a.openElements.currentTagId && aa(a.openElements);
  ha(a);
  $(a, b);
};
var Mh = (a, b) => {
  ta(a.openElements, 91, fa) && Ha(a.openElements);
  $(a, b);
};
var Nh = (a, b) => {
  ta(a.openElements, 91, fa) && yb(a.openElements, 90);
  $(a, b);
};
var Oh;
var ui;
(function() {
  let a = (h2) => h2 < 0 || h2 >= Db.length ? false : Db[h2];
  let b = (u) => {
    var n = +u.tagID | 0;
    if (35 == n) {
      var D = u.attrs;
      var g2 = D.length;
      var c2 = 0, f2;
      while (c2 < g2) {
        u = D[c2].name + "";
        if ("color" == u || "size" == u || "face" == u) return true;
        c2++;
      }
    }
    return a(n);
  };
  let d2 = (c2) => {
    var D = c2.attrs;
    var f2 = D.length;
    c2 = 0;
    while (c2 < f2) {
      if ("definitionurl" == D[c2].name + "") {
        D[c2].name = "definitionURL";
        return;
      }
      c2++;
    }
  };
  let e2 = (c2) => {
    var g2 = sf;
    var f2 = g2[c2.tagName + ""];
    "string" == typeof f2 && (c2.tagName = f2, c2.tagID = jc(f2));
  };
  Oh = function(c2, f2) {
    ha(c2);
    d2(f2);
    Wc(f2);
    f2.selfClosing ? va(c2, f2, cj) : Bc(c2, f2, cj);
    ua(f2);
  };
  ui = function(f2, g2) {
    if (b(g2)) {
      Se(f2);
      Ie(f2, g2);
      return;
    }
    var h2 = ca(Zg(f2));
    h2 == cj ? d2(g2) : h2 == dj && (e2(g2), Zd(g2));
    Wc(g2);
    g2.selfClosing ? va(f2, g2, h2) : Bc(f2, g2, h2);
    ua(g2);
  };
})();
var Ph = (a, b) => {
  ha(a);
  Zd(b);
  Wc(b);
  b.selfClosing ? va(a, b, dj) : Bc(a, b, dj);
  ua(b);
};
var oa = (a, b) => {
  var c2 = +b.tagID | 0;
  var e2;
  if (52 == c2 || 92 == c2 || 8 == c2 || 118 == c2 || 30 == c2 || 117 == c2 || 12 == c2 || 19 == c2 || 35 == c2 || 98 == c2 || 100 == c2 || 101 == c2) {
    ha(a);
    $(a, b);
    c2 = a.activeFormattingElements;
    e2 = a.openElements.current;
    ld(c2, e2);
    c2.entries.unshift({ type: 1, element: e2, token: b });
  } else {
    if (1 == c2) {
      Eh(a, b);
    } else {
      if (41 == c2 || 42 == c2 || 43 == c2 || 44 == c2 || 45 == c2 || 46 == c2) {
        yh(a, b);
      } else {
        if (83 == c2 || 28 == c2 || 80 == c2 || 119 == c2 || 27 == c2 || 26 == c2 || 74 == c2 || 62 == c2 || 66 == c2 || 7 == c2 || 18 == c2 || 34 == c2 || 36 == c2 || 48 == c2 || 49 == c2 || 25 == c2 || 24 == c2 || 2 == c2 || 6 == c2 || 94 == c2 || 95 == c2 || 104 == c2 || 32 == c2 || 13 == c2 || 33 == c2) {
          xh(a, b);
        } else {
          if (59 == c2 || 22 == c2 || 29 == c2) {
            Bh(a, b);
          } else {
            if (15 == c2 || 53 == c2 || c2 == Uj || 5 == c2 || 31 == c2 || 57 == c2) {
              ha(a);
              va(a, b, bj);
              a.framesetOk = false;
              ua(b);
            } else {
              if (50 == c2) {
                Ih(a, b);
              } else {
                if (87 == c2 || 90 == c2) {
                  Mh(a, b);
                } else {
                  if (89 == c2 || 88 == c2) {
                    Nh(a, b);
                  } else {
                    if (86 == c2 || 61 == c2) {
                      zh(a, b);
                    } else {
                      if (123 == c2) {
                        Jh(a, b);
                      } else {
                        if (120 == c2) {
                          Ph(a, b);
                        } else {
                          if (51 == c2) {
                            uh(a, b);
                          } else {
                            if (9 == c2 || 60 == c2 || 67 == c2 || c2 == Rj || c2 == Sj || 93 == c2 || 11 == c2 || 10 == c2 || c2 == Jj) {
                              Ja(a, b);
                            } else {
                              if (14 == c2) {
                                vh(a, b);
                              } else {
                                if (38 == c2) {
                                  Ah(a, b);
                                } else {
                                  if (75 == c2) {
                                    Fh(a, b);
                                  } else {
                                    if (65 == c2) {
                                      Oh(a, b);
                                    } else {
                                      if (c2 == Kj) {
                                        Gh(a, b);
                                      } else {
                                        if (55 == c2) {
                                          Hh(a, b);
                                        } else {
                                          if (84 == c2 || 116 == c2 || 97 == c2) {
                                            va(a, b, bj);
                                            ua(b);
                                          } else {
                                            if (54 == c2) {
                                              b.tagName = "img";
                                              b.tagID = 53;
                                              ha(a);
                                              va(a, b, bj);
                                              a.framesetOk = false;
                                              ua(b);
                                            } else {
                                              if (16 == c2) {
                                                Dh(a, b);
                                              } else {
                                                if (4 == c2 || 79 == c2 || 64 == c2) {
                                                  ha(a);
                                                  $(a, b);
                                                  a.activeFormattingElements.entries.unshift(Fb);
                                                  a.framesetOk = false;
                                                } else {
                                                  if (56 == c2) {
                                                    a.framesetOk = false;
                                                    eb(a, b, hb);
                                                  } else {
                                                    if (96 == c2) {
                                                      Kh(a, b);
                                                    } else {
                                                      if (82 == c2 || 81 == c2) {
                                                        Lh(a, b);
                                                      } else {
                                                        if (77 == c2 || 76 == c2) {
                                                          eb(a, b, hb);
                                                        } else {
                                                          if (40 == c2) {
                                                            wh(a, b);
                                                          } else {
                                                            if (109 == c2) {
                                                              $(a, b);
                                                              a.skipNextNewLine = true;
                                                              a.tokenizer.state = Mc;
                                                              a.originalInsertionMode = a.insertionMode;
                                                              a.framesetOk = false;
                                                              a.insertionMode = 7;
                                                            } else {
                                                              if (78 == c2) {
                                                                a.scriptingEnabled ? eb(a, b, hb) : (ha(a), $(a, b));
                                                              } else {
                                                                if (85 == c2) {
                                                                  Ch(a, b);
                                                                } else {
                                                                  if (20 == c2 || c2 == Pj || c2 == Oj || c2 == Lj || 47 == c2 || 39 == c2 || c2 == Mj || c2 == Nj || c2 == Qj || 17 == c2 || 21 == c2) return;
                                                                  else {
                                                                    ha(a);
                                                                    $(a, b);
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
var Qh = (a, b) => {
  if (ta(a.openElements, 14, fa)) {
    a.insertionMode = 18;
    if (a.sourceLoc) {
      var c2 = jd(a.openElements);
      a = c2 == null;
      a || mb(c2, b);
    }
  }
};
var Rh = (a, b) => {
  ta(a.openElements, 14, fa) && (a.insertionMode = 18, Re(a, b));
};
var Sh = (a, b) => {
  var c2 = +b.tagID | 0;
  ta(a.openElements, c2, fa) && (Ha(a.openElements), ja(a.openElements, c2));
};
var Th = (a) => {
  var c2 = a.openElements.tmplCount > 0;
  var b = a.formElement;
  c2 || (a.formElement = Y);
  var d2;
  (!(b == null) || c2) && ta(a.openElements, 38, fa) && (Ha(a.openElements), c2 ? ja(a.openElements, 38) : (c2 = b == null, c2 || Nb(a.openElements, b)));
};
var Uh = (a) => {
  Qa(a.openElements) || lb(a, "p", 83);
  Ra(a);
};
var Vh = (a) => {
  ta(a.openElements, 59, dc) && (yb(a.openElements, 59), ja(a.openElements, 59));
};
var Wh = (a, b) => {
  var c2 = +b.tagID | 0;
  ta(a.openElements, c2, fa) && (yb(a.openElements, c2), ja(a.openElements, c2));
};
var Xh = (a) => {
  Tg(a.openElements) && (Ha(a.openElements), Rg(a.openElements));
};
var Yh = (a, b) => {
  var c2 = +b.tagID | 0;
  ta(a.openElements, c2, fa) && (Ha(a.openElements), ja(a.openElements, c2), db(a.activeFormattingElements));
};
var Le = (a, b) => {
  var f2 = b.tagName + "";
  var c2 = +b.tagID | 0;
  var d2 = a.openElements.stackTop;
  while (d2 > 0) {
    var r = ia(a.openElements, d2);
    var e2 = ma(a.openElements, d2);
    if (c2 == e2 && (0 != c2 || Oa(r) == f2)) {
      yb(a.openElements, c2);
      a.openElements.stackTop >= d2 && ya(a.openElements, d2);
      return;
    }
    if (Vc(ca(r), e2)) return;
    d2--;
  }
};
var Ec = (a, b) => {
  var c2 = +b.tagID | 0;
  var d2;
  1 == c2 || 8 == c2 || 52 == c2 || 92 == c2 || 118 == c2 || 30 == c2 || 117 == c2 || 12 == c2 || 19 == c2 || 35 == c2 || 75 == c2 || 98 == c2 || 100 == c2 || 101 == c2 ? od(a, b) : 83 == c2 ? Uh(a) : 28 == c2 || 119 == c2 || 80 == c2 || 26 == c2 || 27 == c2 || 74 == c2 || 86 == c2 || 62 == c2 || 66 == c2 || 7 == c2 || 16 == c2 || 18 == c2 || 34 == c2 || 36 == c2 || 48 == c2 || 49 == c2 || 25 == c2 || 2 == c2 || 6 == c2 || 24 == c2 || 94 == c2 || 95 == c2 || 104 == c2 || 61 == c2 || 32 == c2 || 13 == c2 || 33 == c2 ? Sh(a, b) : 59 == c2 ? Vh(a) : 22 == c2 || 29 == c2 ? Wh(a, b) : 41 == c2 || 42 == c2 || 43 == c2 || 44 == c2 || 45 == c2 || 46 == c2 ? Xh(a) : 15 == c2 ? (ha(a), lb(a, "br", 15), aa(a.openElements), a.framesetOk = false) : 14 == c2 ? Qh(a, b) : 51 == c2 ? Rh(a, b) : 38 == c2 ? Th(a) : 4 == c2 || 79 == c2 || 64 == c2 ? Yh(a, b) : c2 == Jj ? ob(a, b) : Le(a, b);
};
var Me = (a, b) => {
  a.tmplInsertionModeStack.length > 0 ? Qe(a, b) : pd(a, b);
};
var Zh = (a, b) => {
  93 == (+b.tagID | 0) && !(a.scriptHandler === void 0 || a.scriptHandler == null) && a.scriptHandler(a.openElements.current);
  aa(a.openElements);
  a.insertionMode = a.originalInsertionMode;
};
var _h = (a, b) => {
  na(a, b, "eof-in-element-that-can-contain-only-text", false);
  aa(a.openElements);
  a.insertionMode = a.originalInsertionMode;
  Cc(a, b);
};
var qd = (a, b) => {
  if (Pb(ab, a.openElements.currentTagId)) {
    a.pendingCharacterTokens.length = 0;
    a.hasNonWhitespacePendingCharacterToken = false;
    a.originalInsertionMode = a.insertionMode;
    a.insertionMode = 9;
    var c2 = +b.type | 0;
    0 == c2 ? (Array.prototype.push.call(a.pendingCharacterTokens, b), a.hasNonWhitespacePendingCharacterToken = true) : 2 == c2 && Array.prototype.push.call(a.pendingCharacterTokens, b);
  } else {
    _b(a, b);
  }
};
var $h = (a, b) => {
  za(a.openElements, $a);
  lb(a, "colgroup", 21);
  a.insertionMode = 11;
  rd(a, b);
};
var ai = (a, b) => {
  za(a.openElements, $a);
  lb(a, "tbody", Mj);
  a.insertionMode = 12;
  Gc(a, b);
};
var bi = (a, b) => {
  pa(a.openElements, Kj) && (ja(a.openElements, Kj), Xa(a), Sb(a, b));
};
var ci = (a, b) => {
  Ke(b) ? va(a, b, bj) : _b(a, b);
  ua(b);
};
var di = (a, b) => {
  (a.formElement === void 0 || a.formElement == null) && 0 == a.openElements.tmplCount && ($(a, b), a.formElement = a.openElements.current, aa(a.openElements));
};
var zb = (a, b) => {
  var c2 = +b.tagID | 0;
  var d2;
  c2 == Oj || c2 == Pj || c2 == Lj ? ai(a, b) : c2 == Rj || 93 == c2 || c2 == Jj ? Ja(a, b) : 20 == c2 ? $h(a, b) : 38 == c2 ? di(a, b) : c2 == Kj ? bi(a, b) : c2 == Mj || c2 == Nj || c2 == Qj ? (c2 = a.openElements, ya(c2, xb(c2, $a) + 1 | 0), $(a, b), a.insertionMode = 12) : 55 == c2 ? ci(a, b) : 17 == c2 ? (c2 = a.openElements, ya(c2, xb(c2, $a) + 1 | 0), a.activeFormattingElements.entries.unshift(Fb), $(a, b), a.insertionMode = 10) : 21 == c2 ? (c2 = a.openElements, ya(c2, xb(c2, $a) + 1 | 0), $(a, b), a.insertionMode = 11) : _b(a, b);
};
var Zb = (a, b) => {
  var d2 = +b.tagID | 0;
  if (d2 == Kj) {
    pa(a.openElements, Kj) && (ja(a.openElements, Kj), Xa(a));
  } else {
    if (d2 == Jj) {
      ob(a, b);
    } else {
      if (14 == d2 || 17 == d2 || 20 == d2 || 21 == d2 || 51 == d2 || d2 == Mj || d2 == Oj || d2 == Nj || d2 == Pj || d2 == Qj || d2 == Lj) return;
      else {
        _b(a, b);
      }
    }
  }
};
var _b = (a, b) => {
  let c2 = a.fosterParentingEnabled;
  a.fosterParentingEnabled = true;
  Dc(a, b);
  a.fosterParentingEnabled = c2;
};
var $b = (c2, f2) => {
  var e2 = c2.pendingCharacterTokens.length;
  if (c2.hasNonWhitespacePendingCharacterToken) {
    var d2 = 0;
    while (d2 < e2) {
      _b(c2, c2.pendingCharacterTokens[d2]);
      d2++;
    }
  } else {
    d2 = 0;
    while (d2 < e2) {
      Ia(c2, c2.pendingCharacterTokens[d2]);
      d2++;
    }
  }
  c2.insertionMode = c2.originalInsertionMode;
  nb(c2, f2);
};
var ei = (a, b) => {
  var c2 = Ea;
  Pb(c2, +b.tagID | 0) ? pa(a.openElements, 17) && (Ha(a.openElements), ja(a.openElements, 17), db(a.activeFormattingElements), a.insertionMode = 8, zb(a, b)) : oa(a, b);
};
var fi = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  if (17 == d2 || d2 == Kj) {
    pa(a.openElements, 17) && (Ha(a.openElements), ja(a.openElements, 17), db(a.activeFormattingElements), a.insertionMode = 8, d2 == Kj && Zb(a, b));
  } else {
    if (14 == d2 || 20 == d2 || 21 == d2 || 51 == d2 || d2 == Mj || d2 == Oj || d2 == Nj || d2 == Pj || d2 == Qj || d2 == Lj) return;
    else {
      Ec(a, b);
    }
  }
};
var rd = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 20 == c2 ? (va(a, b, bj), ua(b)) : c2 == Jj ? Ja(a, b) : Fc(a, b);
};
var gi = (a, b) => {
  var c2 = +b.tagID | 0;
  21 == c2 ? 21 == a.openElements.currentTagId && (aa(a.openElements), a.insertionMode = 8) : c2 == Jj ? ob(a, b) : 20 != c2 && Fc(a, b);
};
var Fc = (a, b) => {
  21 == a.openElements.currentTagId && (aa(a.openElements), a.insertionMode = 8, nb(a, b));
};
var Gc = (a, b) => {
  var d2 = +b.tagID | 0;
  d2 == Lj ? (za(a.openElements, La), $(a, b), a.insertionMode = 13) : d2 == Pj || d2 == Oj ? (za(a.openElements, La), lb(a, "tr", Lj), a.insertionMode = 13, Hc(a, b)) : 17 == d2 || 20 == d2 || 21 == d2 || d2 == Mj || d2 == Nj || d2 == Qj ? ve(a.openElements) && (za(a.openElements, La), aa(a.openElements), a.insertionMode = 8, zb(a, b)) : zb(a, b);
};
var sd = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  if (d2 == Mj || d2 == Nj || d2 == Qj) {
    pa(a.openElements, d2) && (za(a.openElements, La), aa(a.openElements), a.insertionMode = 8);
  } else {
    if (d2 == Kj) {
      ve(a.openElements) && (za(a.openElements, La), aa(a.openElements), a.insertionMode = 8, Zb(a, b));
    } else {
      if (14 == d2 || 17 == d2 || 20 == d2 || 21 == d2 || 51 == d2 || d2 == Oj || d2 == Pj || d2 == Lj) return;
      else {
        Zb(a, b);
      }
    }
  }
};
var Hc = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  d2 == Pj || d2 == Oj ? (za(a.openElements, _a), $(a, b), a.insertionMode = 14, a.activeFormattingElements.entries.unshift(Fb)) : 17 == d2 || 20 == d2 || 21 == d2 || d2 == Mj || d2 == Nj || d2 == Qj || d2 == Lj ? pa(a.openElements, Lj) && (za(a.openElements, _a), aa(a.openElements), a.insertionMode = 12, Gc(a, b)) : zb(a, b);
};
var Ne = (a, b) => {
  var d2 = +b.tagID | 0;
  if (d2 == Lj) {
    pa(a.openElements, Lj) && (za(a.openElements, _a), aa(a.openElements), a.insertionMode = 12);
  } else {
    if (d2 == Kj) {
      pa(a.openElements, Lj) && (za(a.openElements, _a), aa(a.openElements), a.insertionMode = 12, sd(a, b));
    } else {
      if (d2 == Mj || d2 == Nj || d2 == Qj) {
        var c2 = a.openElements;
        (pa(c2, +b.tagID | 0) || pa(a.openElements, Lj)) && (za(a.openElements, _a), aa(a.openElements), a.insertionMode = 12, sd(a, b));
      } else {
        if (14 == d2 || 17 == d2 || 20 == d2 || 21 == d2 || 51 == d2 || d2 == Oj || d2 == Pj) return;
        else {
          Zb(a, b);
        }
      }
    }
  }
};
var hi = (a, b) => {
  var c2 = Ea;
  Pb(c2, +b.tagID | 0) ? (pa(a.openElements, Oj) || pa(a.openElements, Pj)) && (Ha(a.openElements), c2 = a.openElements, ya(c2, xc(xb(c2, ec))), db(a.activeFormattingElements), a.insertionMode = 13, Hc(a, b)) : oa(a, b);
};
var ii = (a, b) => {
  var c2 = +b.tagID | 0;
  var d2;
  if (c2 == Oj || c2 == Pj) {
    pa(a.openElements, c2) && (Ha(a.openElements), ja(a.openElements, c2), db(a.activeFormattingElements), a.insertionMode = 13);
  } else {
    if (c2 == Kj || c2 == Mj || c2 == Nj || c2 == Qj || c2 == Lj) {
      pa(a.openElements, c2) && (Ha(a.openElements), c2 = a.openElements, ya(c2, xc(xb(c2, ec))), db(a.activeFormattingElements), a.insertionMode = 13, Ne(a, b));
    } else {
      if (14 == c2 || 17 == c2 || 20 == c2 || 21 == c2 || 51 == c2) return;
      else {
        Ec(a, b);
      }
    }
  }
};
var Oe = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 82 == c2 ? (82 == a.openElements.currentTagId && aa(a.openElements), $(a, b)) : 81 == c2 ? (82 == a.openElements.currentTagId && aa(a.openElements), 81 == a.openElements.currentTagId && aa(a.openElements), $(a, b)) : 50 == c2 ? (82 == a.openElements.currentTagId && aa(a.openElements), 81 == a.openElements.currentTagId && aa(a.openElements), va(a, b, bj), ua(b)) : 55 == c2 || 57 == c2 || 109 == c2 || 96 == c2 ? we(a.openElements) && (ja(a.openElements, 96), Xa(a), 96 != c2 && Sb(a, b)) : (93 == c2 || c2 == Jj) && Ja(a, b);
};
var Pe = (a, b) => {
  var c2 = +b.tagID | 0;
  81 == c2 ? (a.openElements.stackTop > 0 && 82 == a.openElements.currentTagId && 81 == ma(a.openElements, a.openElements.stackTop - 1 | 0) && aa(a.openElements), 81 == a.openElements.currentTagId && aa(a.openElements)) : 82 == c2 ? 82 == a.openElements.currentTagId && aa(a.openElements) : 96 == c2 ? we(a.openElements) && (ja(a.openElements, 96), Xa(a)) : c2 == Jj && ob(a, b);
};
var ji = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  17 == d2 || d2 == Kj || d2 == Mj || d2 == Nj || d2 == Qj || d2 == Lj || d2 == Oj || d2 == Pj ? (ja(a.openElements, 96), Xa(a), Sb(a, b)) : Oe(a, b);
};
var ki = (a, b) => {
  var d2 = +b.tagID | 0;
  var c2;
  17 == d2 || d2 == Kj || d2 == Mj || d2 == Nj || d2 == Qj || d2 == Lj || d2 == Oj || d2 == Pj ? pa(a.openElements, d2) && (ja(a.openElements, 96), Xa(a), md(a, b)) : Pe(a, b);
};
var li = (a, b) => {
  var c2 = +b.tagID | 0;
  var d2;
  9 == c2 || 10 == c2 || 11 == c2 || 60 == c2 || 67 == c2 || 76 == c2 || 93 == c2 || c2 == Rj || c2 == Jj || c2 == Sj ? Ja(a, b) : 17 == c2 || 21 == c2 || c2 == Mj || c2 == Nj || c2 == Qj ? (Va(a.tmplInsertionModeStack, 0, 8), a.insertionMode = 8, zb(a, b)) : 20 == c2 ? (Va(a.tmplInsertionModeStack, 0, 11), a.insertionMode = 11, rd(a, b)) : c2 == Lj ? (Va(a.tmplInsertionModeStack, 0, 12), a.insertionMode = 12, Gc(a, b)) : c2 == Oj || c2 == Pj ? (Va(a.tmplInsertionModeStack, 0, 13), a.insertionMode = 13, Hc(a, b)) : (Va(a.tmplInsertionModeStack, 0, 6), a.insertionMode = 6, oa(a, b));
};
var mi = (a, b) => {
  (+b.tagID | 0) == Jj && ob(a, b);
};
var Qe = (a, b) => {
  a.openElements.tmplCount > 0 ? (ja(a.openElements, Jj), db(a.activeFormattingElements), a.tmplInsertionModeStack.shift(), Xa(a), Cc(a, b)) : pd(a, b);
};
var ni = (a, b) => {
  51 == (+b.tagID | 0) ? oa(a, b) : Ic(a, b);
};
var Re = (a, b) => {
  if (51 == (+b.tagID | 0)) {
    (a.fragmentContext === void 0 || a.fragmentContext == null) && (a.insertionMode = 21);
    var c2;
    if (a.sourceLoc && 51 == ma(a.openElements, 0)) {
      mb(a.openElements.items[0], b);
      c2 = ia(a.openElements, 1);
      a = c2 == null;
      if (!a) {
        a = c2.sourceCodeLocation;
        var d2 = a == null;
        !d2 && (a.endTag === void 0 || a.endTag == null) && mb(c2, b);
      }
    }
  } else {
    Ic(a, b);
  }
};
var Ic = (a, b) => {
  a.insertionMode = 6;
  Dc(a, b);
};
var oi = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 40 == c2 ? $(a, b) : 39 == c2 ? (va(a, b, bj), ua(b)) : 76 == c2 && Ja(a, b);
};
var pi = (a, b) => {
  if (40 == (+b.tagID | 0) && !Sg(a.openElements)) {
    var f2 = a.openElements;
    aa(f2);
    (a.fragmentContext === void 0 || a.fragmentContext == null) && 40 != a.openElements.currentTagId && (a.insertionMode = 20);
  }
};
var qi = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 76 == c2 && Ja(a, b);
};
var ri = (a, b) => {
  51 == (+b.tagID | 0) && (a.insertionMode = 22);
};
var si = (a, b) => {
  51 == (+b.tagID | 0) ? oa(a, b) : Jc(a, b);
};
var Jc = (a, b) => {
  a.insertionMode = 6;
  Dc(a, b);
};
var ti = (a, b) => {
  var c2 = +b.tagID | 0;
  51 == c2 ? oa(a, b) : 76 == c2 && Ja(a, b);
};
var vi = (a, b) => {
  var d2, A, e2;
  if (83 == (+b.tagID | 0) || 15 == (+b.tagID | 0)) {
    Se(a);
    nd(a, b);
    return;
  }
  d2 = a.openElements.stackTop;
  while (d2 > 0) {
    A = ia(a.openElements, d2);
    if (ca(A) == bj) {
      nd(a, b);
      return;
    }
    A = Oa(A);
    e2 = A.toLowerCase();
    if (e2 == b.tagName + "") {
      b.tagName = A;
      ya(a.openElements, d2);
      return;
    }
    d2--;
  }
};
var wi;
var Ji;
(function() {
  let a = (c2) => {
    return "string" == typeof c2 ? c2 : c2 + "";
  };
  let b = (f2) => {
    if ("string" == typeof f2) return f2;
    if (f2 == null) return ij;
    var c2 = f2.toString;
    if ("function" == typeof c2) {
      f2 = f2.toString();
      return "string" == typeof f2 ? f2 : f2 + "";
    }
    return "object" == typeof f2 && "string" == typeof (c2 = f2.value) ? c2 : f2 + "";
  };
  wi = function(c2, M) {
    var e2 = Ma("template", bj, []);
    var f2 = Ma("documentmock", bj, []);
    var g2 = Y;
    var d2 = { fragmentContext: null, scriptHandler: null, currentToken: null, stopped: false, insertionMode: 0, originalInsertionMode: 0, headElement: null, formElement: null, currentNotInHTML: false, tmplInsertionModeStack: null, pendingCharacterTokens: null, hasNonWhitespacePendingCharacterToken: false, framesetOk: false, skipNextNewLine: false, fosterParentingEnabled: false, sourceLoc: false, scriptingEnabled: false, onParseError: null, document: null, tokenizer: null, activeFormattingElements: null, fragmentContextID: 0, openElements: null };
    ye(d2, M, f2, e2, g2);
    d2.fragmentContextID == Jj && d2.tmplInsertionModeStack.unshift(17);
    $g(d2);
    ze(d2);
    Xa(d2);
    _g(d2);
    M = d2.tokenizer;
    c2 = a(c2);
    M.active = true;
    ee(M.preprocessor, c2);
    he(M);
    c2 = { nodeName: rj, childNodes: [] };
    Ae(d2.document.childNodes[0], c2);
    return c2;
  };
  Ji = function(l, v) {
    if ((c2 = v, v === void 0) || v == null) {
      var c2 = {};
    }
    var H = b(l);
    var e2 = c2.onerror;
    var d2 = { sourceCodeLocationInfo: true, scriptingEnabled: false };
    e2 && "function" == typeof e2 ? d2.onParseError = function(G) {
      Ii(G, H, c2, e2);
    } : d2.onParseError = JSON.parse("null");
    if (c2.fragment) {
      d2 = wi(H, d2);
    } else {
      v = Y;
      var f2 = Y;
      var g2 = Y;
      var E = { fragmentContext: null, scriptHandler: null, currentToken: null, stopped: false, insertionMode: 0, originalInsertionMode: 0, headElement: null, formElement: null, currentNotInHTML: false, tmplInsertionModeStack: null, pendingCharacterTokens: null, hasNonWhitespacePendingCharacterToken: false, framesetOk: false, skipNextNewLine: false, fosterParentingEnabled: false, sourceLoc: false, scriptingEnabled: false, onParseError: null, document: null, tokenizer: null, activeFormattingElements: null, fragmentContextID: 0, openElements: null };
      ye(E, d2, v, f2, g2);
      v = E.tokenizer;
      d2 = a(H);
      v.active = true;
      ee(v.preprocessor, d2);
      he(v);
      d2 = E.document;
    }
    ("string" == typeof l || l == null || "object" != typeof l) && (l = { value: H, toString: function() {
      return H;
    } });
    v = { file: l, space: c2.space, verbose: c2.verbose };
    v == null && (v = {});
    E = "svg" == Ca(v.space) ? "svg" : "html";
    l = { file: v.file, location: false, space: E, verbose: !!v.verbose };
    l = We(l, d2);
    return l;
  };
})();
var Aa = (f2) => {
  return "string" == typeof f2 ? f2 : f2 === void 0 ? "undefined" : f2 == null ? "null" : String(f2) + "";
};
var qa = (f2) => {
  return f2 == null ? false : !!f2;
};
var Ba = (p) => Aa(String.fromCharCode(p));
var Ab = (a) => {
  return !Array.isArray(a) ? 0 : a.length;
};
var Bb = (m) => {
  if (m == null) return [];
  var y = m.children;
  return Array.isArray(y) ? y : [];
};
var xi = (k, a) => {
  var e2 = a.length;
  var d2 = 0;
  while (d2 < e2) {
    if (a.charAt(d2) == k) return true;
    d2++;
  }
  return false;
};
var td = /* @__PURE__ */ (function() {
  let a = (h2) => {
    if (h2.length < 5) return false;
    if ("data" != h2.toLowerCase().slice(0, 4)) return false;
    var j = h2.length;
    var i = 4, F, k;
    while (i < j) {
      F = h2.charCodeAt(i);
      F = F >= 48 && F <= 57 || F >= 65 && F <= 90 || F >= 97 && F <= Uj || 45 == F || 95 == F || 46 == F || 58 == F;
      if (!F) return false;
      i++;
    }
    return true;
  };
  let b = (h2, i, j) => {
    var m = j.length;
    var l = -1, k = -1, O = 0;
    while (O < m) {
      "|" == j.charAt(O) && (l < 0 ? l = O : k < 0 && (k = O));
      O++;
    }
    if (l < 0 || k < 0) return;
    O = j.slice(0, l);
    l = j.slice(l + 1 | 0, k);
    h2[O] = l + "|" + j.slice(k + 1 | 0);
    i[O.toLowerCase()] = O;
    i[l.toLowerCase()] = O;
  };
  let c2 = (h2, i, j) => {
    var m = j.length;
    var l = 0, k = 0, n;
    while (k <= m) {
      (k == m || "\n" == j.charAt(k)) && (k > l && b(h2, i, j.slice(l, k)), l = k + 1 | 0);
      k++;
    }
  };
  let d2 = () => {
    if (Md) return;
    Md = true;
    c2(Id, Jd, "ariaActiveDescendant|aria-activedescendant|\nariaAtomic|aria-atomic|\nariaAutoComplete|aria-autocomplete|\nariaBusy|aria-busy|\nariaChecked|aria-checked|\nariaColCount|aria-colcount|\nariaColIndex|aria-colindex|\nariaColSpan|aria-colspan|\nariaControls|aria-controls|s\nariaCurrent|aria-current|\nariaDescribedBy|aria-describedby|s\nariaDetails|aria-details|\nariaDisabled|aria-disabled|\nariaDropEffect|aria-dropeffect|s\nariaErrorMessage|aria-errormessage|\nariaExpanded|aria-expanded|\nariaFlowTo|aria-flowto|s\nariaGrabbed|aria-grabbed|\nariaHasPopup|aria-haspopup|\nariaHidden|aria-hidden|\nariaInvalid|aria-invalid|\nariaKeyShortcuts|aria-keyshortcuts|\nariaLabel|aria-label|\nariaLabelledBy|aria-labelledby|s\nariaLevel|aria-level|\nariaLive|aria-live|\nariaModal|aria-modal|\nariaMultiLine|aria-multiline|\nariaMultiSelectable|aria-multiselectable|\nariaOrientation|aria-orientation|\nariaOwns|aria-owns|s\nariaPlaceholder|aria-placeholder|\nariaPosInSet|aria-posinset|\nariaPressed|aria-pressed|\nariaReadOnly|aria-readonly|\nariaRelevant|aria-relevant|\nariaRequired|aria-required|\nariaRoleDescription|aria-roledescription|s\nariaRowCount|aria-rowcount|\nariaRowIndex|aria-rowindex|\nariaRowSpan|aria-rowspan|\nariaSelected|aria-selected|\nariaSetSize|aria-setsize|\nariaSort|aria-sort|\nariaValueMax|aria-valuemax|\nariaValueMin|aria-valuemin|\nariaValueNow|aria-valuenow|\nariaValueText|aria-valuetext|\nrole|role|\nabbr|abbr|\naccept|accept|c\nacceptCharset|accept-charset|s\naccessKey|accesskey|s\naction|action|\nallow|allow|\nallowFullScreen|allowfullscreen|b\nallowPaymentRequest|allowpaymentrequest|b\nallowUserMedia|allowusermedia|b\nalpha|alpha|b\nalt|alt|\nas|as|\nasync|async|b\nautoCapitalize|autocapitalize|\nautoComplete|autocomplete|s\nautoFocus|autofocus|b\nautoPlay|autoplay|b\nblocking|blocking|s\ncapture|capture|\ncharSet|charset|\nchecked|checked|b\ncite|cite|\nclassName|class|s\nclosedBy|closedby|\ncolorSpace|colorspace|\ncols|cols|\ncolSpan|colspan|\ncommand|command|\ncommandFor|commandfor|\ncontent|content|\ncontentEditable|contenteditable|\ncontrols|controls|b\ncontrolsList|controlslist|s\ncoords|coords|c\ncrossOrigin|crossorigin|\ndata|data|\ndateTime|datetime|\ndecoding|decoding|\ndefault|default|b\ndefer|defer|b\ndir|dir|\ndirName|dirname|\ndisabled|disabled|b\ndownload|download|o\ndraggable|draggable|\nencType|enctype|\nenterKeyHint|enterkeyhint|\nfetchPriority|fetchpriority|\nform|form|\nformAction|formaction|\nformEncType|formenctype|\nformMethod|formmethod|\nformNoValidate|formnovalidate|b\nformTarget|formtarget|\nheaders|headers|s\nheight|height|\nhidden|hidden|o\nhigh|high|\nhref|href|\nhrefLang|hreflang|\nhtmlFor|for|s\nhttpEquiv|http-equiv|s\nid|id|\nimageSizes|imagesizes|\nimageSrcSet|imagesrcset|\ninert|inert|b\ninputMode|inputmode|\nintegrity|integrity|\nis|is|\nisMap|ismap|b\nitemId|itemid|\nitemProp|itemprop|s\nitemRef|itemref|s\nitemScope|itemscope|b\nitemType|itemtype|s\nkind|kind|\nlabel|label|\nlang|lang|\nlanguage|language|\nlist|list|\nloading|loading|\nloop|loop|b\nlow|low|\nmanifest|manifest|\nmax|max|\nmaxLength|maxlength|\nmedia|media|\nmethod|method|\nmin|min|\nminLength|minlength|\nmultiple|multiple|b\nmuted|muted|b\nname|name|\nnonce|nonce|\nnoModule|nomodule|b\nnoValidate|novalidate|b\nonAbort|onabort|\nonAfterPrint|onafterprint|\nonAuxClick|onauxclick|\nonBeforeMatch|onbeforematch|\nonBeforePrint|onbeforeprint|\nonBeforeToggle|onbeforetoggle|\nonBeforeUnload|onbeforeunload|\nonBlur|onblur|\nonCancel|oncancel|\nonCanPlay|oncanplay|\nonCanPlayThrough|oncanplaythrough|\nonChange|onchange|\nonClick|onclick|\nonClose|onclose|\nonContextLost|oncontextlost|\nonContextMenu|oncontextmenu|\nonContextRestored|oncontextrestored|\nonCopy|oncopy|\nonCueChange|oncuechange|\nonCut|oncut|\nonDblClick|ondblclick|\nonDrag|ondrag|\nonDragEnd|ondragend|\nonDragEnter|ondragenter|\nonDragExit|ondragexit|\nonDragLeave|ondragleave|\nonDragOver|ondragover|\nonDragStart|ondragstart|\nonDrop|ondrop|\nonDurationChange|ondurationchange|\nonEmptied|onemptied|\nonEnded|onended|\nonError|onerror|\nonFocus|onfocus|\nonFormData|onformdata|\nonHashChange|onhashchange|\nonInput|oninput|\nonInvalid|oninvalid|\nonKeyDown|onkeydown|\nonKeyPress|onkeypress|\nonKeyUp|onkeyup|\nonLanguageChange|onlanguagechange|\nonLoad|onload|\nonLoadedData|onloadeddata|\nonLoadedMetadata|onloadedmetadata|\nonLoadEnd|onloadend|\nonLoadStart|onloadstart|\nonMessage|onmessage|\nonMessageError|onmessageerror|\nonMouseDown|onmousedown|\nonMouseEnter|onmouseenter|\nonMouseLeave|onmouseleave|\nonMouseMove|onmousemove|\nonMouseOut|onmouseout|\nonMouseOver|onmouseover|\nonMouseUp|onmouseup|\nonOffline|onoffline|\nonOnline|ononline|\nonPageHide|onpagehide|\nonPageShow|onpageshow|\nonPaste|onpaste|\nonPause|onpause|\nonPlay|onplay|\nonPlaying|onplaying|\nonPopState|onpopstate|\nonProgress|onprogress|\nonRateChange|onratechange|\nonRejectionHandled|onrejectionhandled|\nonReset|onreset|\nonResize|onresize|\nonScroll|onscroll|\nonScrollEnd|onscrollend|\nonSecurityPolicyViolation|onsecuritypolicyviolation|\nonSeeked|onseeked|\nonSeeking|onseeking|\nonSelect|onselect|\nonSlotChange|onslotchange|\nonStalled|onstalled|\nonStorage|onstorage|\nonSubmit|onsubmit|\nonSuspend|onsuspend|\nonTimeUpdate|ontimeupdate|\nonToggle|ontoggle|\nonUnhandledRejection|onunhandledrejection|\nonUnload|onunload|\nonVolumeChange|onvolumechange|\nonWaiting|onwaiting|\nonWheel|onwheel|\nopen|open|b\noptimum|optimum|\npattern|pattern|\nping|ping|s\nplaceholder|placeholder|\nplaysInline|playsinline|b\npopover|popover|\npopoverTarget|popovertarget|\npopoverTargetAction|popovertargetaction|\nposter|poster|\npreload|preload|\nreadOnly|readonly|b\nreferrerPolicy|referrerpolicy|\nrel|rel|s\nrequired|required|b\nreversed|reversed|b\nrows|rows|\nrowSpan|rowspan|\nsandbox|sandbox|s\nscope|scope|\nscoped|scoped|b\nseamless|seamless|b\nselected|selected|b\nshadowRootClonable|shadowrootclonable|b\nshadowRootCustomElementRegistry|shadowrootcustomelementregistry|b\nshadowRootDelegatesFocus|shadowrootdelegatesfocus|b\nshadowRootMode|shadowrootmode|\nshadowRootSerializable|shadowrootserializable|b\nshape|shape|\nsize|size|\nsizes|sizes|\nslot|slot|\nspan|span|\nspellCheck|spellcheck|\nsrc|src|\nsrcDoc|srcdoc|\nsrcLang|srclang|\nsrcSet|srcset|\nstart|start|\nstep|step|\nstyle|style|\ntabIndex|tabindex|\ntarget|target|\ntitle|title|\ntranslate|translate|\ntype|type|\ntypeMustMatch|typemustmatch|b\nuseMap|usemap|\nvalue|value|\nwidth|width|\nwrap|wrap|\nwritingSuggestions|writingsuggestions|\nalign|align|\naLink|alink|\narchive|archive|s\naxis|axis|\nbackground|background|\nbgColor|bgcolor|\nborder|border|\nborderColor|bordercolor|\nbottomMargin|bottommargin|\ncellPadding|cellpadding|\ncellSpacing|cellspacing|\nchar|char|\ncharOff|charoff|\nclassId|classid|\nclear|clear|\ncode|code|\ncodeBase|codebase|\ncodeType|codetype|\ncolor|color|\ncompact|compact|b\ndeclare|declare|b\nevent|event|\nface|face|\nframe|frame|\nframeBorder|frameborder|\nhSpace|hspace|\nleftMargin|leftmargin|\nlink|link|\nlongDesc|longdesc|\nlowSrc|lowsrc|\nmarginHeight|marginheight|\nmarginWidth|marginwidth|\nnoResize|noresize|b\nnoHref|nohref|b\nnoShade|noshade|b\nnoWrap|nowrap|b\nobject|object|\nprofile|profile|\nprompt|prompt|\nrev|rev|\nrightMargin|rightmargin|\nrules|rules|\nscheme|scheme|\nscrolling|scrolling|\nstandby|standby|\nsummary|summary|\ntext|text|\ntopMargin|topmargin|\nvalueType|valuetype|\nversion|version|\nvAlign|valign|\nvLink|vlink|\nvSpace|vspace|\nallowTransparency|allowtransparency|\nautoCorrect|autocorrect|\nautoSave|autosave|\ncredentialless|credentialless|b\ndisablePictureInPicture|disablepictureinpicture|b\ndisableRemotePlayback|disableremoteplayback|b\nexportParts|exportparts|c\npart|part|s\nprefix|prefix|\nproperty|property|\nresults|results|\nsecurity|security|\nunselectable|unselectable|\nxLinkActuate|xlink:actuate|\nxLinkArcRole|xlink:arcrole|\nxLinkHref|xlink:href|\nxLinkRole|xlink:role|\nxLinkShow|xlink:show|\nxLinkTitle|xlink:title|\nxLinkType|xlink:type|\nxmlnsXLink|xmlns:xlink|\nxmlns|xmlns|\nxmlBase|xml:base|\nxmlLang|xml:lang|\nxmlSpace|xml:space|");
    c2(Kd, Ld, "ariaActiveDescendant|aria-activedescendant|\nariaAtomic|aria-atomic|\nariaAutoComplete|aria-autocomplete|\nariaBusy|aria-busy|\nariaChecked|aria-checked|\nariaColCount|aria-colcount|\nariaColIndex|aria-colindex|\nariaColSpan|aria-colspan|\nariaControls|aria-controls|s\nariaCurrent|aria-current|\nariaDescribedBy|aria-describedby|s\nariaDetails|aria-details|\nariaDisabled|aria-disabled|\nariaDropEffect|aria-dropeffect|s\nariaErrorMessage|aria-errormessage|\nariaExpanded|aria-expanded|\nariaFlowTo|aria-flowto|s\nariaGrabbed|aria-grabbed|\nariaHasPopup|aria-haspopup|\nariaHidden|aria-hidden|\nariaInvalid|aria-invalid|\nariaKeyShortcuts|aria-keyshortcuts|\nariaLabel|aria-label|\nariaLabelledBy|aria-labelledby|s\nariaLevel|aria-level|\nariaLive|aria-live|\nariaModal|aria-modal|\nariaMultiLine|aria-multiline|\nariaMultiSelectable|aria-multiselectable|\nariaOrientation|aria-orientation|\nariaOwns|aria-owns|s\nariaPlaceholder|aria-placeholder|\nariaPosInSet|aria-posinset|\nariaPressed|aria-pressed|\nariaReadOnly|aria-readonly|\nariaRelevant|aria-relevant|\nariaRequired|aria-required|\nariaRoleDescription|aria-roledescription|s\nariaRowCount|aria-rowcount|\nariaRowIndex|aria-rowindex|\nariaRowSpan|aria-rowspan|\nariaSelected|aria-selected|\nariaSetSize|aria-setsize|\nariaSort|aria-sort|\nariaValueMax|aria-valuemax|\nariaValueMin|aria-valuemin|\nariaValueNow|aria-valuenow|\nariaValueText|aria-valuetext|\nrole|role|\nabout|about|\naccentHeight|accent-height|\naccumulate|accumulate|\nadditive|additive|\nalignmentBaseline|alignment-baseline|\nalphabetic|alphabetic|\namplitude|amplitude|\narabicForm|arabic-form|\nascent|ascent|\nattributeName|attributeName|\nattributeType|attributeType|\nazimuth|azimuth|\nbandwidth|bandwidth|\nbaselineShift|baseline-shift|\nbaseFrequency|baseFrequency|\nbaseProfile|baseProfile|\nbbox|bbox|\nbegin|begin|\nbias|bias|\nby|by|\ncalcMode|calcMode|\ncapHeight|cap-height|\nclassName|class|s\nclip|clip|\nclipPath|clip-path|\nclipPathUnits|clipPathUnits|\nclipRule|clip-rule|\ncolor|color|\ncolorInterpolation|color-interpolation|\ncolorInterpolationFilters|color-interpolation-filters|\ncolorProfile|color-profile|\ncolorRendering|color-rendering|\ncontent|content|\ncontentScriptType|contentScriptType|\ncontentStyleType|contentStyleType|\ncrossOrigin|crossorigin|\ncursor|cursor|\ncx|cx|\ncy|cy|\nd|d|\ndataType|datatype|\ndefaultAction|defaultAction|\ndescent|descent|\ndiffuseConstant|diffuseConstant|\ndirection|direction|\ndisplay|display|\ndur|dur|\ndivisor|divisor|\ndominantBaseline|dominant-baseline|\ndownload|download|b\ndx|dx|\ndy|dy|\nedgeMode|edgeMode|\neditable|editable|\nelevation|elevation|\nenableBackground|enable-background|\nend|end|\nevent|event|\nexponent|exponent|\nexternalResourcesRequired|externalResourcesRequired|\nfill|fill|\nfillOpacity|fill-opacity|\nfillRule|fill-rule|\nfilter|filter|\nfilterRes|filterRes|\nfilterUnits|filterUnits|\nfloodColor|flood-color|\nfloodOpacity|flood-opacity|\nfocusable|focusable|\nfocusHighlight|focusHighlight|\nfontFamily|font-family|\nfontSize|font-size|\nfontSizeAdjust|font-size-adjust|\nfontStretch|font-stretch|\nfontStyle|font-style|\nfontVariant|font-variant|\nfontWeight|font-weight|\nformat|format|\nfr|fr|\nfrom|from|\nfx|fx|\nfy|fy|\ng1|g1|c\ng2|g2|c\nglyphName|glyph-name|c\nglyphOrientationHorizontal|glyph-orientation-horizontal|\nglyphOrientationVertical|glyph-orientation-vertical|\nglyphRef|glyphRef|\ngradientTransform|gradientTransform|\ngradientUnits|gradientUnits|\nhandler|handler|\nhanging|hanging|\nhatchContentUnits|hatchContentUnits|\nhatchUnits|hatchUnits|\nheight|height|\nhref|href|\nhrefLang|hreflang|\nhorizAdvX|horiz-adv-x|\nhorizOriginX|horiz-origin-x|\nhorizOriginY|horiz-origin-y|\nid|id|\nideographic|ideographic|\nimageRendering|image-rendering|\ninitialVisibility|initialVisibility|\nin|in|\nin2|in2|\nintercept|intercept|\nk|k|\nk1|k1|\nk2|k2|\nk3|k3|\nk4|k4|\nkernelMatrix|kernelMatrix|\nkernelUnitLength|kernelUnitLength|\nkeyPoints|keyPoints|\nkeySplines|keySplines|\nkeyTimes|keyTimes|\nkerning|kerning|\nlang|lang|\nlengthAdjust|lengthAdjust|\nletterSpacing|letter-spacing|\nlightingColor|lighting-color|\nlimitingConeAngle|limitingConeAngle|\nlocal|local|\nmarkerEnd|marker-end|\nmarkerMid|marker-mid|\nmarkerStart|marker-start|\nmarkerHeight|markerHeight|\nmarkerUnits|markerUnits|\nmarkerWidth|markerWidth|\nmask|mask|\nmaskContentUnits|maskContentUnits|\nmaskType|mask-type|\nmaskUnits|maskUnits|\nmathematical|mathematical|\nmax|max|\nmedia|media|\nmediaCharacterEncoding|mediaCharacterEncoding|\nmediaContentEncodings|mediaContentEncodings|\nmediaSize|mediaSize|\nmediaTime|mediaTime|\nmethod|method|\nmin|min|\nmode|mode|\nname|name|\nnavDown|nav-down|\nnavDownLeft|nav-down-left|\nnavDownRight|nav-down-right|\nnavLeft|nav-left|\nnavNext|nav-next|\nnavPrev|nav-prev|\nnavRight|nav-right|\nnavUp|nav-up|\nnavUpLeft|nav-up-left|\nnavUpRight|nav-up-right|\nnumOctaves|numOctaves|\nobserver|observer|\noffset|offset|\nonAbort|onabort|\nonActivate|onactivate|\nonAfterPrint|onafterprint|\nonBeforePrint|onbeforeprint|\nonBegin|onbegin|\nonCancel|oncancel|\nonCanPlay|oncanplay|\nonCanPlayThrough|oncanplaythrough|\nonChange|onchange|\nonClick|onclick|\nonClose|onclose|\nonCopy|oncopy|\nonCueChange|oncuechange|\nonCut|oncut|\nonDblClick|ondblclick|\nonDrag|ondrag|\nonDragEnd|ondragend|\nonDragEnter|ondragenter|\nonDragExit|ondragexit|\nonDragLeave|ondragleave|\nonDragOver|ondragover|\nonDragStart|ondragstart|\nonDrop|ondrop|\nonDurationChange|ondurationchange|\nonEmptied|onemptied|\nonEnd|onend|\nonEnded|onended|\nonError|onerror|\nonFocus|onfocus|\nonFocusIn|onfocusin|\nonFocusOut|onfocusout|\nonHashChange|onhashchange|\nonInput|oninput|\nonInvalid|oninvalid|\nonKeyDown|onkeydown|\nonKeyPress|onkeypress|\nonKeyUp|onkeyup|\nonLoad|onload|\nonLoadedData|onloadeddata|\nonLoadedMetadata|onloadedmetadata|\nonLoadStart|onloadstart|\nonMessage|onmessage|\nonMouseDown|onmousedown|\nonMouseEnter|onmouseenter|\nonMouseLeave|onmouseleave|\nonMouseMove|onmousemove|\nonMouseOut|onmouseout|\nonMouseOver|onmouseover|\nonMouseUp|onmouseup|\nonMouseWheel|onmousewheel|\nonOffline|onoffline|\nonOnline|ononline|\nonPageHide|onpagehide|\nonPageShow|onpageshow|\nonPaste|onpaste|\nonPause|onpause|\nonPlay|onplay|\nonPlaying|onplaying|\nonPopState|onpopstate|\nonProgress|onprogress|\nonRateChange|onratechange|\nonRepeat|onrepeat|\nonReset|onreset|\nonResize|onresize|\nonScroll|onscroll|\nonSeeked|onseeked|\nonSeeking|onseeking|\nonSelect|onselect|\nonShow|onshow|\nonStalled|onstalled|\nonStorage|onstorage|\nonSubmit|onsubmit|\nonSuspend|onsuspend|\nonTimeUpdate|ontimeupdate|\nonToggle|ontoggle|\nonUnload|onunload|\nonVolumeChange|onvolumechange|\nonWaiting|onwaiting|\nonZoom|onzoom|\nopacity|opacity|\noperator|operator|\norder|order|\norient|orient|\norientation|orientation|\norigin|origin|\noverflow|overflow|\noverlay|overlay|\noverlinePosition|overline-position|\noverlineThickness|overline-thickness|\npaintOrder|paint-order|\npanose1|panose-1|\npath|path|\npathLength|pathLength|\npatternContentUnits|patternContentUnits|\npatternTransform|patternTransform|\npatternUnits|patternUnits|\nphase|phase|\nping|ping|s\npitch|pitch|\nplaybackOrder|playbackorder|\npointerEvents|pointer-events|\npoints|points|\npointsAtX|pointsAtX|\npointsAtY|pointsAtY|\npointsAtZ|pointsAtZ|\npreserveAlpha|preserveAlpha|\npreserveAspectRatio|preserveAspectRatio|\nprimitiveUnits|primitiveUnits|\npropagate|propagate|\nproperty|property|\nr|r|\nradius|radius|\nreferrerPolicy|referrerpolicy|\nrefX|refX|\nrefY|refY|\nrel|rel|\nrev|rev|\nrenderingIntent|rendering-intent|\nrepeatCount|repeatCount|\nrepeatDur|repeatDur|\nrequiredExtensions|requiredExtensions|\nrequiredFeatures|requiredFeatures|\nrequiredFonts|requiredFonts|\nrequiredFormats|requiredFormats|\nresource|resource|\nrestart|restart|\nresult|result|\nrotate|rotate|\nrx|rx|\nry|ry|\nscale|scale|\nseed|seed|\nshapeRendering|shape-rendering|\nside|side|\nslope|slope|\nsnapshotTime|snapshotTime|\nspecularConstant|specularConstant|\nspecularExponent|specularExponent|\nspreadMethod|spreadMethod|\nspacing|spacing|\nstartOffset|startOffset|\nstdDeviation|stdDeviation|\nstemh|stemh|\nstemv|stemv|\nstitchTiles|stitchTiles|\nstopColor|stop-color|\nstopOpacity|stop-opacity|\nstrikethroughPosition|strikethrough-position|\nstrikethroughThickness|strikethrough-thickness|\nstring|string|\nstroke|stroke|\nstrokeDashArray|stroke-dasharray|\nstrokeDashOffset|stroke-dashoffset|\nstrokeLineCap|stroke-linecap|\nstrokeLineJoin|stroke-linejoin|\nstrokeMiterLimit|stroke-miterlimit|\nstrokeOpacity|stroke-opacity|\nstrokeWidth|stroke-width|\nstyle|style|\nsurfaceScale|surfaceScale|\nsyncBehavior|syncBehavior|\nsyncBehaviorDefault|syncBehaviorDefault|\nsyncMaster|syncMaster|\nsyncTolerance|syncTolerance|\nsyncToleranceDefault|syncToleranceDefault|\nsystemLanguage|systemLanguage|\ntabIndex|tabindex|\ntableValues|tableValues|\ntarget|target|\ntargetX|targetX|\ntargetY|targetY|\ntextAnchor|text-anchor|\ntextDecoration|text-decoration|\ntextRendering|text-rendering|\ntextLength|textLength|\ntimelineBegin|timelinebegin|\ntitle|title|\ntransformBehavior|transformBehavior|\ntype|type|\ntypeOf|typeof|\nto|to|\ntransform|transform|\ntransformOrigin|transform-origin|\nu1|u1|\nu2|u2|\nunderlinePosition|underline-position|\nunderlineThickness|underline-thickness|\nunicode|unicode|\nunicodeBidi|unicode-bidi|\nunicodeRange|unicode-range|\nunitsPerEm|units-per-em|\nvalues|values|\nvAlphabetic|v-alphabetic|\nvMathematical|v-mathematical|\nvectorEffect|vector-effect|\nvHanging|v-hanging|\nvIdeographic|v-ideographic|\nversion|version|\nvertAdvY|vert-adv-y|\nvertOriginX|vert-origin-x|\nvertOriginY|vert-origin-y|\nviewBox|viewBox|\nviewTarget|viewTarget|\nvisibility|visibility|\nwidth|width|\nwidths|widths|\nwordSpacing|word-spacing|\nwritingMode|writing-mode|\nx|x|\nx1|x1|\nx2|x2|\nxChannelSelector|xChannelSelector|\nxHeight|x-height|\ny|y|\ny1|y1|\ny2|y2|\nyChannelSelector|yChannelSelector|\nz|z|\nzoomAndPan|zoomAndPan|\nxLinkActuate|xlink:actuate|\nxLinkArcRole|xlink:arcrole|\nxLinkHref|xlink:href|\nxLinkRole|xlink:role|\nxLinkShow|xlink:show|\nxLinkTitle|xlink:title|\nxLinkType|xlink:type|\nxmlnsXLink|xmlns:xlink|\nxmlns|xmlns|\nxmlBase|xml:base|\nxmlLang|xml:lang|\nxmlSpace|xml:space|");
  };
  let e2 = (h2) => {
    var j = h2.length;
    var q = ij, i = 0, k, F;
    while (i < j) {
      k = h2.charAt(i);
      F = h2.charCodeAt(i);
      q = F >= 65 && F <= 90 ? q + (qj + k.toLowerCase()) : q + k;
      i++;
    }
    return q;
  };
  let f2 = (h2) => {
    var j = h2.length;
    var i = 0, F;
    while (i < j - 1) {
      if (h2.charAt(i) == qj) {
        F = h2.charCodeAt(i + 1);
        if (F >= 97 && F <= Uj) return true;
      }
      i++;
    }
    return false;
  };
  let g2 = (h2) => {
    var j = h2.length;
    var q = ij, i = 0, F;
    while (i < j) i < j - 1 && h2.charAt(i) == qj ? (F = h2.charCodeAt(i + 1), F >= 97 && F <= Uj ? (q = q + h2.charAt(i + 1).toUpperCase(), i = i + 2 | 0) : (q = q + h2.charAt(i), i++)) : (q = q + h2.charAt(i), i++);
    return q;
  };
  return function(O, h2) {
    d2();
    var j = Id;
    var i = Jd;
    "svg" == O && (j = Kd, i = Ld);
    O = h2.toLowerCase();
    return Object.prototype.hasOwnProperty.call(i, O) ? (O = i[O], "string" == typeof O || (O = ij), h2 = j[O], "string" == typeof h2 || (h2 = ij), { property: O, packed: h2 }) : (O.length > 4 && "data" == O.slice(0, 4) && a(h2) ? h2.length > 4 && h2.charAt(4) == qj ? (O = g2(h2.slice(5)), O = O.length > 0 ? "data" + O.charAt(0).toUpperCase() + O.slice(1) : "data", i = h2, h2 = O, O = i) : (O = h2.slice(4), !f2(O) ? (O = e2(O), (0 == O.length || O.charAt(0) != qj) && (O = qj + O), O = "data" + O) : O = h2) : O = h2, { property: h2, packed: O + "|" });
  };
})();
var Te = (T) => {
  var a = T.packed;
  return "string" == typeof a ? a : ij;
};
var yi = (T) => {
  T = Te(T);
  var d2 = 0;
  while (d2 < T.length) {
    if ("|" == T.charAt(d2)) return T.slice(0, d2);
    d2++;
  }
  return T;
};
var Ue = (d2) => {
  var a = Te(d2);
  d2 = 0;
  while (d2 < a.length) {
    if ("|" == a.charAt(d2)) return a.slice(d2 + 1);
    d2++;
  }
  return ij;
};
var fb = (a, k) => {
  var d2 = 0;
  while (d2 < a.length) {
    if (a.charAt(d2) == k) return true;
    d2++;
  }
  return false;
};
var zi;
var Vi;
(function() {
  let b = (f2, a) => {
    var g2 = f2.length;
    var e2 = 0, d2 = 0;
    while (d2 < g2) {
      f2.charAt(d2) == a && (e2 = e2 + 1 | 0);
      d2++;
    }
    return e2;
  };
  let c2 = (E, O) => "html" != E ? false : "border" == O || "bottomMargin" == O || "cols" == O || "height" == O || "high" == O || "hSpace" == O || "leftMargin" == O || "low" == O || "marginHeight" == O || "marginWidth" == O || "maxLength" == O || "minLength" == O || "optimum" == O || "results" == O || "rightMargin" == O || "rows" == O || "rowSpan" == O || "size" == O || "span" == O || "start" == O || "tabIndex" == O || "topMargin" == O || "vSpace" == O || "width" == O;
  let h2 = (E, O) => "svg" != E ? false : "about" == O || "kernelMatrix" == O || "property" == O || "rel" == O || "requiredExtensions" == O || "requiredFeatures" == O || "requiredFonts" == O || "requiredFormats" == O || "rev" == O || "strokeDashArray" == O || "systemLanguage" == O || "typeOf" == O;
  let i = (a) => {
    var e2 = a.length;
    var q = ij, d2 = 0, f2;
    while (d2 < e2) {
      d2 > 0 && (q += " ");
      f2 = a[d2];
      q = "string" == typeof f2 ? q + f2 : q + f2 + "";
      d2++;
    }
    return q;
  };
  let j = (f2) => {
    var q = [];
    var e2 = f2.length;
    var K = ij, d2 = 0, a, F;
    while (d2 <= e2) {
      F = d2 < e2 ? f2.charCodeAt(d2) : 0;
      d2 == e2 || 9 == F || 10 == F || 12 == F || 13 == F || 32 == F ? K.length > 0 && (Array.prototype.push.call(q, K), K = ij) : K = K + f2.charAt(d2);
      d2++;
    }
    return q;
  };
  let k = (f2) => {
    var q = [];
    var e2 = f2.length;
    var K = ij, d2 = 0, a, F, p, g2;
    while (d2 <= e2) {
      if (d2 == e2 || "," == f2.charAt(d2)) {
        a = K.length;
        g2 = 0;
        while (g2 < a) {
          F = K.charCodeAt(g2);
          if (9 == F || 10 == F || 12 == F || 13 == F || 32 == F) {
            g2++;
          } else {
            break;
          }
        }
        while (a > g2) {
          F = K.charCodeAt(a - 1);
          if (9 == F || 10 == F || 12 == F || 13 == F || 32 == F) {
            a--;
          } else {
            break;
          }
        }
        Array.prototype.push.call(q, K.slice(g2, a));
        K = ij;
      } else {
        K = K + f2.charAt(d2);
      }
      d2++;
    }
    return q;
  };
  let l = (E, O, a, d2) => {
    return !("string" == typeof d2) ? d2 : (c2(E, O) || fb(a, "n")) && d2.length > 0 && !Number.isNaN(E = Number(d2)) ? E : (fb(a, "b") || fb(a, "o")) && (0 == d2.length || d2.toLowerCase() == O.toLowerCase()) ? true : d2;
  };
  let m = (f2) => {
    return f2 == null ? false : "boolean" == typeof f2 ? f2 : "string" == typeof f2 ? f2.length > 0 : "number" == typeof f2 ? Number.isNaN(f2) ? false : !!f2 : !!f2;
  };
  let n = (a) => {
    var d2 = a.quote;
    return "string" == typeof d2 ? d2 : '"';
  };
  let o = (a) => {
    var d2 = a.alternative;
    return "string" == typeof d2 ? d2 : "'";
  };
  zi = function(E, p, O, U) {
    if (U == null) return;
    var T = td(E, O);
    O = T.property;
    "string" == typeof O || (O = ij);
    var q = Ue(T);
    "string" == typeof U && (U = h2(E, O) ? j(i(k(U))) : fb(q, "s") ? j(U) : fb(q, "c") ? k(U) : l(E, O, q, U));
    if (Array.isArray(U)) {
      T = [];
      var s = U.length;
      var r = 0;
      while (r < s) {
        Array.prototype.push.call(T, l(E, O, q, U[r]));
        r++;
      }
    } else {
      T = U;
    }
    if ("className" == O && Array.isArray(p.className)) {
      E = p.className;
      if (Array.isArray(T)) {
        q = T.length;
        U = 0;
        while (U < q) {
          Array.prototype.push.call(E, T[U]);
          U++;
        }
      } else {
        Array.prototype.push.call(E, T);
      }
    } else {
      E = T;
    }
    p[O] = E;
  };
  Vi = function(p, q, r) {
    var t = p.settings;
    var E = _e(p);
    var s = t.allowParseErrors && "html" == E;
    var v = !!t.allowDangerousCharacters;
    q = td(E, q);
    E = yi(q);
    var u = Ue(q);
    q = fb(u, "b");
    var w = fb(u, "o");
    var x = fb(u, "c");
    w && "string" == typeof r && (r == E || r == ij) && (r = true);
    q || w ? (q = "string" == typeof r, q = !q || q && (r == E || r == ij)) : q = false;
    q && (r = m(r));
    if (r == null) return ij;
    q = "boolean" == typeof r;
    if (q && !r) return ij;
    if ("number" == typeof r && Number.isNaN(r)) return ij;
    var K = Li(s, v);
    u = Ka(E, K);
    if (q && r) return u;
    if (Array.isArray(r)) {
      var y = x ? t.tightCommaSeparatedLists ? "," : ", " : " ", A, z;
      A = Ab(r);
      q = ij;
      E = false;
      w = 0;
      while (w < A) {
        x = r[w];
        z = x == null;
        z || (E && (q = q + y), q = q + Aa(x), E = true);
        w++;
      }
    } else {
      q = Aa(r);
    }
    return t.collapseEmptyAttributes && 0 == q.length ? u : (r = n(p), t.preferUnquoted ? (E = Ka(q, Mi(s, v)), w = E == q) : (E = ij, w = false), w || (!t.quoteSmart || (p = o(p), b(q, r) > b(q, p) && (r = p)), p = Oi(s, v), "'" == r && (p = Ni(s, v)), E = r + Ka(q, p) + r), 0 == E.length ? u : u + "=" + E);
  };
})();
var Ca = (f2) => {
  return "string" == typeof f2 ? f2 : f2 == null ? ij : f2 + "";
};
var Kc = (l, a, b) => {
  if (!("sourceCodeLocation" in a)) return;
  var L = a.sourceCodeLocation;
  if (L == null) return;
  if (!l.file) return;
  a = Ai(l, b, L);
  L = a == null;
  L || (l.location = true, b.position = a);
};
var Ai;
var Bi;
(function() {
  let b = (E, A, a, y) => {
    var e2 = {};
    var d2 = a == null;
    if (!d2) for (d2 in a) zi(E, e2, d2, a[d2]);
    (y == null || !Array.isArray(y)) && (y = []);
    return { type: "element", tagName: A, properties: e2, children: y };
  };
  let c2 = (f2) => {
    return f2 == null ? 0 : +f2 | 0;
  };
  let m = (l) => {
    var E = l.space;
    return "string" == typeof E ? E : "html";
  };
  let n = (a, d2, x) => {
    a = c2(a);
    var e2 = c2(d2);
    return 0 == a || 0 == e2 ? void 0 : { line: a, column: e2, offset: c2(x) };
  };
  let o = (L) => {
    if (L == null) return;
    var a = L.startLine;
    var e2 = L.startCol;
    a = n(a, e2, L.startOffset);
    var d2 = L.endLine;
    var f2 = L.endCol;
    d2 = n(d2, f2, L.endOffset);
    return a === void 0 && d2 === void 0 ? void 0 : { start: a, end: d2 };
  };
  Ai = function(l, j, L) {
    var U = o(L);
    if ("element" != Ca(j.type)) return U;
    var D = j.children;
    if (!(U == null) && !L.endTag) {
      var h2;
      Array.isArray(D) && D.length > 0 && (h2 = D[D.length - 1].position, D = h2 == null, D || (D = h2.end, h2 = D == null, h2 || (U.end = Object.assign({}, D))));
    }
    if (l.verbose) {
      h2 = {};
      D = L.attrs;
      var E = D == null, O;
      if (!E && "object" == typeof D) {
        E = m(l);
        for (l in D) {
          O = Ca(td(E, l).property);
          h2[O] = o(D[l]);
        }
      }
      l = { opening: o(L.startTag), properties: h2 };
      D = L.endTag;
      !D || (l.closing = o(D));
      j.data = { position: l };
    }
    return U;
  };
  Bi = function(l, j) {
    var h2 = m(l);
    Ca(j.namespaceURI) == dj ? l.space = "svg" : l.space = "html";
    var f2 = {};
    var D = j.attrs;
    if (Array.isArray(D)) {
      var i = Object.prototype;
      var e2 = D.length;
      var d2 = 0, a, g2, u;
      while (d2 < e2) {
        a = D[d2];
        g2 = Ca(a.prefix);
        u = Ca(a.name);
        g2.length > 0 && (u = g2 + ":" + u);
        Lc.call(i, u) || (f2[u] = a.value);
        d2++;
      }
    }
    u = m(l);
    D = Ca(j.tagName);
    u = b(u, D, f2, Ve(l, j.childNodes));
    Kc(l, j, u);
    "template" == Ca(u.tagName) && (d2 = Gb.one(l, j.content), D = j.sourceCodeLocation, j = D == null, !j && l.file && (j = o(D.startTag), a = o(D.endTag), D = j == null, !D && !(a == null) && (D = j.end, d2.position = { start: D, end: a.start })), u.content = d2);
    l.space = h2;
    return u;
  };
})();
var Ve = (l, a) => {
  var b = [];
  if (!Array.isArray(a)) return b;
  var e2 = a.length;
  var d2 = 0;
  while (d2 < e2) {
    Array.prototype.push.call(b, Gb.one(l, a[d2]));
    d2++;
  }
  return b;
};
var We = /* @__PURE__ */ (function() {
  let a = (c2, e2) => {
    var h2 = c2.length;
    e2 < 0 && (e2 = 0);
    e2 > h2 && (e2 = h2);
    var g2 = 0, f2 = 1, d2 = 0, F, i;
    while (d2 < e2) {
      F = c2.charCodeAt(d2);
      13 == F ? (F = d2 + 1, F < h2 && 10 == c2.charCodeAt(F) && (F = d2 + 2 | 0), F <= e2 && (g2 = F, f2++), d2 = F) : 10 == F ? (d2 += 1, d2 <= e2 && (g2 = d2, f2++)) : d2 += 1;
    }
    return { line: f2, column: (e2 - g2 | 0) + 1 | 0, offset: e2 };
  };
  let b = (z) => {
    if ("string" == typeof z) return z;
    if (z == null) return ij;
    var c2 = z.toString;
    if ("function" == typeof c2) {
      z = z.toString();
      return "string" == typeof z ? z : z + "";
    }
    return z + "";
  };
  return function(l, j) {
    var U = Ca(j.nodeName);
    if ("#comment" == U) return U = { type: "comment", value: Ca(j.data) }, Kc(l, j, U), U;
    if ("#document" == U || U == rj) {
      "mode" in j ? (U = Ca(j.mode), U = "quirks" == U || U == zj) : U = false;
      U = { type: "root", children: Ve(l, j.childNodes), data: { quirksMode: U } };
      if (l.file && !!l.location) {
        j = b(l.file);
        var c2 = a(j, 0);
        U.position = { start: c2, end: a(j, j.length) };
      }
      return U;
    }
    return U == pj ? (U = { type: "doctype" }, Kc(l, j, U), U) : U == Cj ? (U = { type: "text", value: Ca(j.value) }, Kc(l, j, U), U) : Gb.element(l, j);
  };
})();
var Xe = (f2) => {
  return f2 == null ? "1" : "number" != typeof f2 ? "1" : !f2 ? "1" : f2 + "";
};
var ud = (a) => {
  if (a == null || "object" != typeof a) return "1:1";
  var b = Xe(a.line) + ":";
  return b + Xe(a.column);
};
var Ye = (f2) => {
  if (f2 == null || "object" != typeof f2) return ij;
  if ("position" in f2 || "type" in f2) return Ye(f2.position);
  if ("start" in f2 || "end" in f2) {
    var a = ud(f2.start) + qj;
    return a + ud(f2.end);
  }
  return "line" in f2 || "column" in f2 ? ud(f2) : ij;
};
var Ci = (a, b, c2) => {
  var f2 = Error;
  var d2 = new f2(a);
  var e2 = !(b == null) && "start" in b ? b.start : b;
  var u = Ye(b);
  0 == u.length && (u = "1:1");
  var l = Object;
  l.defineProperty(d2, "stack", { enumerable: false, configurable: true, writable: true, value: ij });
  var n = Object;
  n.defineProperty(d2, "message", { enumerable: true, configurable: true, writable: true, value: a });
  d2.name = u;
  d2.reason = a;
  d2.ruleId = c2;
  d2.source = "hast-util-from-html";
  d2.place = b;
  d2.file = ij;
  a = e2 == null;
  a || (d2.line = e2.line, d2.column = e2.column);
  return d2;
};
var Di = (f2) => {
  var e2 = f2.length;
  var q = ij, d2 = 0, a;
  while (d2 < e2) d2 + 1 < e2 && f2.charAt(d2) == qj ? (q = q + f2.charAt(d2 + 1).toUpperCase(), d2 = d2 + 2 | 0) : (q = q + f2.charAt(d2), d2++);
  return q;
};
var Ei = (a) => a == Ij ? "` ` `" : a;
var Fi = (e2) => {
  if (e2 <= 0) return "0";
  var q = ij;
  while (e2 > 0) {
    q = Hj.charAt(e2 % 16) + q;
    e2 = e2 / 16 | 0;
  }
  return q;
};
var vd = (f2, H, d2) => {
  var e2 = f2.length;
  var q = d2.startOffset;
  d2 = q == null;
  var a = !d2 ? +q | 0 : 0;
  q = ij;
  d2 = 0;
  while (d2 < e2) {
    if (d2 + 1 < e2 && "%" == f2.charAt(d2) && "x" == f2.charAt(d2 + 1)) {
      var V;
      V = a >= 0 && a < H.length ? H.charCodeAt(a) : 0;
      q = q + ("0x" + Fi(V));
      d2 = d2 + 2 | 0;
    } else {
      if (d2 + 1 < e2 && "%" == f2.charAt(d2) && "c" == f2.charAt(d2 + 1)) {
        V = d2 + 2 | 0;
        var b, c2, F, g2, h2;
        if (V < e2 && ("+" == f2.charAt(V) || f2.charAt(V) == qj)) {
          c2 = f2.charAt(V);
          b = d2 + 3 | 0;
          V = 0;
          h2 = false;
          while (b < e2) {
            F = f2.charCodeAt(b);
            if (F >= 48 && F <= 57) {
              V = (V * 10 | 0) + (F - 48) | 0;
              b++;
            } else {
              break;
            }
            h2 = true;
          }
          h2 ? (c2 == qj && (V = 0 - V | 0), d2 = b) : (d2 = d2 + 2 | 0, V = 0);
        } else {
          d2 = d2 + 2 | 0;
          V = 0;
        }
        V = a + V | 0;
        V = V >= 0 && V < H.length ? H.charAt(V) : ij;
        q = q + Ei(V);
      } else {
        q = q + f2.charAt(d2);
        d2++;
      }
    }
  }
  return q;
};
var Gi = (t, u) => {
  u = t[u];
  return u == null ? 1 : "number" == typeof u ? +u | 0 : u ? 1 : 0;
};
var Hi = (a) => 2 == a ? true : 1 == a ? false : void 0;
var Ii = (G, H, t, a) => {
  var p = G.code;
  "string" == typeof p || (p = ij);
  var u = Di(p);
  var b = Gi(t, u);
  if (0 == b) return;
  u = wf[u];
  if (u == null) return;
  t = vd(ij, H, G);
  var c2 = u.reason;
  "string" == typeof c2 && (t = vd(c2, H, G));
  c2 = G.startLine;
  var d2 = G.startCol;
  c2 = { line: c2, column: d2, offset: G.startOffset };
  d2 = G.endLine;
  var e2 = G.endCol;
  t = Ci(t, { start: c2, end: { line: d2, column: e2, offset: G.endOffset } }, p);
  t.fatal = Hi(b);
  b = u.description;
  "string" == typeof b && (t.note = vd(b, H, G));
  false === u.url ? t.url = void 0 : t.url = "https://html.spec.whatwg.org/multipage/parsing.html#parse-error-" + p;
  a(t);
};
var wd = (a, b) => {
  if (b == null || "object" != typeof b) return;
  for (var c2 in b) a[c2] = b[c2];
};
var Ki = (e2) => {
  if (e2 <= 0) return "0";
  var q = ij;
  while (e2 > 0) {
    q = Hj.charAt(e2 % 16) + q;
    e2 = e2 / 16 | 0;
  }
  return q;
};
var Ka = (f2, a) => {
  var e2 = f2.length;
  var q = ij, d2 = 0, k;
  while (d2 < e2) {
    k = f2.charAt(d2);
    xi(k, a) ? (q += "&#x", q = q + Ki(k.charCodeAt(0)) + ";") : q = q + k;
    d2++;
  }
  return q;
};
var Li = (a, b) => {
  var d2 = Ba(0);
  var c2 = Ba(9);
  c2 = c2 + Ba(10);
  c2 = c2 + Ba(12);
  c2 = c2 + Ba(13) + " ";
  return a ? b ? c2 + "&/=>" : c2 + "\"&'/=>`" : b ? d2 + c2 + `"&'/<=>` : d2 + c2 + "\"&'/<=>`";
};
var Mi = (a, b) => {
  var d2 = Ba(0);
  var c2 = Ba(9);
  var e2 = Ba(10);
  c2 = c2 + e2;
  var f2 = Ba(12);
  c2 = c2 + f2;
  var g2 = Ba(13);
  c2 = c2 + g2 + " ";
  return a && b ? c2 + "&>" : d2 + c2 + "\"&'<=>`";
};
var Ni = (a, b) => {
  var c2 = Ba(0);
  return a ? b ? "&'" : Gj : b ? c2 + "&'" : c2 + Gj;
};
var Oi = (a, b) => {
  var c2 = Ba(0);
  return a ? b ? '"&' : Gj : b ? c2 + '"&' : c2 + Gj;
};
var Pi = (f2) => {
  var b = f2.length;
  var q = ij, d2 = 0, a, c2;
  while (d2 < b) {
    a = f2.slice(d2);
    0 == d2 && a.length > 0 && ">" == a.charAt(0) ? (q = q + Ka(">", "<>"), d2++) : 0 == d2 && a.length >= 2 && "->" == a.slice(0, 2) ? (q = q + Ka("->", "<>"), d2 = d2 + 2 | 0) : a.length >= 4 && "<!--" == a.slice(0, 4) ? (q = q + Ka("<!--", "<>"), d2 = d2 + 4 | 0) : a.length >= 4 && "--!>" == a.slice(0, 4) ? (q = q + Ka("--!>", "<>"), d2 = d2 + 4 | 0) : a.length >= 3 && "-->" == a.slice(0, 3) ? (q = q + Ka("-->", "<>"), d2 = d2 + 3 | 0) : "<!-" == a ? (q = q + Ka("<!-", "<>"), d2 = b) : (q = q + a.charAt(0), d2++);
  }
  return q;
};
var ac;
var Ze;
(function() {
  let a = (f2) => {
    var e2 = f2.length;
    var d2 = 0, F, c2;
    while (d2 < e2) {
      F = f2.charCodeAt(d2);
      if (9 != F && 10 != F && 12 != F && 13 != F && 32 != F) return false;
      d2++;
    }
    return true;
  };
  let b = (j) => {
    return "string" == typeof j ? a(j) : j == null || "object" != typeof j ? false : "text" == wa(j) ? a(Aa(j.value)) : false;
  };
  ac = function(x, o, c2, d2) {
    var y = Bb(x);
    var e2 = Ab(y);
    x = o + c2 | 0;
    while (x >= 0 && x < e2) {
      var v = y[x];
      if (d2 || !b(v)) return x;
      x = x + c2 | 0;
    }
    return -1;
  };
  Ze = function(j) {
    if (j == null) return false;
    if ("text" != wa(j)) return false;
    var f2 = j.value;
    "string" == typeof f2 || (f2 = ij);
    return 0 == f2.length ? false : b(f2.charAt(0));
  };
})();
var pb;
var xd;
var Ti;
var Ui;
var xa;
(function() {
  let a = (b, w) => b == null ? false : "element" == wa(b) && Ya(b) == w;
  let c2 = (v) => !a(v, "address") && !a(v, "article") && !a(v, "aside") && !a(v, "blockquote") && !a(v, "details") && !a(v, "div") && !a(v, "dl") && !a(v, "fieldset") && !a(v, "figcaption") && !a(v, "figure") && !a(v, "footer") && !a(v, "form") ? !a(v, "h1") && !a(v, "h2") && !a(v, "h3") && !a(v, "h4") && !a(v, "h5") && !a(v, "h6") && !a(v, "header") && !a(v, "hgroup") && !a(v, "hr") && !a(v, "main") && !a(v, "menu") && !a(v, "nav") && !a(v, "ol") && !a(v, "p") && !a(v, "pre") && !a(v, "section") && !a(v, "table") && !a(v, "ul") ? false : true : true;
  let d2 = (b) => {
    if (b == null) return false;
    if ("element" != wa(b)) return false;
    var w = Ya(b);
    return "a" == w || "audio" == w || "del" == w || "ins" == w || "map" == w || "noscript" == w || "video" == w;
  };
  let e2 = (v, b) => {
    v = xa(b, v);
    var n = v == null;
    return !n ? "element" == wa(v) && c2(v) : b == null ? true : !d2(b);
  };
  let f2 = (v, b) => {
    v = xa(b, v);
    return v == null ? true : a(v, "li");
  };
  let g2 = (v, b) => {
    v = xa(b, v);
    return v == null ? true : qb(v, "dt", "dd");
  };
  let h2 = (v, b) => {
    v = xa(b, v);
    return v == null ? true : qb(v, "rp", "rt");
  };
  let i = (v, b) => {
    v = xa(b, v);
    return v == null ? true : a(v, "optgroup");
  };
  let j = (v, b) => {
    v = xa(b, v);
    return v == null ? true : qb(v, "option", "optgroup");
  };
  let k = (v, b) => {
    v = xa(b, v);
    return v == null ? true : qb(v, "tbody", "tfoot");
  };
  let l = (v, b) => {
    v = xa(b, v);
    return v == null ? true : a(v, "tr");
  };
  let m = (v, b) => {
    v = xa(b, v);
    return v == null ? true : qb(v, "td", "th");
  };
  pb = function(n, x, o, p) {
    x = ac(n, x, o, p);
    return x < 0 ? void 0 : Bb(n)[x];
  };
  xd = function(w, o, n) {
    w = Ya(w);
    return "body" == w ? !bc(xa(n, o)) : "caption" == w || "colgroup" == w || "head" == w ? Qi(o, n) : "dd" == w ? g2(o, n) : "dt" == w ? qb(xa(n, o), "dt", "dd") : "html" == w ? !bc(xa(n, o)) : "li" == w ? f2(o, n) : "optgroup" == w ? i(o, n) : "option" == w ? j(o, n) : "p" == w ? e2(o, n) : "rp" == w || "rt" == w ? h2(o, n) : "tbody" == w ? k(o, n) : "td" == w || "th" == w ? m(o, n) : "tfoot" == w ? ac(n, o, 1, false) < 0 : "thead" == w ? qb(xa(n, o), "tbody", "tfoot") : "tr" == w ? l(o, n) : false;
  };
  Ti = function(n, o, p) {
    var q = pb(p, o, -1, false);
    var r = pb(n, -1, 1, true);
    n = p == null;
    if (!n) {
      n = q == null;
      if (!n && a(q, "colgroup") && xd(q, ac(p, o, -1, false), p)) return false;
    }
    return a(r, "col");
  };
  Ui = function(n, o, p) {
    var q = pb(p, o, -1, false);
    var r = pb(n, -1, 1, false);
    n = p == null;
    if (!n) {
      n = q == null;
      if (!n && (a(q, "thead") || a(q, "tbody")) && xd(q, ac(p, o, -1, false), p)) return false;
    }
    return a(r, "tr");
  };
  xa = function(n, x) {
    x = ac(n, x, 1, false);
    return x < 0 ? void 0 : Bb(n)[x];
  };
})();
var bc = (j) => j == null ? false : "comment" == wa(j);
var qb = (j, a, b) => {
  if (j == null) return false;
  return "element" != wa(j) ? false : (j = Ya(j), j = j == a || j == b, j);
};
var Qi = (v, m) => {
  v = pb(m, v, 1, true);
  return v == null ? true : bc(v) ? false : "text" == wa(v) && Ze(v) ? false : true;
};
var Ri = (j) => {
  var y = Bb(j);
  var e2 = Ab(y);
  var j = false, a = false, d2 = 0, w;
  while (d2 < e2) {
    w = y[d2];
    if ("element" == wa(w)) {
      w = Ya(w);
      if ("base" == w) {
        if (j) return false;
        j = true;
      }
      if ("title" == w) {
        if (a) return false;
        a = true;
      }
    }
    d2++;
  }
  return 0 == e2 ? true : "element" == wa(y[0]);
};
var Si = (j) => {
  j = pb(j, -1, 1, true);
  var w;
  if (j == null) return true;
  if (bc(j)) return false;
  if ("text" == wa(j) && Ze(j)) return false;
  if ("element" == wa(j)) {
    w = Ya(j);
    if ("meta" == w || "link" == w || "script" == w || "style" == w || "template" == w) return false;
  }
  return true;
};
var _e = (l) => {
  var a = l.schema;
  return "string" == typeof a ? a : "html";
};
var Wi = (t) => {
  var a = t.characterReferences;
  return a == null || "object" != typeof a ? false : !!a.useNamedReferences;
};
var yd;
var Xi;
(function() {
  let c2 = (a) => "area" == a || "base" == a || "basefont" == a || "bgsound" == a || "br" == a || "col" == a || "command" == a || "embed" == a || "frame" == a || "hr" == a || "image" == a || "img" == a || "input" == a || "keygen" == a || "link" == a || "meta" == a || "param" == a || "source" == a || "track" == a || "wbr" == a;
  let d2 = (a, b) => {
    if (a == null || !Array.isArray(a)) return c2(b);
    var e2 = Ab(a);
    var f2 = 0;
    while (f2 < e2) {
      if (Aa(a[f2]) == b) return true;
      f2++;
    }
    return false;
  };
  let p = (a) => {
    throw new Error(a);
  };
  let q = (j, o, m) => {
    var b = Ya(j);
    return "body" == b ? Si(j) : "colgroup" == b ? Ti(j, o, m) : "head" == b ? Ri(j) : "html" == b ? !bc(pb(j, -1, 1, false)) : "tbody" == b ? Ui(j, o, m) : false;
  };
  let r = (l, a) => {
    if (a == null || "object" != typeof a) return ij;
    var j = !!l.settings.tightAttributes;
    var e2 = ij, g2 = true, h2, f2, i;
    for (h2 in a) {
      f2 = a[h2];
      f2 == null || (h2 = Vi(l, h2, f2), h2.length > 0 && (g2 || (g2 = j && e2.length > 0 ? e2.charAt(e2.length - 1) : ij, (!j || '"' != g2 && "'" != g2) && (e2 += " ")), e2 = e2 + h2, g2 = false));
    }
    return e2;
  };
  let s = (f2) => {
    var e2 = f2.length;
    var a = ij, b = 0, k;
    while (b < e2) {
      k = f2.charAt(b);
      "&" == k ? a = a + "&amp;" : "<" == k ? a = a + "&lt;" : a = a + k;
      b++;
    }
    return a;
  };
  let t = (j, m, l) => {
    var a = j.value;
    var f2 = Aa(a);
    j = m == null;
    if (!j && "element" == wa(m)) {
      j = Ya(m);
      if ("script" == j || "style" == j) return f2;
    }
    return Wi(l.settings) ? s(f2) : Ka(f2, "<&");
  };
  let u = (j, l) => {
    var f2 = Aa(j.value);
    return l.settings.bogusComments ? "<?" + Ka(f2, ">") + ">" : "<!--" + Pi(f2) + "-->";
  };
  let v = (l) => {
    var a = l.settings;
    l = a.upperDoctype ? "DOCTYPE" : "doctype";
    a = a.tightDoctype ? ij : " ";
    return "<!" + l + a + "html>";
  };
  let w = (a) => {
    a == null && (a = {});
    var b = { omitOptionalTags: qa(a.omitOptionalTags), allowParseErrors: qa(a.allowParseErrors), allowDangerousCharacters: qa(a.allowDangerousCharacters), quoteSmart: qa(a.quoteSmart), preferUnquoted: qa(a.preferUnquoted), tightAttributes: qa(a.tightAttributes), upperDoctype: qa(a.upperDoctype), tightDoctype: qa(a.tightDoctype), bogusComments: qa(a.bogusComments), tightCommaSeparatedLists: qa(a.tightCommaSeparatedLists), tightSelfClosing: qa(a.tightSelfClosing), collapseEmptyAttributes: qa(a.collapseEmptyAttributes), allowDangerousHtml: qa(a.allowDangerousHtml), characterReferences: a.characterReferences, closeSelfClosing: qa(a.closeSelfClosing), closeEmptyElements: qa(a.closeEmptyElements), voids: a.voids };
    return b;
  };
  yd = function(a, o, b, n) {
    (a == null || "object" != typeof a || Array.isArray(a)) && p(Dj + Aa(a) + Ij);
    var x = a.type;
    var z = "string" == typeof x;
    z || p(Dj + Aa(a) + Ij);
    z || (x = ij);
    if ("text" == x) return t(a, b, n);
    if ("comment" == x) return u(a, n);
    if ("doctype" == x) return v(n);
    if ("raw" == x) {
      return n.settings.allowDangerousHtml ? Aa(a.value) : t(a, b, n);
    }
    if ("root" == x) {
      x = Bb(a);
      z = Ab(x);
      b = ij;
      o = 0;
      while (o < z) {
        b = b + yd(x[o], o, a, n);
        o++;
      }
      return b;
    }
    if ("element" == x) {
      var A = n.settings;
      x = _e(n);
      var B = Ya(a);
      var E = "svg" != x && !!A.omitOptionalTags, C, D, G, y, H, F;
      C = "svg" == x ? !!A.closeEmptyElements : d2(A.voids, B.toLowerCase());
      "html" == x && "svg" == B && (n.schema = "svg");
      var qa2 = a.properties;
      z = r(n, qa2);
      G = "html" == x && "template" == B ? a.content : a;
      y = Bb(G);
      H = Ab(y);
      D = ij;
      F = 0;
      while (F < H) {
        D = D + yd(y[F], F, G, n);
        F++;
      }
      n.schema = x;
      D.length > 0 && (C = false);
      !(0 == z.length && E && q(a, o, b)) ? (n = "<" + B, z.length > 0 && (n = n + " " + z), C && ("svg" == x || A.closeSelfClosing) && (x = z.length > 0 ? z.charAt(z.length - 1) : ij, (A.tightSelfClosing ? "/" == x || x.length > 0 && '"' != x && "'" != x : true) && (n += " "), n += "/"), n += ">") : n = ij;
      n = n + D;
      C || !(E && xd(a, o, b)) && (n = n + Bj + B + ">");
      return n;
    }
    p("Cannot compile unknown node `" + x + Ij);
    return ij;
  };
  Xi = function(a, b) {
    b == null && (b = {});
    var e2 = b.quote;
    var l = e2 == null, f2, E;
    !l ? "string" == typeof e2 || (e2 = Aa(e2)) : e2 = '"';
    '"' != e2 && "'" != e2 && p("Invalid quote `" + e2 + "`, expected `'` or `\"`");
    f2 = "'" == e2 ? '"' : "'";
    E = "svg" == Aa(b.space) ? "svg" : "html";
    l = { settings: w(b), schema: E, quote: e2, alternative: f2 };
    Array.isArray(a) && (a = { type: "root", children: a });
    return yd(a, -1, void 0, l);
  };
})();
var $e = (a, b) => {
  if (b == null || "object" != typeof b) return;
  for (var c2 in b) a[c2] = b[c2];
};
var Yi = (g2, M) => {
  var t = {};
  var a = g2 == null;
  a || (a = g2.data, "function" == typeof a && $e(t, g2.data("settings")));
  $e(t, M);
  return t;
};
var $ = (a, b) => {
  let r = b.tagName + "";
  r = Ma(r, bj, b.attrs);
  Qb(a, r, b.location);
  let c2 = a.openElements;
  wb(c2, r, +b.tagID | 0);
};
var ea = (a) => {
  var R = a.handler.onParseError;
  var b;
  if (R == null) return;
  R.call(a.handler, nc(a.preprocessor, "unexpected-null-character", 0));
};
var ra = (a) => {
  var R = a.handler.onParseError;
  var b;
  if (R == null) return;
  R.call(a.handler, nc(a.preprocessor, "eof-in-doctype", 0));
};
var wa = (j) => {
  var f2 = j.type;
  return "string" == typeof f2 ? f2 : ij;
};
var Sa = (a) => {
  da(a, 0, "<");
};
var Ta = (a) => {
  da(a, 0, hj);
};
var Ya = (j) => {
  var f2 = j.tagName;
  return "string" == typeof f2 ? f2 : ij;
};
var Y = JSON.parse("null");
var Lc = Object.prototype.hasOwnProperty;
var af = (0, function() {
  var o = Pd(arguments);
  var p = Array.prototype.pop.call(o);
  "function" == typeof p || ib("Expected function as last argument, not " + p);
  var m = { middlewareIndex: -1, values: o, fns: this.fns, callback: p };
  var a;
  a = function() {
    var Bn = m.fns;
    var En = +m.middlewareIndex + 1;
    m.middlewareIndex = En;
    var Dn = void 0;
    En = En | 0;
    En < Bn.length && (Dn = Bn[En]);
    En = void 0;
    Bn = [];
    var Gn = arguments.length;
    if (Gn > 0) {
      En = arguments[0];
      var Fn = 1, Cn, Oo, No;
      while (Fn < Gn) {
        Array.prototype.push.call(Bn, arguments[Fn]);
        Fn++;
      }
    }
    if (En) {
      m.callback(En);
      return;
    }
    Fn = m.values;
    Gn = Fn.length;
    Cn = -1;
    for (; ++Cn < Gn; ) {
      En = void 0;
      Cn < Bn.length && (En = Bn[Cn]);
      En == null && Va(Bn, Cn, Fn[Cn]);
    }
    m.values = Bn;
    if ("function" == typeof Dn) {
      Cn = a;
      No = { called: false };
      Cn = /* @__PURE__ */ ((a2) => function() {
        if (No.called) return;
        No.called = true;
        a2.apply(void 0, arguments);
      })(Cn);
      En = function(f2) {
        let i = [];
        Array.prototype.push.call(i, Y);
        Array.prototype.push.call(i, f2);
        Cn.apply(void 0, i);
      };
      (function() {
        var e2 = Pd(arguments);
        var d2 = Dn.length;
        d2 = d2 > e2.length;
        d2 && Array.prototype.push.call(e2, Cn);
        var R;
        try {
          R = Dn.apply(this, e2);
        } catch (e3) {
          if (d2 && No.called) throw e3;
          var S = [];
          Array.prototype.push.call(S, e3);
          Cn.apply(void 0, S);
          return;
        }
        if (!d2) {
          var g2;
          R && !!R.then && "function" == typeof R.then ? R.then(En, Cn) : xf(R) ? (g2 = [], Array.prototype.push.call(g2, R), Cn.apply(void 0, g2)) : En(R);
        }
      }).apply(void 0, Bn);
    } else {
      Oo = [];
      Array.prototype.push.call(Oo, Y);
      Dn = Bn.length;
      Cn = 0;
      while (Cn < Dn) {
        Array.prototype.push.call(Oo, Bn[Cn]);
        Cn++;
      }
      m.callback.apply(void 0, Oo);
    }
  };
  p = [];
  Array.prototype.push.call(p, Y);
  var w = o.length;
  var b = 0;
  while (b < w) {
    Array.prototype.push.call(p, o[b]);
    b++;
  }
  a.apply(void 0, p);
});
var bf = (0, function(a) {
  "function" == typeof a || ib("Expected `middelware` to be a function, not " + a);
  Array.prototype.push.call(this.fns, a);
  return this;
});
var Cb = (0, function(f2) {
  this.data = {};
  this.history = [];
  this.messages = [];
  this.cwd = ij;
  if (!f2) return this;
  if ("string" == typeof f2 || Qd(f2)) return this.value = f2, this;
  if ("object" == typeof f2) for (var a in f2) this[a] = f2[a];
  return this;
});
Cb.prototype.message = function() {
  var b = void 0;
  arguments.length > 0 && (b = arguments[0]);
  var a = new Error(b + "");
  a.fatal = false;
  a.reason = b + "";
  Array.prototype.push.call(this.messages, a);
  return a;
};
Cb.prototype.toString = function(f2) {
  f2 = this.value;
  return f2 === void 0 ? ij : "string" == typeof f2 ? f2 : f2 + "";
};
Cb.prototype.fail = function() {
  let a = this.message.apply(this, arguments);
  a.fatal = true;
  throw a;
};
Cb.prototype.info = function() {
  let a = this.message.apply(this, arguments);
  a.fatal = void 0;
  return a;
};
var Ad = void 0;
var zd = { add: function(N, S, f2) {
  Af(N, S, f2);
} };
var cf = (0, function() {
  Rc("use", this.frozen);
  var N = this.attachers;
  var S = this.namespace;
  var f2 = void 0;
  arguments.length > 0 && (f2 = arguments[0]);
  if (f2 == null) return this;
  if ("function" == typeof f2) return Uc(N, f2, fc(arguments)), this;
  if ("object" == typeof f2) return Array.isArray(f2) ? Vd(N, S, f2) : Wd(N, S, f2), this;
  var g2 = TypeError;
  throw new g2(Aj + f2 + Ij);
});
var df = (0, function(z) {
  this.freeze();
  z = ic(z);
  let a = Sc(this);
  Pc("parse", a);
  return a(z + "", z);
});
var ef = (0, function(b, m, o) {
  Td(b);
  var Ym = this.freeze;
  this.freeze();
  !o && "function" == typeof m && (o = m, m = void 0);
  var w = this.transformers;
  var p = function(Cn, Dn) {
    let Mn = ic(m);
    w.run(b, Mn, function(G, e2, f2) {
      var x = !e2 ? b : e2;
      if (G) {
        Dn(G);
        return;
      }
      if (Cn) {
        Cn(x);
        return;
      }
      o(void 0, x, f2);
    });
  };
  if (o) {
    p(void 0, o);
    return;
  }
  return new Promise(p);
});
var ff = (0, function(b, m) {
  let o = { complete: false, result: void 0 };
  this.run(b, m, function(G, a, b2) {
    Rd(G);
    o.result = a;
    o.complete = true;
  });
  Ud("runSync", "run", o.complete);
  Sd(o.result);
  return o.result;
});
var gf = (0, function(a, z) {
  this.freeze();
  let b = ic(z);
  z = Tc(this);
  Qc("stringify", z);
  Td(a);
  return z(a, b);
});
var hf = (0, function(b, m) {
  var a = this;
  a.freeze();
  Pc("process", Sc(a));
  Qc("process", Tc(a));
  var o = function(pn, qn) {
    let An = ic(b), on = a.parse(An);
    a.run(on, An, function(G, d2, e2) {
      if (G || !d2 || !e2) {
        qn(G);
        return;
      }
      var z = a.stringify(d2, e2);
      yf(z) ? e2.value = z : e2.result = z;
      if (pn) {
        pn(e2);
        return;
      }
      m(void 0, e2);
    });
  };
  if (m) {
    o(void 0, m);
    return;
  }
  return new Promise(o);
});
var jf = (0, function(b) {
  this.freeze();
  Pc("processSync", Sc(this));
  Qc("processSync", Tc(this));
  let m = { complete: false, result: void 0 };
  this.process(b, function(G, a) {
    m.complete = true;
    Rd(G);
    m.result = a;
  });
  Ud("processSync", "process", m.complete);
  Sd(m.result);
  return m.result;
});
var kf = (0, function() {
  var S = this.namespace;
  var e2 = arguments.length;
  var Q = void 0;
  e2 > 0 && (Q = arguments[0]);
  if ("string" == typeof Q) {
    if (2 == e2) return Rc("data", this.frozen), S[Q] = arguments[1], this;
    var g2;
    return Lc.call(S, Q) && (g2 = S[Q]) ? g2 : void 0;
  }
  return Q ? (Rc("data", this.frozen), this.namespace = Q, this) : S;
});
var lf = (0, function() {
  if (this.frozen) return this;
  var N = this.attachers;
  var a = this.transformers;
  while (true) {
    var M = +this.freezeIndex + 1;
    this.freezeIndex = M;
    if (M >= N.length) break;
    var P = N[M];
    var b = P[0];
    M = fc(P);
    if (M.length > 0 && M[0] === false) continue;
    M.length > 0 && true === M[0] && Array.prototype.splice.call(M, 0, 1, void 0);
    M = b.apply(this, M);
    "function" == typeof M && a.use(M);
  }
  this.frozen = true;
  this.freezeIndex = Number.POSITIVE_INFINITY;
  return this;
});
Ad = function() {
  return Xd();
};
var c = Xd();
c.freeze();
var mf = c;
var d = "http://www.w3.org/1999/xlink";
var e = "http://www.w3.org/XML/1998/namespace";
var f = "http://www.w3.org/2000/xmlns/";
var nf = { a: 1, address: 2, "annotation-xml": 3, applet: 4, area: 5, article: 6, aside: 7, b: 8, base: 9, basefont: 10, bgsound: 11, big: 12, blockquote: 13, body: 14, br: 15, button: 16, caption: 17, center: 18, code: 19, col: 20, colgroup: 21, dd: 22, desc: 23, details: 24, dialog: 25, dir: 26, div: 27, dl: 28, dt: 29, em: 30, embed: 31, fieldset: 32, figcaption: 33, figure: 34, font: 35, footer: 36, foreignObject: 37, form: 38, frame: 39, frameset: 40, h1: 41, h2: 42, h3: 43, h4: 44, h5: 45, h6: 46, head: 47, header: 48, hgroup: 49, hr: 50, html: 51, i: 52, img: 53, image: 54, input: 55, iframe: 56, keygen: 57, label: 58, li: 59, link: 60, listing: 61, main: 62, malignmark: 63, marquee: 64, math: 65, menu: 66, meta: 67, mglyph: 68, mi: 69, mo: 70, mn: 71, ms: 72, mtext: 73, nav: 74, nobr: 75, noframes: 76, noembed: 77, noscript: 78, object: 79, ol: 80, optgroup: 81, option: 82, p: 83, param: 84, plaintext: 85, pre: 86, rb: 87, rp: 88, rt: 89, rtc: 90, ruby: 91, s: 92, script: 93, search: 94, section: 95, select: 96, source: 97, small: 98, span: 99, strike: 100, strong: 101, style: Rj, sub: 103, summary: 104, sup: 105, table: Kj, tbody: Mj, template: Jj, textarea: 109, tfoot: Nj, td: Oj, th: Pj, thead: Qj, title: Sj, tr: Lj, track: 116, tt: 117, u: 118, ul: 119, svg: 120, var: 121, wbr: Uj, xmp: 123 };
var W = [];
var gb = [];
var cc = [];
var Ua = [];
Bf();
var Bd = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"];
var g = "-//w3c//dtd html 4.01 frameset//";
var h = "-//w3c//dtd html 4.01 transitional//";
var of = [g, h];
var Cd = ["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"];
var Dd = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"];
var pf = [g, h];
var qf = { attributename: "attributeName", attributetype: "attributeType", basefrequency: "baseFrequency", baseprofile: "baseProfile", calcmode: "calcMode", clippathunits: "clipPathUnits", diffuseconstant: "diffuseConstant", edgemode: "edgeMode", filterunits: "filterUnits", glyphref: "glyphRef", gradienttransform: "gradientTransform", gradientunits: "gradientUnits", kernelmatrix: "kernelMatrix", kernelunitlength: "kernelUnitLength", keypoints: "keyPoints", keysplines: "keySplines", keytimes: "keyTimes", lengthadjust: "lengthAdjust", limitingconeangle: "limitingConeAngle", markerheight: "markerHeight", markerunits: "markerUnits", markerwidth: "markerWidth", maskcontentunits: "maskContentUnits", maskunits: "maskUnits", numoctaves: "numOctaves", pathlength: "pathLength", patterncontentunits: "patternContentUnits", patterntransform: "patternTransform", patternunits: "patternUnits", pointsatx: "pointsAtX", pointsaty: "pointsAtY", pointsatz: "pointsAtZ", preservealpha: "preserveAlpha", preserveaspectratio: "preserveAspectRatio", primitiveunits: "primitiveUnits", refx: "refX", refy: "refY", repeatcount: "repeatCount", repeatdur: "repeatDur", requiredextensions: "requiredExtensions", requiredfeatures: "requiredFeatures", specularconstant: "specularConstant", specularexponent: "specularExponent", spreadmethod: "spreadMethod", startoffset: "startOffset", stddeviation: "stdDeviation", stitchtiles: "stitchTiles", surfacescale: "surfaceScale", systemlanguage: "systemLanguage", tablevalues: "tableValues", targetx: "targetX", targety: "targetY", textlength: "textLength", viewbox: "viewBox", viewtarget: "viewTarget", xchannelselector: "xChannelSelector", ychannelselector: "yChannelSelector", zoomandpan: "zoomAndPan" };
var rf = { "xlink:actuate": { prefix: "xlink", name: "actuate", namespace: d }, "xlink:arcrole": { prefix: "xlink", name: "arcrole", namespace: d }, "xlink:href": { prefix: "xlink", name: "href", namespace: d }, "xlink:role": { prefix: "xlink", name: "role", namespace: d }, "xlink:show": { prefix: "xlink", name: "show", namespace: d }, "xlink:title": { prefix: "xlink", name: "title", namespace: d }, "xlink:type": { prefix: "xlink", name: "type", namespace: d }, "xml:lang": { prefix: "xml", name: "lang", namespace: e }, "xml:space": { prefix: "xml", name: "space", namespace: e }, xmlns: { prefix: ij, name: "xmlns", namespace: f }, "xmlns:xlink": { prefix: "xmlns", name: "xlink", namespace: f } };
var sf = { altglyph: "altGlyph", altglyphdef: "altGlyphDef", altglyphitem: "altGlyphItem", animatecolor: "animateColor", animatemotion: "animateMotion", animatetransform: "animateTransform", clippath: "clipPath", feblend: "feBlend", fecolormatrix: "feColorMatrix", fecomponenttransfer: "feComponentTransfer", fecomposite: "feComposite", feconvolvematrix: "feConvolveMatrix", fediffuselighting: "feDiffuseLighting", fedisplacementmap: "feDisplacementMap", fedistantlight: "feDistantLight", feflood: "feFlood", fefunca: "feFuncA", fefuncb: "feFuncB", fefuncg: "feFuncG", fefuncr: "feFuncR", fegaussianblur: "feGaussianBlur", feimage: "feImage", femerge: "feMerge", femergenode: "feMergeNode", femorphology: "feMorphology", feoffset: "feOffset", fepointlight: "fePointLight", fespecularlighting: "feSpecularLighting", fespotlight: "feSpotLight", fetile: "feTile", feturbulence: "feTurbulence", foreignobject: "foreignObject", glyphref: "glyphRef", lineargradient: "linearGradient", radialgradient: "radialGradient", textpath: "textPath" };
var Db = [];
Ef();
var Ed = [65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, Tj];
c = new Uint16Array(16189);
d = 0;
while (d < 16189) {
  c[d] = '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.charCodeAt(d);
  d++;
}
var tf = c;
var Fd = [0, 128, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 142, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 158, 159];
var uf = [65533, 8364, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 381, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, 382, 376];
var Mc = 1;
var hb = 2;
var Gd = 3;
var Hd = 4;
var sa = [];
var Da = [];
var fa = [];
var dc = [];
var Nc = [];
var Za = [];
var Eb = [];
var _a = [];
var La = [];
var $a = [];
var ec = [];
Qg();
var Fb = { type: 0 };
var vf = { startLine: -1, startCol: -1, startOffset: -1, endLine: -1, endCol: -1, endOffset: -1 };
var ab = [];
var Ea = [];
Yg();
var Id = {};
var Jd = {};
var Kd = {};
var Ld = {};
d = false;
var Md = d;
var Gb = { one: function(l, j) {
  return We(l, j);
}, element: function(l, j) {
  return Bi(l, j);
} };
f = "Unexpected end of file";
g = "Unexpected end of file. Expected `-->` to close the comment";
e = "Unexpected `%c`. Expected an ASCII letter instead";
h = "Unexpected `%c`. Expected `\"` or `'` instead";
var nl = { reason: "Unexpected metadata element after head", description: "Unexpected element after head. Expected the element before `</head>`", url: d };
var ol = { reason: "Unexpected abruptly closed empty comment", description: "Unexpected `>` or `->`. Expected `-->` to close comments" };
var pl = { reason: "Unexpected abruptly closed public identifier", description: "Unexpected `>`. Expected a closing `\"` or `'` after the public identifier" };
var ql = { reason: "Unexpected abruptly closed system identifier", description: "Unexpected `>`. Expected a closing `\"` or `'` after the identifier identifier" };
var rl = { reason: "Unexpected non-digit at start of numeric character reference", description: "Unexpected `%c`. Expected `[0-9]` for decimal references or `[0-9a-fA-F]` for hexadecimal references" };
var sl = { reason: "Unexpected CDATA section in HTML", description: "Unexpected `<![CDATA[` in HTML. Remove it, use a comment, or encode special characters instead" };
var tl = { reason: "Unexpected too big numeric character reference", description: "Unexpectedly high character reference. Expected character references to be at most hexadecimal 10ffff (or decimal 1114111)" };
var ul = { reason: "Unexpected closing tag with open child elements", description: "Unexpectedly closing tag. Expected other tags to be closed first", url: d };
var vl = { reason: "Unexpected control character", description: "Unexpected control character `%x`. Expected a non-control code point, 0x00, or ASCII whitespace" };
var wl = { reason: "Unexpected control character reference", description: "Unexpectedly control character in reference. Expected a non-control code point, 0x00, or ASCII whitespace" };
var xl = { reason: "Disallowed content inside `<noscript>` in `<head>`", description: "Unexpected text character `%c`. Only use text in `<noscript>`s in `<body>`", url: d };
var yl = { reason: "Unexpected duplicate attribute", description: "Unexpectedly double attribute. Expected attributes to occur only once" };
var zl = { reason: "Unexpected attribute on closing tag", description: "Unexpected attribute. Expected `>` instead" };
var Al = { reason: "Unexpected slash at end of closing tag", description: "Unexpected `%c-1`. Expected `>` instead" };
var Bl = { reason: "Unexpected unopened end tag", description: "Unexpected end tag. Expected no end tag or another end tag", url: d };
var Cl = { reason: f, description: "Unexpected end of file. Expected tag name instead" };
var Dl = { reason: "Unexpected end of file in CDATA", description: "Unexpected end of file. Expected `]]>` to close the CDATA" };
var El = { reason: "Unexpected end of file in comment", description: g };
var Fl = { reason: "Unexpected end of file in doctype", description: "Unexpected end of file. Expected a valid doctype (such as `<!doctype html>`)" };
var Gl = { reason: "Unexpected end of file in element that can only contain text", description: "Unexpected end of file. Expected text or a closing tag", url: d };
var Hl = { reason: "Unexpected end of file in comment inside script", description: g };
var Il = { reason: "Unexpected end of file in tag", description: "Unexpected end of file. Expected `>` to close the tag" };
var Jl = { reason: "Incorrectly closed comment", description: "Unexpected `%c-1`. Expected `-->` to close the comment" };
var Kl = { reason: "Incorrectly opened comment", description: "Unexpected `%c`. Expected `<!--` to open the comment" };
var Ll = { reason: "Invalid sequence after doctype name", description: "Unexpected sequence at `%c`. Expected `public` or `system`" };
var Ml = { reason: "Invalid first character in tag name", description: e };
var Nl = { reason: "Misplaced doctype", description: "Unexpected doctype. Expected doctype before head", url: d };
var Ol = { reason: "Misplaced `<head>` start tag", description: "Unexpected start tag `<head>`. Expected `<head>` directly after doctype", url: d };
var Pl = { reason: "Missing attribute value", description: "Unexpected `%c-1`. Expected an attribute value or no `%c-1` instead" };
var Ql = { reason: "Missing doctype before other content", description: "Expected a `<!doctype html>` before anything else", url: d };
var Rl = { reason: "Missing doctype name", description: "Unexpected doctype end at `%c`. Expected `html` instead" };
var Sl = { reason: "Missing public identifier in doctype", description: "Unexpected `%c`. Expected identifier for `public` instead" };
var Tl = { reason: "Missing system identifier in doctype", description: 'Unexpected `%c`. Expected identifier for `system` instead (suggested: `"about:legacy-compat"`)' };
var Ul = { reason: "Missing name in end tag", description: e };
var Vl = { reason: "Missing quote before public identifier in doctype", description: h };
var Wl = { reason: "Missing quote before system identifier in doctype", description: h };
var Xl = { reason: "Missing semicolon after character reference", description: "Unexpected `%c`. Expected `;` instead" };
c = "Unexpected `%c`. Expected ASCII whitespace instead";
var wf = { abandonedHeadElementChild: nl, abruptClosingOfEmptyComment: ol, abruptDoctypePublicIdentifier: pl, abruptDoctypeSystemIdentifier: ql, absenceOfDigitsInNumericCharacterReference: rl, cdataInHtmlContent: sl, characterReferenceOutsideUnicodeRange: tl, closingOfElementWithOpenChildElements: ul, controlCharacterInInputStream: vl, controlCharacterReference: wl, disallowedContentInNoscriptInHead: xl, duplicateAttribute: yl, endTagWithAttributes: zl, endTagWithTrailingSolidus: Al, endTagWithoutMatchingOpenElement: Bl, eofBeforeTagName: Cl, eofInCdata: Dl, eofInComment: El, eofInDoctype: Fl, eofInElementThatCanContainOnlyText: Gl, eofInScriptHtmlCommentLikeText: Hl, eofInTag: Il, incorrectlyClosedComment: Jl, incorrectlyOpenedComment: Kl, invalidCharacterSequenceAfterDoctypeName: Ll, invalidFirstCharacterOfTagName: Ml, misplacedDoctype: Nl, misplacedStartTagForHeadElement: Ol, missingAttributeValue: Pl, missingDoctype: Ql, missingDoctypeName: Rl, missingDoctypePublicIdentifier: Sl, missingDoctypeSystemIdentifier: Tl, missingEndTagName: Ul, missingQuoteBeforeDoctypePublicIdentifier: Vl, missingQuoteBeforeDoctypeSystemIdentifier: Wl, missingSemicolonAfterCharacterReference: Xl, missingWhitespaceAfterDoctypePublicKeyword: { reason: "Missing whitespace after public identifier in doctype", description: c }, missingWhitespaceAfterDoctypeSystemKeyword: { reason: "Missing whitespace after system identifier in doctype", description: c }, missingWhitespaceBeforeDoctypeName: { reason: "Missing whitespace before doctype name", description: c }, missingWhitespaceBetweenAttributes: { reason: "Missing whitespace between attributes", description: c }, missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers: { reason: "Missing whitespace between public and system identifiers in doctype", description: c }, nestedComment: { reason: "Unexpected nested comment", description: "Unexpected `<!--`. Expected `-->`" }, nestedNoscriptInHead: { reason: "Unexpected nested `<noscript>` in `<head>`", description: "Unexpected `<noscript>`. Expected a closing tag or a meta element", url: d }, nonConformingDoctype: { reason: "Unexpected non-conforming doctype declaration", description: 'Expected `<!doctype html>` or `<!doctype html system "about:legacy-compat">`', url: d }, nonVoidHtmlElementStartTagWithTrailingSolidus: { reason: "Unexpected trailing slash on start tag of non-void element", description: "Unexpected `/`. Expected `>` instead" }, noncharacterCharacterReference: { reason: "Unexpected noncharacter code point referenced by character reference", description: "Unexpected code point. Do not use noncharacters in HTML" }, noncharacterInInputStream: { reason: "Unexpected noncharacter character", description: "Unexpected code point `%x`. Do not use noncharacters in HTML" }, nullCharacterReference: { reason: "Unexpected NULL character referenced by character reference", description: "Unexpected code point. Do not use NULL characters in HTML" }, openElementsLeftAfterEof: { reason: f, description: "Unexpected end of file. Expected closing tag instead", url: d }, surrogateCharacterReference: { reason: "Unexpected surrogate character referenced by character reference", description: "Unexpected code point. Do not use lone surrogate characters in HTML" }, surrogateInInputStream: { reason: "Unexpected surrogate character", description: "Unexpected code point `%x`. Do not use lone surrogate characters in HTML" }, unexpectedCharacterAfterDoctypeSystemIdentifier: { reason: "Invalid character after system identifier in doctype", description: "Unexpected character at `%c`. Expected `>`" }, unexpectedCharacterInAttributeName: { reason: "Unexpected character in attribute name", description: "Unexpected `%c`. Expected whitespace, `/`, `>`, `=`, or probably an ASCII letter" }, unexpectedCharacterInUnquotedAttributeValue: { reason: "Unexpected character in unquoted attribute value", description: "Unexpected `%c`. Quote the attribute value to include it" }, unexpectedEqualsSignBeforeAttributeName: { reason: "Unexpected equals sign before attribute name", description: "Unexpected `%c`. Add an attribute name before it" }, unexpectedNullCharacter: { reason: "Unexpected NULL character", description: "Unexpected code point `%x`. Do not use NULL characters in HTML" }, unexpectedQuestionMarkInsteadOfTagName: { reason: "Unexpected question mark instead of tag name", description: e }, unexpectedSolidusInTag: { reason: "Unexpected slash in tag", description: "Unexpected `%c-1`. Expected it followed by `>` or in a quoted attribute value" }, unknownNamedCharacterReference: { reason: "Unexpected unknown named character reference", description: "Unexpected character reference. Expected known named character references" } };
var Nd = (0, function(o) {
  var p = {};
  var w = this === void 0 || this == null;
  w || (w = this.data, "function" == typeof w && wd(p, this.data("settings")));
  wd(p, o);
  w = p.emitParseErrors;
  o = this === void 0 || this == null;
  o || (this.parser = function(rn, sn) {
    var qn = {};
    wd(qn, p);
    w ? qn.onerror = function(b) {
      var a = sn == null;
      if (!a) {
        a = sn.path;
        if (a) {
          var i = a + ":" + b.name;
          b.name = i;
          b.file = a;
        }
        a = sn.messages;
        Array.isArray(a) && Array.prototype.push.call(a, b);
      }
    } : qn.onerror = void 0;
    return Ji(rn, qn);
  });
});
var Od = (0, function(b) {
  var m = Yi(this, b);
  b = this === void 0 || this == null;
  b || (this.compiler = function(a) {
    return Xi(a, m);
  });
});
d = mf();
c = d.use(Nd);
e = c.use(Od);
f = e.freeze();
var Zi = f;
var _i = f;
var $i = Nd;
var aj = Od;
export {
  _i as default,
  Zi as rehype,
  $i as rehypeParse,
  aj as rehypeStringify
};
