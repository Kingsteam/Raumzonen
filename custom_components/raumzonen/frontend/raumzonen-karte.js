/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis, Z = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, F = Symbol(), te = /* @__PURE__ */ new WeakMap();
let me = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== F) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Z && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = te.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && te.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Pe = (r) => new me(typeof r == "string" ? r : r + "", void 0, F), ze = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((s, n, i) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[i + 1], r[0]);
  return new me(t, r, F);
}, Re = (r, e) => {
  if (Z) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), n = N.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = t.cssText, r.appendChild(s);
  }
}, se = Z ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return Pe(t);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ue, defineProperty: He, getOwnPropertyDescriptor: Oe, getOwnPropertyNames: Te, getOwnPropertySymbols: Ne, getPrototypeOf: je } = Object, L = globalThis, re = L.trustedTypes, Le = re ? re.emptyScript : "", De = L.reactiveElementPolyfillSupport, z = (r, e) => r, K = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? Le : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, ge = (r, e) => !Ue(r, e), ne = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: ge };
Symbol.metadata ??= Symbol("metadata"), L.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let w = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ne) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), n = this.getPropertyDescriptor(e, s, t);
      n !== void 0 && He(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: n, set: i } = Oe(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const h = n?.call(this);
      i?.call(this, o), this.requestUpdate(e, h, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty(z("elementProperties"))) return;
    const e = je(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(z("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(z("properties"))) {
      const t = this.properties, s = [...Te(t), ...Ne(t)];
      for (const n of s) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, n] of t) this.elementProperties.set(s, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const n = this._$Eu(t, s);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const n of s) t.unshift(se(n));
    } else e !== void 0 && t.push(se(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Re(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, s);
    if (n !== void 0 && s.reflect === !0) {
      const i = (s.converter?.toAttribute !== void 0 ? s.converter : K).toAttribute(t, s.type);
      this._$Em = e, i == null ? this.removeAttribute(n) : this.setAttribute(n, i), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, n = s._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const i = s.getPropertyOptions(n), o = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : K;
      this._$Em = n;
      const h = o.fromAttribute(t, i.type);
      this[n] = h ?? this._$Ej?.get(n) ?? h, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, n = !1, i) {
    if (e !== void 0) {
      const o = this.constructor;
      if (n === !1 && (i = this[e]), s ??= o.getPropertyOptions(e), !((s.hasChanged ?? ge)(i, t) || s.useDefault && s.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: n, wrapped: i }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), i !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [n, i] of this._$Ep) this[n] = i;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, i] of s) {
        const { wrapped: o } = i, h = this[n];
        o !== !0 || this._$AL.has(n) || h === void 0 || this.C(n, void 0, i, h);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[z("elementProperties")] = /* @__PURE__ */ new Map(), w[z("finalized")] = /* @__PURE__ */ new Map(), De?.({ ReactiveElement: w }), (L.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = globalThis, ie = (r) => r, j = G.trustedTypes, oe = j ? j.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ye = "$lit$", g = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + g, Be = `<${be}>`, x = document, U = () => x.createComment(""), H = (r) => r === null || typeof r != "object" && typeof r != "function", J = Array.isArray, Ie = (r) => J(r) || typeof r?.[Symbol.iterator] == "function", I = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ae = /-->/g, he = />/g, b = RegExp(`>|${I}(?:([^\\s"'>=/]+)(${I}*=${I}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ce = /"/g, ve = /^(?:script|style|textarea|title)$/i, xe = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), V = xe(1), m = xe(2), k = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), v = x.createTreeWalker(x, 129);
function Ae(r, e) {
  if (!J(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oe !== void 0 ? oe.createHTML(e) : e;
}
const Ve = (r, e) => {
  const t = r.length - 1, s = [];
  let n, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = C;
  for (let h = 0; h < t; h++) {
    const a = r[h];
    let l, u, c = -1, $ = 0;
    for (; $ < a.length && (o.lastIndex = $, u = o.exec(a), u !== null); ) $ = o.lastIndex, o === C ? u[1] === "!--" ? o = ae : u[1] !== void 0 ? o = he : u[2] !== void 0 ? (ve.test(u[2]) && (n = RegExp("</" + u[2], "g")), o = b) : u[3] !== void 0 && (o = b) : o === b ? u[0] === ">" ? (o = n ?? C, c = -1) : u[1] === void 0 ? c = -2 : (c = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? b : u[3] === '"' ? ce : le) : o === ce || o === le ? o = b : o === ae || o === he ? o = C : (o = b, n = void 0);
    const f = o === b && r[h + 1].startsWith("/>") ? " " : "";
    i += o === C ? a + Be : c >= 0 ? (s.push(l), a.slice(0, c) + ye + a.slice(c) + g + f) : a + g + (c === -2 ? h : f);
  }
  return [Ae(r, i + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class O {
  constructor({ strings: e, _$litType$: t }, s) {
    let n;
    this.parts = [];
    let i = 0, o = 0;
    const h = e.length - 1, a = this.parts, [l, u] = Ve(e, t);
    if (this.el = O.createElement(l, s), v.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (n = v.nextNode()) !== null && a.length < h; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const c of n.getAttributeNames()) if (c.endsWith(ye)) {
          const $ = u[o++], f = n.getAttribute(c).split(g), _ = /([.?@])?(.*)/.exec($);
          a.push({ type: 1, index: i, name: _[2], strings: f, ctor: _[1] === "." ? qe : _[1] === "?" ? Ke : _[1] === "@" ? Ze : D }), n.removeAttribute(c);
        } else c.startsWith(g) && (a.push({ type: 6, index: i }), n.removeAttribute(c));
        if (ve.test(n.tagName)) {
          const c = n.textContent.split(g), $ = c.length - 1;
          if ($ > 0) {
            n.textContent = j ? j.emptyScript : "";
            for (let f = 0; f < $; f++) n.append(c[f], U()), v.nextNode(), a.push({ type: 2, index: ++i });
            n.append(c[$], U());
          }
        }
      } else if (n.nodeType === 8) if (n.data === be) a.push({ type: 2, index: i });
      else {
        let c = -1;
        for (; (c = n.data.indexOf(g, c + 1)) !== -1; ) a.push({ type: 7, index: i }), c += g.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const s = x.createElement("template");
    return s.innerHTML = e, s;
  }
}
function E(r, e, t = r, s) {
  if (e === k) return e;
  let n = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const i = H(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== i && (n?._$AO?.(!1), i === void 0 ? n = void 0 : (n = new i(r), n._$AT(r, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = n : t._$Cl = n), n !== void 0 && (e = E(r, n._$AS(r, e.values), n, s)), e;
}
class We {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, n = (e?.creationScope ?? x).importNode(t, !0);
    v.currentNode = n;
    let i = v.nextNode(), o = 0, h = 0, a = s[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let l;
        a.type === 2 ? l = new T(i, i.nextSibling, this, e) : a.type === 1 ? l = new a.ctor(i, a.name, a.strings, this, e) : a.type === 6 && (l = new Fe(i, this, e)), this._$AV.push(l), a = s[++h];
      }
      o !== a?.index && (i = v.nextNode(), o++);
    }
    return v.currentNode = x, n;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class T {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, n) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = n, this._$Cv = n?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = E(this, e, t), H(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== k && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ie(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && H(this._$AH) ? this._$AA.nextSibling.data = e : this.T(x.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, n = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = O.createElement(Ae(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const i = new We(n, this), o = i.u(this.options);
      i.p(t), this.T(o), this._$AH = i;
    }
  }
  _$AC(e) {
    let t = ue.get(e.strings);
    return t === void 0 && ue.set(e.strings, t = new O(e)), t;
  }
  k(e) {
    J(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, n = 0;
    for (const i of e) n === t.length ? t.push(s = new T(this.O(U()), this.O(U()), this, this.options)) : s = t[n], s._$AI(i), n++;
    n < t.length && (this._$AR(s && s._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = ie(e).nextSibling;
      ie(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class D {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, n, i) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, t = this, s, n) {
    const i = this.strings;
    let o = !1;
    if (i === void 0) e = E(this, e, t, 0), o = !H(e) || e !== this._$AH && e !== k, o && (this._$AH = e);
    else {
      const h = e;
      let a, l;
      for (e = i[0], a = 0; a < i.length - 1; a++) l = E(this, h[s + a], t, a), l === k && (l = this._$AH[a]), o ||= !H(l) || l !== this._$AH[a], l === p ? e = p : e !== p && (e += (l ?? "") + i[a + 1]), this._$AH[a] = l;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class qe extends D {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Ke extends D {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Ze extends D {
  constructor(e, t, s, n, i) {
    super(e, t, s, n, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = E(this, e, t, 0) ?? p) === k) return;
    const s = this._$AH, n = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, i = e !== p && (s === p || n);
    n && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Fe {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    E(this, e);
  }
}
const Ge = G.litHtmlPolyfillSupport;
Ge?.(O, T), (G.litHtmlVersions ??= []).push("3.3.3");
const Je = (r, e, t) => {
  const s = t?.renderBefore ?? e;
  let n = s._$litPart$;
  if (n === void 0) {
    const i = t?.renderBefore ?? null;
    s._$litPart$ = n = new T(e.insertBefore(U(), i), i, void 0, t ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Y = globalThis;
class R extends w {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Je(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return k;
  }
}
R._$litElement$ = !0, R.finalized = !0, Y.litElementHydrateSupport?.({ LitElement: R });
const Ye = Y.litElementPolyfillSupport;
Ye?.({ LitElement: R });
(Y.litElementVersions ??= []).push("4.2.2");
const Qe = (r) => r.bewohner ? r.bewohner.tier : r.markierung === "hund" || r.tags.includes("hund") || r.art === "pet";
function Xe(r, e, t, s, n) {
  const i = r.bewohner?.bild;
  if (!i) return null;
  const o = s * 1.4;
  return m`<g class="profilbild" style=${r.gehalten ? "opacity:0.55" : ""}>
    <image href=${i} x=${e - o} y=${t - o} width=${2 * o} height=${2 * o} preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"><title>${r.bewohner?.name}</title></image>
    <circle cx=${e} cy=${t} r=${o} style=${`fill:none;stroke:${n};stroke-width:${s * 0.25}`} />
  </g>`;
}
function et(r) {
  return r * Math.PI / 180;
}
function Q([r, e], t, [s, n] = [0, 0]) {
  const i = et(t), o = Math.cos(i), h = Math.sin(i), a = r - s, l = e - n;
  return [s + a * o - l * h, n + a * h + l * o];
}
function tt(r, e, t, s) {
  const n = e / 2, i = t / 2;
  return [
    [-n, -i],
    [n, -i],
    [n, i],
    [-n, i]
  ].map((o) => Q([r[0] + o[0], r[1] + o[1]], s, r));
}
function we(r) {
  const e = r.x0 ?? 0, t = r.y0 ?? 0;
  return r.zellen.map(([s, n]) => ({ x: e + s * r.groesse, y: t + n * r.groesse, s: r.groesse }));
}
function ke(r) {
  if (r.art === "vieleck") return r.punkte;
  if (r.art === "rechteck") return tt(r.mitte, r.breite, r.tiefe, r.winkel);
  const e = we(r), t = e.flatMap((a) => [a.x, a.x + a.s]), s = e.flatMap((a) => [a.y, a.y + a.s]);
  if (!t.length) return [];
  const [n, i, o, h] = [Math.min(...t), Math.max(...t), Math.min(...s), Math.max(...s)];
  return [
    [n, o],
    [i, o],
    [i, h],
    [n, h]
  ];
}
function st(r) {
  if (!r.length) return [0, 0];
  let e = 0, t = 0, s = 0;
  for (let n = 0, i = r.length - 1; n < r.length; i = n++) {
    const [o, h] = r[i], [a, l] = r[n], u = o * l - a * h;
    e += u, t += (o + a) * u, s += (h + l) * u;
  }
  return Math.abs(e) < 1e-9 ? [r.reduce((n, i) => n + i[0], 0) / r.length, r.reduce((n, i) => n + i[1], 0) / r.length] : [t / (3 * e), s / (3 * e)];
}
function rt(r) {
  if (r.art === "rechteck") return r.mitte;
  if (r.art === "zellen") {
    const e = we(r), t = e.length || 1;
    return [e.reduce((s, n) => s + n.x + n.s / 2, 0) / t, e.reduce((s, n) => s + n.y + n.s / 2, 0) / t];
  }
  return st(r.punkte);
}
function M(r, e) {
  const [t, s] = Q(r, e.winkel);
  return [t + e.x, s + e.y];
}
function nt(r, e, t) {
  if (r.length >= 3) return r;
  const s = [t];
  for (const c of e) s.push(...ke(c));
  const n = s.map((c) => c[0]), i = s.map((c) => c[1]), o = 40, [h, a] = [Math.min(...n) - o, Math.max(...n) + o], [l, u] = [Math.min(...i) - o, Math.max(...i) + o];
  return [
    [h, l],
    [a, l],
    [a, u],
    [h, u]
  ];
}
function de(r, e) {
  if (r.stockwerke?.length) return r.stockwerke;
  const t = r.bereich_id ? e.find((s) => s.id === r.bereich_id) : e.find((s) => s.name.toLowerCase() === r.name.trim().toLowerCase());
  return t?.stockwerk ? [t.stockwerk] : [];
}
function pe(r) {
  return r.art === "melder" && r.umriss.length < 3 ? [
    [0, 0],
    [300, 0],
    [300, 300],
    [0, 300]
  ] : nt(
    r.umriss,
    r.zonen.map((e) => e.form),
    [r.sensor.x, r.sensor.y]
  );
}
function fe(r) {
  return r.haus_gesetzt ? { x: r.haus_x, y: r.haus_y, winkel: r.haus_winkel } : { x: 0, y: 0, winkel: 0 };
}
function W(r, e, t) {
  const [s, n] = Q([e * r.cm_pro_px, (r.hoehe_px - t) * r.cm_pro_px], r.winkel ?? 0);
  return [r.x + s, r.y + n];
}
function it(r, e = 40) {
  if (!r.length) return [0, 0, 100, 100];
  const t = r.map((n) => n[0]), s = r.map((n) => n[1]);
  return [Math.min(...t) - e, Math.min(...s) - e, Math.max(...t) + e, Math.max(...s) + e];
}
function ot(r, e) {
  const t = !!e && e.verfuegbar && !e.problem, s = e?.zonen.anwesenheit, n = !!s?.belegt;
  if (!t) return { ok: t, da: n, personen: null, text: "nicht erreichbar" };
  if (r.art === "melder") return { ok: t, da: n, personen: null, text: n ? "jemand da" : "niemand" };
  const i = Math.max(s?.personen ?? 0, n ? 1 : 0);
  return { ok: t, da: i > 0, personen: i, text: i === 0 ? "niemand" : i === 1 ? "1 Person" : `${i} Personen` };
}
function at(r, e) {
  if (!r || !e) return null;
  const t = (r.kommen_gehen ?? []).filter((s) => s.zone_id === e && s.vor_s <= 4);
  return t.length ? t[t.length - 1].richtung : null;
}
function ht(r, e) {
  return r === "unterwegs" ? e ? "zur Treppe …" : "zur Tür …" : e ? r === "betreten" ? "↓↑ kommt über die Treppe" : "↑↓ über die Treppe weg" : r === "betreten" ? "→ herein" : "← hinaus";
}
function $e(r) {
  return r.art === "ausgang" ? r.treppe ? "treppe" : "tuer" : r.art === "hundeplatz" ? "hund" : r.art === "stelle" ? "stelle" : r.art === "durchgang" ? "durchgang" : r.art === "stoerquelle" ? "ignorieren" : r.regel.schlaefer_halten ? "bett" : "bereich";
}
const q = "raumzonen", P = ([r, e]) => [r, -e], _e = (r) => r.map((e) => P(e).map((t) => t.toFixed(1)).join(",")).join(" ");
class lt extends R {
  constructor() {
    super(...arguments), this._live = {}, this._bilder = {}, this._fehler = "", this._abos = [], this._geladen = !1;
  }
  static {
    this.properties = {
      hass: { attribute: !1 },
      _config: { state: !0 },
      _data: { state: !0 },
      _live: { state: !0 },
      _bilder: { state: !0 },
      _fehler: { state: !0 }
    };
  }
  static getStubConfig() {
    return { type: "custom:raumzonen-karte", raum: "haus", hintergrund: !0, figuren: !0 };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "raum", selector: { text: {} } },
        { name: "stockwerk", selector: { floor: {} } },
        { name: "titel", selector: { text: {} } },
        { name: "hintergrund", selector: { boolean: {} } },
        { name: "figuren", selector: { boolean: {} } },
        { name: "hoehe", selector: { number: { min: 150, max: 1200, step: 10, unit_of_measurement: "px" } } },
        { name: "personen", selector: { boolean: {} } },
        { name: "kompakt", selector: { boolean: {} } }
      ],
      computeLabel: (e) => ({ raum: "Raum („haus“ oder Kennung des Raums)", stockwerk: "Stockwerk (nur Hausplan)", titel: "Titel", hintergrund: "Grundriss zeigen", figuren: "Personen als Punkte", hoehe: "Höhe", personen: "Zahl der Personen je Raum", kompakt: "Kompakt: nur Umrisse und Zahlen" })[e.name] ?? e.name
    };
  }
  setConfig(e) {
    if (!e) throw new Error("Keine Einstellungen");
    this._config = { raum: "haus", hintergrund: !0, figuren: !0, personen: !0, kompakt: !1, hoehe: 320, ...e }, this._geladen && this._laden();
  }
  getCardSize() {
    return Math.ceil((this._config?.hoehe ?? 320) / 50) + 1;
  }
  connectedCallback() {
    super.connectedCallback(), this._groesse = new ResizeObserver(() => this.requestUpdate()), this._groesse.observe(this), this.hass && !this._geladen && this._laden();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._groesse?.disconnect(), this._abmelden(), this._geladen = !1;
  }
  updated() {
    this.hass && this._config && !this._geladen && this.isConnected && this._laden();
  }
  async _abmelden() {
    const e = this._abos;
    this._abos = [];
    for (const t of e)
      try {
        await t();
      } catch {
      }
  }
  /** Räume, die die Karte zeigt. */
  _raeume() {
    const e = this._data, t = this._config;
    if (!e || !t) return [];
    if (t.raum && t.raum !== "haus") return e.raeume.filter((n) => n.id === t.raum);
    const s = e.bereiche_ha ?? [];
    return e.raeume.filter((n) => n.haus_gesetzt && (!t.stockwerk || de(n, s).includes(t.stockwerk)));
  }
  async _laden() {
    if (!this.hass || !this._config) return;
    this._geladen = !0, await this._abmelden();
    try {
      this._data = await this.hass.callWS({ type: `${q}/rooms/get` }), this._fehler = "";
    } catch {
      this._fehler = "Raumzonen ist nicht erreichbar.";
      return;
    }
    const e = this._raeume();
    if (!e.length) {
      this._fehler = this._config.raum && this._config.raum !== "haus" ? `Raum „${this._config.raum}“ gibt es nicht.` : "Kein Raum im Hausplan (oder auf diesem Stockwerk).";
      return;
    }
    for (const t of e)
      try {
        const s = await this.hass.connection.subscribeMessage((n) => this._live = { ...this._live, [t.id]: n }, { type: `${q}/live/subscribe`, raum_id: t.id });
        this._abos.push(s);
      } catch {
      }
    this._config.hintergrund !== !1 && !this._config.kompakt && this._ladeBilder();
  }
  async _ladeBilder() {
    for (const e of this._plaene())
      if (!(this._bilder[e.id] || !this.hass))
        try {
          const t = await this.hass.callWS({ type: `${q}/plan/bild/get`, plan_id: e.id }), s = Uint8Array.from(atob(t.bild), (n) => n.charCodeAt(0));
          this._bilder = { ...this._bilder, [e.id]: URL.createObjectURL(new Blob([s], { type: t.mime })) };
        } catch {
        }
  }
  _plaene() {
    const e = this._config, t = this._data?.plaene ?? [], s = this._raeume(), n = this._data?.bereiche_ha ?? [], i = e?.stockwerk ? [e.stockwerk] : [...new Set(s.flatMap((o) => de(o, n)))];
    return s.length === 1 && !s[0].haus_gesetzt ? [] : t.filter((o) => !o.stockwerk || !i.length || i.includes(o.stockwerk));
  }
  _renderPlan(e) {
    const t = this._bilder[e.id];
    if (!t) return p;
    const [s, n, i] = [W(e, 0, 0), W(e, 1, 0), W(e, 0, 1)].map(P), o = [n[0] - s[0], n[1] - s[1], i[0] - s[0], i[1] - s[1], s[0], s[1]].map((a) => a.toFixed(5)).join(" "), h = e.zuschnitt?.length === 4 ? e.zuschnitt : [0, 0, e.breite_px, e.hoehe_px];
    return m`<g transform="matrix(${o})">
      <clipPath id=${`rzk-${e.id}`}><rect x=${h[0]} y=${h[1]} width=${h[2] - h[0]} height=${h[3] - h[1]} /></clipPath>
      <image class="plan" href=${t} width=${e.breite_px} height=${e.hoehe_px} clip-path=${`url(#rzk-${e.id})`} preserveAspectRatio="none" />
    </g>`;
  }
  _renderRaum(e, t) {
    const s = fe(e), n = this._live[e.id], i = ot(e, n), { ok: o, da: h } = i, a = !!this._config?.kompakt, l = pe(e).map((d) => M(d, s)), u = a ? [] : e.zonen.filter((d) => $e(d) !== "ignorieren").map((d) => {
      const y = !!(d.id && n?.zonen[d.id]?.belegt), S = `var(--rz-${$e(d)})`, A = d.art === "ausgang" ? at(n, d.id) : null, B = d.art === "ausgang" ? ";stroke-dasharray:6 4" : "", ee = m`<polygon class="zone" points=${_e(ke(d.form).map((Me) => M(Me, s)))} style=${`fill:${S};stroke:${S};fill-opacity:${A ? 0.75 : y ? 0.55 : 0.15}${B}`} />`;
      if (!A) return ee;
      const [Se, Ce] = P(M(rt(d.form), s));
      return m`${ee}<text class="kg" x=${Se} y=${Ce} style=${`font-size:${12 / t}px`}>${ht(A, !!d.treppe)}</text>`;
    }), c = !a && this._config?.figuren !== !1 && e.art !== "melder" ? (n?.figuren ?? []).filter((d) => !d.tags.includes("wiederhergestellt") && !d.tags.includes("stoerung")).map((d) => {
      const [y, S] = P(M([d.x, d.y], s)), A = Qe(d), B = Math.max(14, 6 / t);
      return Xe(d, y, S, B, `var(--rz-${A ? "tier" : "person"})`) ?? m`<circle class="figur ${d.gehalten ? "gehalten" : ""}" cx=${y} cy=${S} r=${Math.max(14, 6 / t)} style=${`fill:var(--rz-${A ? "tier" : "person"})`} />`;
    }) : [], [$, f] = P(l.reduce((d, y) => [d[0] + y[0] / l.length, d[1] + y[1] / l.length], [0, 0])), _ = 13 / t, Ee = this._config?.personen !== !1 && o && i.personen !== null, X = (a ? 30 : 20) / t;
    return m`<g class="raum">
      <polygon class="umriss ${o ? "" : "aus"} ${h ? "da" : ""}" points=${_e(l)} style=${`stroke-width:${Math.max(3, 2.5 / t)}px`} />
      ${u}${c}
      <text class="name" x=${$} y=${f} style=${`font-size:${_}px`}>${e.name}</text>
      ${Ee ? m`<text class="zahl ${h ? "da" : ""}" x=${$} y=${f + _ * 0.4 + X} style=${`font-size:${X}px`}>${i.personen}</text>` : m`<text class="stand ${h ? "da" : ""}" x=${$} y=${f + _ * 1.2} style=${`font-size:${_ * 0.8}px`}>${i.text}</text>`}
      <title>${e.name}: ${i.text}</title>
    </g>`;
  }
  render() {
    const e = this._config, t = this._raeume(), s = e?.hoehe ?? 320, n = t.flatMap((f) => pe(f).map((_) => M(_, fe(f)))), [i, o, h, a] = it(n), l = h - i, u = a - o, c = Math.min(s / Math.max(u, 1), (this.clientWidth || 400) / Math.max(l, 1)), $ = e?.titel ?? (e?.raum && e.raum !== "haus" ? t[0]?.name : "Hausplan");
    return V`<ha-card .header=${$ || void 0}>
      ${this._fehler ? V`<div class="hinweis">${this._fehler}</div>` : V`<svg viewBox="${i} ${-a} ${l} ${u}" style=${`height:${s}px`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${$ ?? "Raumzonen"}>
            ${e?.hintergrund !== !1 && !e?.kompakt ? this._plaene().map((f) => this._renderPlan(f)) : p}
            ${t.map((f) => this._renderRaum(f, c))}
          </svg>`}
    </ha-card>`;
  }
  static {
    this.styles = ze`
    :host {
      --rz-bett: var(--purple-color, #926bc7);
      --rz-bereich: var(--teal-color, #009688);
      --rz-durchgang: var(--cyan-color, #00bcd4);
      --rz-tuer: var(--green-color, #4caf50);
      --rz-treppe: var(--green-color, #4caf50);
      --rz-stelle: var(--orange-color, #ff9800);
      --rz-hund: var(--amber-color, #ffc107);
      --rz-person: var(--teal-color, #009688);
      --rz-tier: var(--amber-color, #ffc107);
    }
    svg {
      display: block;
      width: 100%;
    }
    .plan {
      opacity: 0.55;
    }
    .umriss {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.6;
      stroke: var(--primary-text-color, #212121);
      stroke-opacity: 0.75;
      stroke-linejoin: round;
    }
    .umriss.da {
      fill: var(--rz-bereich);
      fill-opacity: 0.18;
    }
    .umriss.aus {
      stroke-dasharray: 12 8;
      stroke-opacity: 0.45;
    }
    .zone {
      stroke-width: 2px;
      vector-effect: non-scaling-stroke;
    }
    .figur {
      stroke: var(--card-background-color, #fff);
      stroke-width: 2px;
      vector-effect: non-scaling-stroke;
    }
    .figur.gehalten {
      opacity: 0.5;
    }
    text {
      text-anchor: middle;
      fill: var(--primary-text-color, #212121);
      paint-order: stroke;
      stroke: var(--card-background-color, #fff);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .name {
      font-weight: 600;
    }
    .kg {
      fill: var(--rz-tuer);
      font-weight: 700;
      text-anchor: middle;
    }
    .stand {
      fill: var(--secondary-text-color, #727272);
    }
    .stand.da {
      fill: var(--rz-bereich);
      font-weight: 600;
    }
    .zahl {
      font-weight: 700;
      fill: var(--secondary-text-color, #727272);
    }
    .zahl.da {
      fill: var(--rz-bereich);
    }
    .hinweis {
      padding: 16px;
      color: var(--secondary-text-color, #727272);
    }
  `;
  }
}
customElements.get("raumzonen-karte") || customElements.define("raumzonen-karte", lt);
window.customCards = window.customCards ?? [];
window.customCards.some((r) => r.type === "raumzonen-karte") || window.customCards.push({ type: "raumzonen-karte", name: "Raumzonen", description: "Raum oder Hausplan live: Zonen belegt/frei, Personen je Raum, Grundriss.", preview: !1 });
export {
  lt as RaumzonenKarte
};
