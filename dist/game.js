(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b2) => {
    for (var prop in b2 || (b2 = {}))
      if (__hasOwnProp.call(b2, prop))
        __defNormalProp(a, prop, b2[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b2)) {
        if (__propIsEnum.call(b2, prop))
          __defNormalProp(a, prop, b2[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b2) => __defProps(a, __getOwnPropDescs(b2));
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // node_modules/kaboom/dist/kaboom.mjs
  var Vt = Object.defineProperty;
  var Es = /* @__PURE__ */ __name((i, r, a) => r in i ? Vt(i, r, { enumerable: true, configurable: true, writable: true, value: a }) : i[r] = a, "Es");
  var c = /* @__PURE__ */ __name((i, r) => Vt(i, "name", { value: r, configurable: true }), "c");
  var Ss = /* @__PURE__ */ __name((i, r) => {
    for (var a in r)
      Vt(i, a, { get: r[a], enumerable: true });
  }, "Ss");
  var Q = /* @__PURE__ */ __name((i, r, a) => (Es(i, typeof r != "symbol" ? r + "" : r, a), a), "Q");
  var Cs = (() => {
    for (var i = new Uint8Array(128), r = 0; r < 64; r++)
      i[r < 26 ? r + 65 : r < 52 ? r + 71 : r < 62 ? r - 4 : r * 4 - 205] = r;
    return (a) => {
      for (var u = a.length, v = new Uint8Array((u - (a[u - 1] == "=") - (a[u - 2] == "=")) * 3 / 4 | 0), E = 0, p = 0; E < u; ) {
        var O = i[a.charCodeAt(E++)], P = i[a.charCodeAt(E++)], C = i[a.charCodeAt(E++)], S = i[a.charCodeAt(E++)];
        v[p++] = O << 2 | P >> 4, v[p++] = P << 4 | C >> 2, v[p++] = C << 6 | S;
      }
      return v;
    };
  })();
  function le(i) {
    return i * Math.PI / 180;
  }
  __name(le, "le");
  c(le, "deg2rad");
  function jt(i) {
    return i * 180 / Math.PI;
  }
  __name(jt, "jt");
  c(jt, "rad2deg");
  function re(i, r, a) {
    return r > a ? re(i, a, r) : Math.min(Math.max(i, r), a);
  }
  __name(re, "re");
  c(re, "clamp");
  function Ie(i, r, a) {
    return i + (r - i) * a;
  }
  __name(Ie, "Ie");
  c(Ie, "lerp");
  function mt(i, r, a, u, v) {
    return u + (i - r) / (a - r) * (v - u);
  }
  __name(mt, "mt");
  c(mt, "map");
  function In(i, r, a, u, v) {
    return re(mt(i, r, a, u, v), u, v);
  }
  __name(In, "In");
  c(In, "mapc");
  var Y = /* @__PURE__ */ __name(class {
    constructor(r = 0, a = r) {
      __publicField(this, "x", 0);
      __publicField(this, "y", 0);
      this.x = r, this.y = a;
    }
    static fromAngle(r) {
      let a = le(r);
      return new Y(Math.cos(a), Math.sin(a));
    }
    clone() {
      return new Y(this.x, this.y);
    }
    add(...r) {
      let a = b(...r);
      return new Y(this.x + a.x, this.y + a.y);
    }
    sub(...r) {
      let a = b(...r);
      return new Y(this.x - a.x, this.y - a.y);
    }
    scale(...r) {
      let a = b(...r);
      return new Y(this.x * a.x, this.y * a.y);
    }
    dist(...r) {
      let a = b(...r);
      return Math.sqrt((this.x - a.x) * (this.x - a.x) + (this.y - a.y) * (this.y - a.y));
    }
    sdist(...r) {
      let a = b(...r);
      return (this.x - a.x) * (this.x - a.x) + (this.y - a.y) * (this.y - a.y);
    }
    len() {
      return this.dist(new Y(0, 0));
    }
    unit() {
      let r = this.len();
      return r === 0 ? new Y(0) : this.scale(1 / r);
    }
    normal() {
      return new Y(this.y, -this.x);
    }
    dot(r) {
      return this.x * r.x + this.y * r.y;
    }
    angle(...r) {
      let a = b(...r);
      return jt(Math.atan2(this.y - a.y, this.x - a.x));
    }
    lerp(r, a) {
      return new Y(Ie(this.x, r.x, a), Ie(this.y, r.y, a));
    }
    isZero() {
      return this.x === 0 && this.y === 0;
    }
    toFixed(r) {
      return new Y(Number(this.x.toFixed(r)), Number(this.y.toFixed(r)));
    }
    transform(r) {
      return r.multVec2(this);
    }
    eq(r) {
      return this.x === r.x && this.y === r.y;
    }
    bbox() {
      return new L(this, 0, 0);
    }
    toString() {
      return `vec2(${this.x.toFixed(2)}, ${this.y.toFixed(2)})`;
    }
  }, "Y");
  var w = Y;
  c(w, "Vec2"), Q(w, "LEFT", new Y(-1, 0)), Q(w, "RIGHT", new Y(1, 0)), Q(w, "UP", new Y(0, -1)), Q(w, "DOWN", new Y(0, 1));
  function b(...i) {
    if (i.length === 1) {
      if (i[0] instanceof w)
        return b(i[0].x, i[0].y);
      if (Array.isArray(i[0]) && i[0].length === 2)
        return b(...i[0]);
    }
    return new w(...i);
  }
  __name(b, "b");
  c(b, "vec2");
  var ae = /* @__PURE__ */ __name(class {
    constructor(r, a, u) {
      __publicField(this, "r", 255);
      __publicField(this, "g", 255);
      __publicField(this, "b", 255);
      this.r = re(r, 0, 255), this.g = re(a, 0, 255), this.b = re(u, 0, 255);
    }
    static fromArray(r) {
      return new ae(r[0], r[1], r[2]);
    }
    static fromHex(r) {
      if (typeof r == "number")
        return new ae(r >> 16 & 255, r >> 8 & 255, r >> 0 & 255);
      {
        let a = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(r);
        return new ae(parseInt(a[1], 16), parseInt(a[2], 16), parseInt(a[3], 16));
      }
    }
    static fromHSL(r, a, u) {
      if (a == 0)
        return T(255 * u, 255 * u, 255 * u);
      let v = c((S, j, U) => (U < 0 && (U += 1), U > 1 && (U -= 1), U < 1 / 6 ? S + (j - S) * 6 * U : U < 1 / 2 ? j : U < 2 / 3 ? S + (j - S) * (2 / 3 - U) * 6 : S), "hue2rgb"), E = u < 0.5 ? u * (1 + a) : u + a - u * a, p = 2 * u - E, O = v(p, E, r + 1 / 3), P = v(p, E, r), C = v(p, E, r - 1 / 3);
      return new ae(Math.round(O * 255), Math.round(P * 255), Math.round(C * 255));
    }
    clone() {
      return new ae(this.r, this.g, this.b);
    }
    lighten(r) {
      return new ae(this.r + r, this.g + r, this.b + r);
    }
    darken(r) {
      return this.lighten(-r);
    }
    invert() {
      return new ae(255 - this.r, 255 - this.g, 255 - this.b);
    }
    mult(r) {
      return new ae(this.r * r.r / 255, this.g * r.g / 255, this.b * r.b / 255);
    }
    eq(r) {
      return this.r === r.r && this.g === r.g && this.b === r.b;
    }
    toString() {
      return `rgb(${this.r}, ${this.g}, ${this.b})`;
    }
    toHex() {
      return "#" + ((1 << 24) + (this.r << 16) + (this.g << 8) + this.b).toString(16).slice(1);
    }
  }, "ae");
  var A = ae;
  c(A, "Color"), Q(A, "RED", T(255, 0, 0)), Q(A, "GREEN", T(0, 255, 0)), Q(A, "BLUE", T(0, 0, 255)), Q(A, "YELLOW", T(255, 255, 0)), Q(A, "MAGENTA", T(255, 0, 255)), Q(A, "CYAN", T(0, 255, 255)), Q(A, "WHITE", T(255, 255, 255)), Q(A, "BLACK", T(0, 0, 0));
  function T(...i) {
    if (i.length === 0)
      return new A(255, 255, 255);
    if (i.length === 1) {
      if (i[0] instanceof A)
        return i[0].clone();
      if (Array.isArray(i[0]) && i[0].length === 3)
        return A.fromArray(i[0]);
    }
    return new A(...i);
  }
  __name(T, "T");
  c(T, "rgb");
  var Gn = c((i, r, a) => A.fromHSL(i, r, a), "hsl2rgb");
  var G = /* @__PURE__ */ __name(class {
    constructor(r, a, u, v) {
      __publicField(this, "x", 0);
      __publicField(this, "y", 0);
      __publicField(this, "w", 1);
      __publicField(this, "h", 1);
      this.x = r, this.y = a, this.w = u, this.h = v;
    }
    scale(r) {
      return new G(this.x + this.w * r.x, this.y + this.h * r.y, this.w * r.w, this.h * r.h);
    }
    clone() {
      return new G(this.x, this.y, this.w, this.h);
    }
    eq(r) {
      return this.x === r.x && this.y === r.y && this.w === r.w && this.h === r.h;
    }
    toString() {
      return `quad(${this.x}, ${this.y}, ${this.w}, ${this.h})`;
    }
  }, "G");
  c(G, "Quad");
  function Vn(i, r, a, u) {
    return new G(i, r, a, u);
  }
  __name(Vn, "Vn");
  c(Vn, "quad");
  var B = /* @__PURE__ */ __name(class {
    constructor(r) {
      __publicField(this, "m", [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
      r && (this.m = r);
    }
    static translate(r) {
      return new B([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, r.x, r.y, 0, 1]);
    }
    static scale(r) {
      return new B([r.x, 0, 0, 0, 0, r.y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    static rotateX(r) {
      r = le(-r);
      let a = Math.cos(r), u = Math.sin(r);
      return new B([1, 0, 0, 0, 0, a, -u, 0, 0, u, a, 0, 0, 0, 0, 1]);
    }
    static rotateY(r) {
      r = le(-r);
      let a = Math.cos(r), u = Math.sin(r);
      return new B([a, 0, u, 0, 0, 1, 0, 0, -u, 0, a, 0, 0, 0, 0, 1]);
    }
    static rotateZ(r) {
      r = le(-r);
      let a = Math.cos(r), u = Math.sin(r);
      return new B([a, -u, 0, 0, u, a, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    translate(r) {
      return this.m[12] += this.m[0] * r.x + this.m[4] * r.y, this.m[13] += this.m[1] * r.x + this.m[5] * r.y, this.m[14] += this.m[2] * r.x + this.m[6] * r.y, this.m[15] += this.m[3] * r.x + this.m[7] * r.y, this;
    }
    scale(r) {
      return this.m[0] *= r.x, this.m[4] *= r.y, this.m[1] *= r.x, this.m[5] *= r.y, this.m[2] *= r.x, this.m[6] *= r.y, this.m[3] *= r.x, this.m[7] *= r.y, this;
    }
    rotate(r) {
      r = le(-r);
      let a = Math.cos(r), u = Math.sin(r), v = this.m[0], E = this.m[1], p = this.m[4], O = this.m[5];
      return this.m[0] = v * a + E * u, this.m[1] = -v * u + E * a, this.m[4] = p * a + O * u, this.m[5] = -p * u + O * a, this;
    }
    mult(r) {
      let a = [];
      for (let u = 0; u < 4; u++)
        for (let v = 0; v < 4; v++)
          a[u * 4 + v] = this.m[0 * 4 + v] * r.m[u * 4 + 0] + this.m[1 * 4 + v] * r.m[u * 4 + 1] + this.m[2 * 4 + v] * r.m[u * 4 + 2] + this.m[3 * 4 + v] * r.m[u * 4 + 3];
      return new B(a);
    }
    multVec2(r) {
      return new w(r.x * this.m[0] + r.y * this.m[4] + this.m[12], r.x * this.m[1] + r.y * this.m[5] + this.m[13]);
    }
    invert() {
      let r = [], a = this.m[10] * this.m[15] - this.m[14] * this.m[11], u = this.m[9] * this.m[15] - this.m[13] * this.m[11], v = this.m[9] * this.m[14] - this.m[13] * this.m[10], E = this.m[8] * this.m[15] - this.m[12] * this.m[11], p = this.m[8] * this.m[14] - this.m[12] * this.m[10], O = this.m[8] * this.m[13] - this.m[12] * this.m[9], P = this.m[6] * this.m[15] - this.m[14] * this.m[7], C = this.m[5] * this.m[15] - this.m[13] * this.m[7], S = this.m[5] * this.m[14] - this.m[13] * this.m[6], j = this.m[4] * this.m[15] - this.m[12] * this.m[7], U = this.m[4] * this.m[14] - this.m[12] * this.m[6], m = this.m[5] * this.m[15] - this.m[13] * this.m[7], q = this.m[4] * this.m[13] - this.m[12] * this.m[5], _ = this.m[6] * this.m[11] - this.m[10] * this.m[7], et = this.m[5] * this.m[11] - this.m[9] * this.m[7], Ue = this.m[5] * this.m[10] - this.m[9] * this.m[6], xe = this.m[4] * this.m[11] - this.m[8] * this.m[7], tt = this.m[4] * this.m[10] - this.m[8] * this.m[6], nt = this.m[4] * this.m[9] - this.m[8] * this.m[5];
      r[0] = this.m[5] * a - this.m[6] * u + this.m[7] * v, r[4] = -(this.m[4] * a - this.m[6] * E + this.m[7] * p), r[8] = this.m[4] * u - this.m[5] * E + this.m[7] * O, r[12] = -(this.m[4] * v - this.m[5] * p + this.m[6] * O), r[1] = -(this.m[1] * a - this.m[2] * u + this.m[3] * v), r[5] = this.m[0] * a - this.m[2] * E + this.m[3] * p, r[9] = -(this.m[0] * u - this.m[1] * E + this.m[3] * O), r[13] = this.m[0] * v - this.m[1] * p + this.m[2] * O, r[2] = this.m[1] * P - this.m[2] * C + this.m[3] * S, r[6] = -(this.m[0] * P - this.m[2] * j + this.m[3] * U), r[10] = this.m[0] * m - this.m[1] * j + this.m[3] * q, r[14] = -(this.m[0] * S - this.m[1] * U + this.m[2] * q), r[3] = -(this.m[1] * _ - this.m[2] * et + this.m[3] * Ue), r[7] = this.m[0] * _ - this.m[2] * xe + this.m[3] * tt, r[11] = -(this.m[0] * et - this.m[1] * xe + this.m[3] * nt), r[15] = this.m[0] * Ue - this.m[1] * tt + this.m[2] * nt;
      let Ee = this.m[0] * r[0] + this.m[1] * r[4] + this.m[2] * r[8] + this.m[3] * r[12];
      for (let je = 0; je < 4; je++)
        for (let _e = 0; _e < 4; _e++)
          r[je * 4 + _e] *= 1 / Ee;
      return new B(r);
    }
    clone() {
      return new B([...this.m]);
    }
    toString() {
      return this.m.toString();
    }
  }, "B");
  c(B, "Mat4");
  function _t(i, r, a, u = Math.sin) {
    return i + (u(a) + 1) / 2 * (r - i);
  }
  __name(_t, "_t");
  c(_t, "wave");
  var Ts = 1103515245;
  var As = 12345;
  var Ln = 2147483648;
  var Le = /* @__PURE__ */ __name(class {
    constructor(r) {
      __publicField(this, "seed");
      this.seed = r;
    }
    gen() {
      return this.seed = (Ts * this.seed + As) % Ln, this.seed / Ln;
    }
    genNumber(r, a) {
      return r + this.gen() * (a - r);
    }
    genVec2(r, a) {
      return new w(this.genNumber(r.x, a.x), this.genNumber(r.y, a.y));
    }
    genColor(r, a) {
      return new A(this.genNumber(r.r, a.r), this.genNumber(r.g, a.g), this.genNumber(r.b, a.b));
    }
    genAny(...r) {
      if (r.length === 0)
        return this.gen();
      if (r.length === 1) {
        if (typeof r[0] == "number")
          return this.genNumber(0, r[0]);
        if (r[0] instanceof w)
          return this.genVec2(b(0, 0), r[0]);
        if (r[0] instanceof A)
          return this.genColor(T(0, 0, 0), r[0]);
      } else if (r.length === 2) {
        if (typeof r[0] == "number" && typeof r[1] == "number")
          return this.genNumber(r[0], r[1]);
        if (r[0] instanceof w && r[1] instanceof w)
          return this.genVec2(r[0], r[1]);
        if (r[0] instanceof A && r[1] instanceof A)
          return this.genColor(r[0], r[1]);
      }
    }
  }, "Le");
  c(Le, "RNG");
  var kt = new Le(Date.now());
  function kn(i) {
    return i != null && (kt.seed = i), kt.seed;
  }
  __name(kn, "kn");
  c(kn, "randSeed");
  function Je(...i) {
    return kt.genAny(...i);
  }
  __name(Je, "Je");
  c(Je, "rand");
  function Nt(...i) {
    return Math.floor(Je(...i));
  }
  __name(Nt, "Nt");
  c(Nt, "randi");
  function jn(i) {
    return Je() <= i;
  }
  __name(jn, "jn");
  c(jn, "chance");
  function _n(i) {
    return i[Nt(i.length)];
  }
  __name(_n, "_n");
  c(_n, "choose");
  function Nn(i, r) {
    return i.pos.x + i.width > r.pos.x && i.pos.x < r.pos.x + r.width && i.pos.y + i.height > r.pos.y && i.pos.y < r.pos.y + r.height;
  }
  __name(Nn, "Nn");
  c(Nn, "testRectRect");
  function Os(i, r) {
    if (i.p1.x === i.p2.x && i.p1.y === i.p2.y || r.p1.x === r.p2.x && r.p1.y === r.p2.y)
      return null;
    let a = (r.p2.y - r.p1.y) * (i.p2.x - i.p1.x) - (r.p2.x - r.p1.x) * (i.p2.y - i.p1.y);
    if (a === 0)
      return null;
    let u = ((r.p2.x - r.p1.x) * (i.p1.y - r.p1.y) - (r.p2.y - r.p1.y) * (i.p1.x - r.p1.x)) / a, v = ((i.p2.x - i.p1.x) * (i.p1.y - r.p1.y) - (i.p2.y - i.p1.y) * (i.p1.x - r.p1.x)) / a;
    return u < 0 || u > 1 || v < 0 || v > 1 ? null : u;
  }
  __name(Os, "Os");
  c(Os, "testLineLineT");
  function Be(i, r) {
    let a = Os(i, r);
    return a ? b(i.p1.x + a * (i.p2.x - i.p1.x), i.p1.y + a * (i.p2.y - i.p1.y)) : null;
  }
  __name(Be, "Be");
  c(Be, "testLineLine");
  function Hn(i, r) {
    if (Ge(i, r.p1) || Ge(i, r.p2))
      return true;
    let a = i.points();
    return !!Be(r, new ne(a[0], a[1])) || !!Be(r, new ne(a[1], a[2])) || !!Be(r, new ne(a[2], a[3])) || !!Be(r, new ne(a[3], a[0]));
  }
  __name(Hn, "Hn");
  c(Hn, "testRectLine");
  function Ge(i, r) {
    return r.x > i.pos.x && r.x < i.pos.x + i.width && r.y > i.pos.y && r.y < i.pos.y + i.height;
  }
  __name(Ge, "Ge");
  c(Ge, "testRectPoint");
  function qn(i, r) {
    return i.center.sdist(r) < i.radius * i.radius;
  }
  __name(qn, "qn");
  c(qn, "testCirclePoint");
  function $n(i, r) {
    let a = false, u = i.pts;
    for (let v = 0, E = u.length - 1; v < u.length; E = v++)
      u[v].y > r.y != u[E].y > r.y && r.x < (u[E].x - u[v].x) * (r.y - u[v].y) / (u[E].y - u[v].y) + u[v].x && (a = !a);
    return a;
  }
  __name($n, "$n");
  c($n, "testPolygonPoint");
  var ne = /* @__PURE__ */ __name(class {
    constructor(r, a) {
      __publicField(this, "p1");
      __publicField(this, "p2");
      this.p1 = r.clone(), this.p2 = a.clone();
    }
    transform(r) {
      return new ne(r.multVec2(this.p1), r.multVec2(this.p2));
    }
    bbox() {
      return L.fromPoints(this.p1, this.p2);
    }
    area() {
      return this.p1.dist(this.p2);
    }
    clone() {
      return new ne(this.p1, this.p2);
    }
  }, "ne");
  c(ne, "Line");
  var L = /* @__PURE__ */ __name(class {
    constructor(r, a, u) {
      __publicField(this, "pos");
      __publicField(this, "width");
      __publicField(this, "height");
      this.pos = r.clone(), this.width = a, this.height = u;
    }
    static fromPoints(r, a) {
      return new L(r.clone(), a.x - r.x, a.y - r.y);
    }
    center() {
      return new w(this.pos.x + this.width / 2, this.pos.y + this.height / 2);
    }
    points() {
      return [this.pos, this.pos.add(this.width, 0), this.pos.add(this.width, this.height), this.pos.add(0, this.height)];
    }
    transform(r) {
      return new se(this.points().map((a) => r.multVec2(a)));
    }
    bbox() {
      return this.clone();
    }
    area() {
      return this.width * this.height;
    }
    clone() {
      return new L(this.pos.clone(), this.width, this.height);
    }
    distToPoint(r) {
      return Math.sqrt(this.sdistToPoint(r));
    }
    sdistToPoint(r) {
      let a = this.pos, u = this.pos.add(this.width, this.height), v = Math.max(a.x - r.x, 0, r.x - u.x), E = Math.max(a.y - r.y, 0, r.y - u.y);
      return v * v + E * E;
    }
  }, "L");
  c(L, "Rect");
  var he = /* @__PURE__ */ __name(class {
    constructor(r, a) {
      __publicField(this, "center");
      __publicField(this, "radius");
      this.center = r.clone(), this.radius = a;
    }
    transform(r) {
      return new ve(this.center, this.radius, this.radius).transform(r);
    }
    bbox() {
      return L.fromPoints(this.center.sub(b(this.radius)), this.center.add(b(this.radius)));
    }
    area() {
      return this.radius * this.radius * Math.PI;
    }
    clone() {
      return new he(this.center, this.radius);
    }
  }, "he");
  c(he, "Circle");
  var ve = /* @__PURE__ */ __name(class {
    constructor(r, a, u) {
      __publicField(this, "center");
      __publicField(this, "radiusX");
      __publicField(this, "radiusY");
      this.center = r.clone(), this.radiusX = a, this.radiusY = u;
    }
    transform(r) {
      return new ve(r.multVec2(this.center), r.m[0] * this.radiusX, r.m[5] * this.radiusY);
    }
    bbox() {
      return L.fromPoints(this.center.sub(b(this.radiusX, this.radiusY)), this.center.add(b(this.radiusX, this.radiusY)));
    }
    area() {
      return this.radiusX * this.radiusY * Math.PI;
    }
    clone() {
      return new ve(this.center, this.radiusX, this.radiusY);
    }
  }, "ve");
  c(ve, "Ellipse");
  var se = /* @__PURE__ */ __name(class {
    constructor(r) {
      __publicField(this, "pts");
      if (r.length < 3)
        throw new Error("Polygons should have at least 3 vertices");
      this.pts = r;
    }
    transform(r) {
      return new se(this.pts.map((a) => r.multVec2(a)));
    }
    bbox() {
      let r = b(Number.MAX_VALUE), a = b(-Number.MAX_VALUE);
      for (let u of this.pts)
        r.x = Math.min(r.x, u.x), a.x = Math.max(a.x, u.x), r.y = Math.min(r.y, u.y), a.y = Math.max(a.y, u.y);
      return L.fromPoints(r, a);
    }
    area() {
      let r = 0, a = this.pts.length;
      for (let u = 0; u < a; u++) {
        let v = this.pts[u], E = this.pts[(u + 1) % a];
        r += v.x * E.y * 0.5, r -= E.x * v.y * 0.5;
      }
      return Math.abs(r);
    }
    clone() {
      return new se(this.pts.map((r) => r.clone()));
    }
  }, "se");
  c(se, "Polygon");
  function zn(i, r) {
    let a = Number.MAX_VALUE, u = b(0);
    for (let v of [i, r])
      for (let E = 0; E < v.pts.length; E++) {
        let p = v.pts[E], P = v.pts[(E + 1) % v.pts.length].sub(p).normal().unit(), C = Number.MAX_VALUE, S = -Number.MAX_VALUE;
        for (let q = 0; q < i.pts.length; q++) {
          let _ = i.pts[q].dot(P);
          C = Math.min(C, _), S = Math.max(S, _);
        }
        let j = Number.MAX_VALUE, U = -Number.MAX_VALUE;
        for (let q = 0; q < r.pts.length; q++) {
          let _ = r.pts[q].dot(P);
          j = Math.min(j, _), U = Math.max(U, _);
        }
        let m = Math.min(S, U) - Math.max(C, j);
        if (m < 0)
          return null;
        if (m < Math.abs(a)) {
          let q = U - C, _ = j - S;
          a = Math.abs(q) < Math.abs(_) ? q : _, u = P.scale(a);
        }
      }
    return u;
  }
  __name(zn, "zn");
  c(zn, "sat");
  var pt = 2.5949095;
  var Yn = 1.70158 + 1;
  var Xn = 2 * Math.PI / 3;
  var Kn = 2 * Math.PI / 4.5;
  var gt = { linear: (i) => i, easeInSine: (i) => 1 - Math.cos(i * Math.PI / 2), easeOutSine: (i) => Math.sin(i * Math.PI / 2), easeInOutSine: (i) => -(Math.cos(Math.PI * i) - 1) / 2, easeInQuad: (i) => i * i, easeOutQuad: (i) => 1 - (1 - i) * (1 - i), easeInOutQuad: (i) => i < 0.5 ? 2 * i * i : 1 - Math.pow(-2 * i + 2, 2) / 2, easeInCubic: (i) => i * i * i, easeOutCubic: (i) => 1 - Math.pow(1 - i, 3), easeInOutCubic: (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, easeInQuart: (i) => i * i * i * i, easeOutQuart: (i) => 1 - Math.pow(1 - i, 4), easeInOutQuart: (i) => i < 0.5 ? 8 * i * i * i * i : 1 - Math.pow(-2 * i + 2, 4) / 2, easeInQuint: (i) => i * i * i * i * i, easeOutQuint: (i) => 1 - Math.pow(1 - i, 5), easeInOutQuint: (i) => i < 0.5 ? 16 * i * i * i * i * i : 1 - Math.pow(-2 * i + 2, 5) / 2, easeInExpo: (i) => i === 0 ? 0 : Math.pow(2, 10 * i - 10), easeOutExpo: (i) => i === 1 ? 1 : 1 - Math.pow(2, -10 * i), easeInOutExpo: (i) => i === 0 ? 0 : i === 1 ? 1 : i < 0.5 ? Math.pow(2, 20 * i - 10) / 2 : (2 - Math.pow(2, -20 * i + 10)) / 2, easeInCirc: (i) => 1 - Math.sqrt(1 - Math.pow(i, 2)), easeOutCirc: (i) => Math.sqrt(1 - Math.pow(i - 1, 2)), easeInOutCirc: (i) => i < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * i, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * i + 2, 2)) + 1) / 2, easeInBack: (i) => Yn * i * i * i - 1.70158 * i * i, easeOutBack: (i) => 1 + Yn * Math.pow(i - 1, 3) + 1.70158 * Math.pow(i - 1, 2), easeInOutBack: (i) => i < 0.5 ? Math.pow(2 * i, 2) * ((pt + 1) * 2 * i - pt) / 2 : (Math.pow(2 * i - 2, 2) * ((pt + 1) * (i * 2 - 2) + pt) + 2) / 2, easeInElastic: (i) => i === 0 ? 0 : i === 1 ? 1 : -Math.pow(2, 10 * i - 10) * Math.sin((i * 10 - 10.75) * Xn), easeOutElastic: (i) => i === 0 ? 0 : i === 1 ? 1 : Math.pow(2, -10 * i) * Math.sin((i * 10 - 0.75) * Xn) + 1, easeInOutElastic: (i) => i === 0 ? 0 : i === 1 ? 1 : i < 0.5 ? -(Math.pow(2, 20 * i - 10) * Math.sin((20 * i - 11.125) * Kn)) / 2 : Math.pow(2, -20 * i + 10) * Math.sin((20 * i - 11.125) * Kn) / 2 + 1, easeInBounce: (i) => 1 - gt.easeOutBounce(1 - i), easeOutBounce: (i) => i < 1 / 2.75 ? 7.5625 * i * i : i < 2 / 2.75 ? 7.5625 * (i -= 1.5 / 2.75) * i + 0.75 : i < 2.5 / 2.75 ? 7.5625 * (i -= 2.25 / 2.75) * i + 0.9375 : 7.5625 * (i -= 2.625 / 2.75) * i + 0.984375, easeInOutBounce: (i) => i < 0.5 ? (1 - gt.easeOutBounce(1 - 2 * i)) / 2 : (1 + gt.easeOutBounce(2 * i - 1)) / 2 };
  var Qe = gt;
  var ye = /* @__PURE__ */ __name(class extends Map {
    constructor(...r) {
      super(...r);
      __publicField(this, "lastID");
      this.lastID = 0;
    }
    push(r) {
      let a = this.lastID;
      return this.set(a, r), this.lastID++, a;
    }
    pushd(r) {
      let a = this.push(r);
      return () => this.delete(a);
    }
  }, "ye");
  c(ye, "IDList");
  var Z = /* @__PURE__ */ __name(class {
    constructor() {
      __publicField(this, "handlers", new ye());
    }
    add(r) {
      let u = { paused: false, cancel: this.handlers.pushd((...v) => {
        u.paused || r(...v);
      }) };
      return u;
    }
    addOnce(r) {
      let a = this.add((...u) => {
        a.cancel(), r(...u);
      });
      return a;
    }
    next() {
      return new Promise((r) => this.addOnce(r));
    }
    trigger(...r) {
      this.handlers.forEach((a) => a(...r));
    }
    numListeners() {
      return this.handlers.size;
    }
  }, "Z");
  c(Z, "Event");
  var ue = /* @__PURE__ */ __name(class {
    constructor() {
      __publicField(this, "handlers", /* @__PURE__ */ new Map());
    }
    on(r, a) {
      return this.handlers.get(r) || this.handlers.set(r, new Z()), this.handlers.get(r).add(a);
    }
    onOnce(r, a) {
      let u = this.on(r, (...v) => {
        u.cancel(), a(...v);
      });
      return u;
    }
    next(r) {
      return new Promise((a) => {
        this.onOnce(r, a);
      });
    }
    trigger(r, ...a) {
      this.handlers.get(r) && this.handlers.get(r).trigger(...a);
    }
    remove(r) {
      this.handlers.delete(r);
    }
    clear() {
      this.handlers = /* @__PURE__ */ new Map();
    }
    numListeners(r) {
      var _a, _b;
      return (_b = (_a = this.handlers.get(r)) == null ? void 0 : _a.numListeners()) != null ? _b : 0;
    }
  }, "ue");
  c(ue, "EventHandler");
  function Ht(i, r) {
    let a = typeof i, u = typeof r;
    if (a !== u)
      return false;
    if (a === "object" && u === "object" && i !== null && r !== null) {
      let v = Object.keys(i), E = Object.keys(r);
      if (v.length !== E.length)
        return false;
      for (let p of v) {
        let O = i[p], P = r[p];
        if (!(typeof O == "function" && typeof P == "function") && !Ht(O, P))
          return false;
      }
      return true;
    }
    return i === r;
  }
  __name(Ht, "Ht");
  c(Ht, "deepEq");
  function Rs(i) {
    let r = window.atob(i), a = r.length, u = new Uint8Array(a);
    for (let v = 0; v < a; v++)
      u[v] = r.charCodeAt(v);
    return u.buffer;
  }
  __name(Rs, "Rs");
  c(Rs, "base64ToArrayBuffer");
  function Wn(i) {
    return Rs(i.split(",")[1]);
  }
  __name(Wn, "Wn");
  c(Wn, "dataURLToArrayBuffer");
  function wt(i, r) {
    let a = document.createElement("a");
    a.href = r, a.download = i, a.click();
  }
  __name(wt, "wt");
  c(wt, "download");
  function qt(i, r) {
    wt(i, "data:text/plain;charset=utf-8," + r);
  }
  __name(qt, "qt");
  c(qt, "downloadText");
  function Jn(i, r) {
    qt(i, JSON.stringify(r));
  }
  __name(Jn, "Jn");
  c(Jn, "downloadJSON");
  function $t(i, r) {
    let a = URL.createObjectURL(r);
    wt(i, a), URL.revokeObjectURL(a);
  }
  __name($t, "$t");
  c($t, "downloadBlob");
  function zt(i) {
    return i.match(/^data:\w+\/\w+;base64,.+/);
  }
  __name(zt, "zt");
  c(zt, "isDataURL");
  var Qn = (() => {
    let i = 0;
    return () => i++;
  })();
  function Yt(i, r, a) {
    a = a.sort((C, S) => S.height - C.height);
    let u = [], v = [], E = 0, p = 0, O = 0, P = false;
    for (let C = 0; C < a.length; C++) {
      let S = a[C];
      if (S.width > i) {
        v.push(S);
        continue;
      }
      if (E + S.width > i && (E = 0, p += O, O = 0), p + S.height > r) {
        v.push(...a.slice(C)), P = true;
        break;
      }
      u.push({ x: E, y: p, width: S.width, height: S.height, data: S.data }), E += S.width, S.height > O && (O = S.height);
    }
    return { packed: u, failed: v, isFull: P };
  }
  __name(Yt, "Yt");
  c(Yt, "packRects");
  var Ve = /* @__PURE__ */ __name(class {
    constructor() {
      __publicField(this, "dts", []);
      __publicField(this, "timer", 0);
      __publicField(this, "fps", 0);
    }
    tick(r) {
      this.dts.push(r), this.timer += r, this.timer >= 1 && (this.timer = 0, this.fps = Math.round(1 / (this.dts.reduce((a, u) => a + u) / this.dts.length)), this.dts = []);
    }
  }, "Ve");
  c(Ve, "FPSCounter");
  var fe = /* @__PURE__ */ __name(class {
    constructor(r, a) {
      __publicField(this, "time");
      __publicField(this, "action");
      __publicField(this, "finished", false);
      __publicField(this, "paused", false);
      this.time = r, this.action = a;
    }
    tick(r) {
      return this.finished || this.paused ? false : (this.time -= r, this.time <= 0 ? (this.action(), this.finished = true, this.time = 0, true) : false);
    }
    reset(r) {
      this.time = r, this.finished = false;
    }
  }, "fe");
  c(fe, "Timer");
  var Zn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD0AAAA1CAYAAADyMeOEAAAAAXNSR0IArs4c6QAAAoVJREFUaIHdm7txwkAQhheGAqACiCHzOKQDQrqgILpwSAeEDBnEUAF0gCMxZ7G72qce/mec2Lpf9+3unaS78wgSNZ8uX5729+d1FNWXUuGmXlBOUUEIMckEpeQJgBu6C+BSFngztBR2vd+ovY+7g+p6LbgaWgJrAeUkDYIUXgXdBBwNi6kpABJwMTQH3AZsXRR8GHTfgEth8E3gjdAUcNewpbTgY85sCMCUuOokozE0YM0YRzM9NGAAXd8+omAF5h4lnmBRvpSnZHyLoLEbaN+aKB9KWv/KWw0tAbbANnlG+UvB2dm77NxxdwgBpjrF/d7rW9cbmpvio2A5z8iAYpVU8pGZlo6/2+MSco2lHfd3rv9jAP038e1xef9o2mjvYb2OqpqKE81028/jeietlSEVO5FRWsxWsJit1G3aFpW8iWe5RwpiCZAk25QvV6nz6fIlynRGuTd5WqpJ4guAlDfVKBK87hXljflgv1ON6fV+4+5gVlA17SfeG0heKqQd4l4jI/wrmaA9N9R4ar+wpHJDZyrrfcH0nB66PqAzPi76pn+faSyJk/vzOorYhGurQrzj/P68jtBMawHaHBIR9xoD5O34dy0qQOSYHvqExq2TpT2nf76+w7y251OYF0CRaU+J920TwLUa6inx6OxE6g80lu2ux7Y2eJLF/rCXE6zEPdnenk9o+4ih9AEdnW2q81HXl5LuU6OTl2fXUhqganbXAGq3g6jJOWV/OnoesO6YqqEB/GdNsjf7uHtwj2DzmRNpp7iOZfm6D9oAxB6Yi1gC4oIYeo4MIPdopEQRB+cAko5J1tW386HpB2Kz1eop4Epdwls/kgZ1sh8gZsEjdcWkr//D8Qu3Z3l5Nl1NtAAAAABJRU5ErkJggg==";
  var Ds = {};
  Ss(Ds, { default: () => Xt });
  var Xt = Cs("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L5QNSqT5iiySS9Ja2SV//5ME0ak//+4KgAAABgQBAADAMDgYCAEgCteQ0fZH6+ICXA357+MPfhR/+ywRf/U///LVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+5JknQAFoWhGLm5gBClBmT3GiAAAAAGkHAAAIAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
  var er = "data:image/png;base64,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";
  var tr = "data:image/png;base64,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";
  var Ls = "3000.0.0-alpha.22";
  var nr = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", " ": "space" };
  var Is = /* @__PURE__ */ new Set([" ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab"]);
  var rr = ["left", "middle", "right", "back", "forward"];
  var ir = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
  var sr = 0;
  var or = 3;
  var Gs = 0;
  var Vs = 3;
  var ks = -1200;
  var js = 1200;
  var bt = "topleft";
  var ar = 64;
  var _s = "monospace";
  var vt = "monospace";
  var Ns = 36;
  var ur = 64;
  var cr = 256;
  var lr = 2048;
  var hr = 2048;
  var Hs = 2048;
  var qs = 2048;
  var dr = 0.1;
  var $s = 1;
  var pr = [{ name: "a_pos", size: 2 }, { name: "a_uv", size: 2 }, { name: "a_color", size: 4 }];
  var yt = pr.reduce((i, r) => i + r.size, 0);
  var gr = 2048;
  var fr = gr * 4 * yt;
  var mr = gr * 6;
  var zs = `
attribute vec2 a_pos;
attribute vec2 a_uv;
attribute vec4 a_color;

varying vec2 v_pos;
varying vec2 v_uv;
varying vec4 v_color;

vec4 def_vert() {
	return vec4(a_pos, 0.0, 1.0);
}

{{user}}

void main() {
	vec4 pos = vert(a_pos, a_uv, a_color);
	v_pos = a_pos;
	v_uv = a_uv;
	v_color = a_color;
	gl_Position = pos;
}
`;
  var Ys = `
precision mediump float;

varying vec2 v_pos;
varying vec2 v_uv;
varying vec4 v_color;

uniform sampler2D u_tex;

vec4 def_frag() {
	return v_color * texture2D(u_tex, v_uv);
}

{{user}}

void main() {
	gl_FragColor = frag(v_pos, v_uv, v_color, u_tex);
	if (gl_FragColor.a == 0.0) {
		discard;
	}
}
`;
  var Kt = `
vec4 vert(vec2 pos, vec2 uv, vec4 color) {
	return def_vert();
}
`;
  var Wt = `
vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
	return def_frag();
}
`;
  var Xs = /* @__PURE__ */ new Set(["id", "require"]);
  var Ks = /* @__PURE__ */ new Set(["add", "update", "draw", "destroy", "inspect", "drawInspect"]);
  function Ws(i) {
    i.requestFullscreen ? i.requestFullscreen() : i.webkitRequestFullscreen && i.webkitRequestFullscreen();
  }
  __name(Ws, "Ws");
  c(Ws, "enterFullscreen");
  function Js() {
    document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullScreen && document.webkitExitFullScreen();
  }
  __name(Js, "Js");
  c(Js, "exitFullscreen");
  function Qs() {
    return document.fullscreenElement || document.webkitFullscreenElement;
  }
  __name(Qs, "Qs");
  c(Qs, "getFullscreenElement");
  function Ze(i) {
    switch (i) {
      case "topleft":
        return new w(-1, -1);
      case "top":
        return new w(0, -1);
      case "topright":
        return new w(1, -1);
      case "left":
        return new w(-1, 0);
      case "center":
        return new w(0, 0);
      case "right":
        return new w(1, 0);
      case "botleft":
        return new w(-1, 1);
      case "bot":
        return new w(0, 1);
      case "botright":
        return new w(1, 1);
      default:
        return i;
    }
  }
  __name(Ze, "Ze");
  c(Ze, "anchorPt");
  function Zs(i) {
    switch (i) {
      case "left":
        return 0;
      case "center":
        return 0.5;
      case "right":
        return 1;
      default:
        return 0;
    }
  }
  __name(Zs, "Zs");
  c(Zs, "alignPt");
  function Jt(i) {
    return i.createBuffer(1, 1, 44100);
  }
  __name(Jt, "Jt");
  c(Jt, "createEmptyAudioBuffer");
  var ke = /* @__PURE__ */ __name(class {
    constructor() {
      __publicField(this, "pressed", /* @__PURE__ */ new Set([]));
      __publicField(this, "pressedRepeat", /* @__PURE__ */ new Set([]));
      __publicField(this, "released", /* @__PURE__ */ new Set([]));
      __publicField(this, "down", /* @__PURE__ */ new Set([]));
    }
    update() {
      this.pressed.clear(), this.released.clear(), this.pressedRepeat.clear();
    }
    press(r) {
      this.pressed.add(r), this.pressedRepeat.add(r), this.down.add(r);
    }
    pressRepeat(r) {
      this.pressedRepeat.add(r);
    }
    release(r) {
      this.down.delete(r), this.pressed.delete(r), this.released.add(r);
    }
  }, "ke");
  c(ke, "ButtonState");
  var Ro = c((i = {}) => {
    let r = [], a = (() => {
      var _a, _b, _c;
      let e = (_a = i.root) != null ? _a : document.body;
      e === document.body && (document.body.style.width = "100%", document.body.style.height = "100%", document.body.style.margin = "0px", document.documentElement.style.width = "100%", document.documentElement.style.height = "100%");
      let t = (_b = i.canvas) != null ? _b : (() => {
        let M = document.createElement("canvas");
        return e.appendChild(M), M;
      })(), n = (_c = i.scale) != null ? _c : 1, s = !(i.width && i.height && !i.stretch && !i.letterbox), h = t.parentElement.offsetWidth, o = t.parentElement.offsetHeight;
      s ? (t.width = h, t.height = o) : (t.width = i.width * n, t.height = i.height * n);
      let l = t.width, d = t.height, f = i.pixelDensity || window.devicePixelRatio;
      t.width *= f, t.height *= f;
      let g = [`width: ${l}px`, `height: ${d}px`, "outline: none", "cursor: default"];
      i.crisp && (g.push("image-rendering: pixelated"), g.push("image-rendering: crisp-edges")), t.style.cssText = g.join(";"), t.tabIndex = 0;
      let y = document.createElement("canvas");
      y.width = cr, y.height = cr;
      let x = y.getContext("2d", { willReadFrequently: true });
      return { canvas: t, pixelDensity: f, fontCacheCanvas: y, fontCacheCtx: x, stretchToParent: s, lastParentWidth: h, lastParentHeight: o, keyState: new ke(), mouseState: new ke(), virtualButtonState: new ke(), charInputted: [], isMouseMoved: false, mouseStarted: false, mousePos: new w(0, 0), mouseDeltaPos: new w(0, 0), time: 0, realTime: 0, skipTime: false, dt: 0, numFrames: 0, isTouchScreen: "ontouchstart" in window || navigator.maxTouchPoints > 0, loopID: null, stopped: false, paused: false, fpsCounter: new Ve() };
    })(), u = a.canvas.getContext("webgl", { antialias: true, depth: true, stencil: true, alpha: true, preserveDrawingBuffer: true });
    class v {
      constructor(t, n, s = {}) {
        __publicField(this, "src", null);
        __publicField(this, "glTex");
        __publicField(this, "width");
        __publicField(this, "height");
        this.glTex = u.createTexture(), r.push(() => this.free()), this.bind(), t && n && u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, t, n, 0, u.RGBA, u.UNSIGNED_BYTE, null), this.width = t, this.height = n;
        let h = (() => {
          var _a;
          switch ((_a = s.filter) != null ? _a : i.texFilter) {
            case "linear":
              return u.LINEAR;
            case "nearest":
              return u.NEAREST;
            default:
              return u.NEAREST;
          }
        })(), o = (() => {
          switch (s.wrap) {
            case "repeat":
              return u.REPEAT;
            case "clampToEdge":
              return u.CLAMP_TO_EDGE;
            default:
              return u.CLAMP_TO_EDGE;
          }
        })();
        u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, h), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, h), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, o), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, o), this.unbind();
      }
      static fromImage(t, n = {}) {
        let s = new v(0, 0, n);
        return s.bind(), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, t), s.width = t.width, s.height = t.height, s.unbind(), s.src = t, s;
      }
      update(t, n, s) {
        this.bind(), u.texSubImage2D(u.TEXTURE_2D, 0, t, n, u.RGBA, u.UNSIGNED_BYTE, s), this.unbind();
      }
      bind() {
        u.bindTexture(u.TEXTURE_2D, this.glTex);
      }
      unbind() {
        u.bindTexture(u.TEXTURE_2D, null);
      }
      free() {
        u.deleteTexture(this.glTex);
      }
    }
    __name(v, "v");
    c(v, "Texture");
    class E {
      constructor(t, n, s = {}) {
        __publicField(this, "tex");
        __publicField(this, "glFrameBuffer");
        this.tex = new v(t, n, s), this.glFrameBuffer = u.createFramebuffer(), r.push(() => this.free()), this.bind(), u.framebufferTexture2D(u.FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_2D, this.tex.glTex, 0), this.unbind();
      }
      bind() {
        u.bindFramebuffer(u.FRAMEBUFFER, this.glFrameBuffer);
      }
      unbind() {
        u.bindFramebuffer(u.FRAMEBUFFER, null);
      }
      free() {
        u.deleteFramebuffer(this.glFrameBuffer);
      }
    }
    __name(E, "E");
    c(E, "FrameBuffer");
    let p = (() => {
      var _a;
      let e = xt(Kt, Wt), t = v.fromImage(new ImageData(new Uint8ClampedArray([255, 255, 255, 255]), 1, 1)), n = new E(u.drawingBufferWidth, u.drawingBufferHeight);
      if (i.background) {
        let l = A.fromArray(i.background);
        u.clearColor(l.r / 255, l.g / 255, l.b / 255, ((_a = i.background[3]) != null ? _a : 255) / 255);
      }
      u.enable(u.BLEND), u.enable(u.SCISSOR_TEST), u.blendFuncSeparate(u.SRC_ALPHA, u.ONE_MINUS_SRC_ALPHA, u.ONE, u.ONE_MINUS_SRC_ALPHA);
      let s = u.createBuffer();
      u.bindBuffer(u.ARRAY_BUFFER, s), u.bufferData(u.ARRAY_BUFFER, fr * 4, u.DYNAMIC_DRAW), pr.reduce((l, d, f) => (u.vertexAttribPointer(f, d.size, u.FLOAT, false, yt * 4, l), u.enableVertexAttribArray(f), l + d.size * 4), 0), u.bindBuffer(u.ARRAY_BUFFER, null);
      let h = u.createBuffer();
      u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, h), u.bufferData(u.ELEMENT_ARRAY_BUFFER, mr * 4, u.DYNAMIC_DRAW), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null);
      let o = v.fromImage(new ImageData(new Uint8ClampedArray([128, 128, 128, 255, 190, 190, 190, 255, 190, 190, 190, 255, 128, 128, 128, 255]), 2, 2), { wrap: "repeat", filter: "nearest" });
      return { drawCalls: 0, lastDrawCalls: 0, defShader: e, curShader: e, frameBuffer: n, postShader: null, postShaderUniform: null, defTex: t, curTex: t, curUniform: {}, vbuf: s, ibuf: h, vqueue: [], iqueue: [], transform: new B(), transformStack: [], bgTex: o, width: i.width, height: i.height, viewport: { x: 0, y: 0, width: u.drawingBufferWidth, height: u.drawingBufferHeight } };
    })();
    class O {
      constructor(t, n, s = {}) {
        __publicField(this, "tex");
        __publicField(this, "frames", [new G(0, 0, 1, 1)]);
        __publicField(this, "anims", {});
        this.tex = t, n && (this.frames = n), this.anims = s;
      }
      static from(t, n = {}) {
        return typeof t == "string" ? O.fromURL(t, n) : Promise.resolve(O.fromImage(t, n));
      }
      static fromImage(t, n = {}) {
        var _a;
        return new O(v.fromImage(t, n), Qt(n.sliceX || 1, n.sliceY || 1), (_a = n.anims) != null ? _a : {});
      }
      static fromURL(t, n = {}) {
        return Ee(t).then((s) => O.fromImage(s, n));
      }
    }
    __name(O, "O");
    c(O, "SpriteData");
    class P {
      constructor(t) {
        __publicField(this, "buf");
        this.buf = t;
      }
      static fromArrayBuffer(t) {
        return new Promise((n, s) => C.ctx.decodeAudioData(t, n, s)).then((n) => new P(n));
      }
      static fromURL(t) {
        return zt(t) ? P.fromArrayBuffer(Wn(t)) : nt(t).then((n) => P.fromArrayBuffer(n));
      }
    }
    __name(P, "P");
    c(P, "SoundData");
    let C = (() => {
      let e = new (window.AudioContext || window.webkitAudioContext)(), t = e.createGain();
      t.connect(e.destination);
      let n = new P(Jt(e));
      return e.decodeAudioData(Xt.buffer.slice(0)).then((s) => {
        n.buf = s;
      }).catch((s) => {
        console.error("Failed to load burp: ", s);
      }), { ctx: e, masterNode: t, burpSnd: n };
    })();
    class S {
      constructor(t) {
        __publicField(this, "done", false);
        __publicField(this, "data", null);
        __publicField(this, "error", null);
        __publicField(this, "onLoadEvents", new Z());
        __publicField(this, "onErrorEvents", new Z());
        __publicField(this, "onFinishEvents", new Z());
        t.then((n) => {
          this.data = n, this.onLoadEvents.trigger(n);
        }).catch((n) => {
          if (this.error = n, this.onErrorEvents.numListeners() > 0)
            this.onErrorEvents.trigger(n);
          else
            throw n;
        }).finally(() => {
          this.onFinishEvents.trigger(), this.done = true;
        });
      }
      static loaded(t) {
        let n = new S(Promise.resolve(t));
        return n.data = t, n.done = true, n;
      }
      onLoad(t) {
        return this.onLoadEvents.add(t), this;
      }
      onError(t) {
        return this.onErrorEvents.add(t), this;
      }
      onFinish(t) {
        return this.onFinishEvents.add(t), this;
      }
      then(t) {
        return this.onLoad(t);
      }
      catch(t) {
        return this.onError(t);
      }
      finally(t) {
        return this.onFinish(t);
      }
    }
    __name(S, "S");
    c(S, "Asset");
    class j {
      constructor() {
        __publicField(this, "assets", /* @__PURE__ */ new Map());
        __publicField(this, "lastUID", 0);
      }
      add(t, n) {
        let s = t != null ? t : this.lastUID++ + "", h = new S(n);
        return this.assets.set(s, h), h;
      }
      addLoaded(t, n) {
        let s = t != null ? t : this.lastUID++ + "", h = S.loaded(n);
        return this.assets.set(s, h), h;
      }
      get(t) {
        return this.assets.get(t);
      }
      progress() {
        if (this.assets.size === 0)
          return 1;
        let t = 0;
        return this.assets.forEach((n) => {
          n.done && t++;
        }), t / this.assets.size;
      }
    }
    __name(j, "j");
    c(j, "AssetBucket");
    let U = { urlPrefix: "", sprites: new j(), fonts: new j(), bitmapFonts: new j(), sounds: new j(), shaders: new j(), custom: new j(), loaded: false }, m = { ev: new ue(), objEvents: new ue(), root: vn([]), gravity: 0, scenes: {}, logs: [], cam: { pos: null, scale: new w(1), angle: 0, shake: 0, transform: new B() } };
    function q(e) {
      return U.custom.add(null, e);
    }
    __name(q, "q");
    c(q, "load");
    function _() {
      let e = [U.sprites, U.sounds, U.shaders, U.fonts, U.bitmapFonts, U.custom];
      return e.reduce((t, n) => t + n.progress(), 0) / e.length;
    }
    __name(_, "_");
    c(_, "loadProgress");
    function et(e) {
      return e !== void 0 && (U.urlPrefix = e), U.urlPrefix;
    }
    __name(et, "et");
    c(et, "loadRoot");
    function Ue(e) {
      let t = U.urlPrefix + e;
      return fetch(t).then((n) => {
        if (!n.ok)
          throw new Error(`Failed to fetch ${t}`);
        return n;
      });
    }
    __name(Ue, "Ue");
    c(Ue, "fetchURL");
    function xe(e) {
      return Ue(e).then((t) => t.json());
    }
    __name(xe, "xe");
    c(xe, "fetchJSON");
    function tt(e) {
      return Ue(e).then((t) => t.text());
    }
    __name(tt, "tt");
    c(tt, "fetchText");
    function nt(e) {
      return Ue(e).then((t) => t.arrayBuffer());
    }
    __name(nt, "nt");
    c(nt, "fetchArrayBuffer");
    function Ee(e) {
      let t = new Image();
      return t.crossOrigin = "anonymous", t.src = zt(e) ? e : U.urlPrefix + e, new Promise((n, s) => {
        t.onload = () => n(t), t.onerror = () => s(new Error(`Failed to load image from "${e}"`));
      });
    }
    __name(Ee, "Ee");
    c(Ee, "loadImg");
    function je(e, t, n = {}) {
      let s = new FontFace(e, typeof t == "string" ? `url(${t})` : t);
      return document.fonts.add(s), U.fonts.add(e, s.load().catch((h) => {
        throw new Error(`Failed to load font from "${t}": ${h}`);
      }));
    }
    __name(je, "je");
    c(je, "loadFont");
    function _e(e, t, n, s, h = {}) {
      return U.bitmapFonts.add(e, Ee(t).then((o) => {
        var _a;
        return Or(v.fromImage(o, h), n, s, (_a = h.chars) != null ? _a : ir);
      }));
    }
    __name(_e, "_e");
    c(_e, "loadBitmapFont");
    function Qt(e = 1, t = 1, n = 0, s = 0, h = 1, o = 1) {
      let l = [], d = h / e, f = o / t;
      for (let g = 0; g < t; g++)
        for (let y = 0; y < e; y++)
          l.push(new G(n + y * d, s + g * f, d, f));
      return l;
    }
    __name(Qt, "Qt");
    c(Qt, "slice");
    function Ut(e, t) {
      return q(typeof t == "string" ? new Promise((n, s) => {
        xe(t).then((h) => {
          Ut(e, h).then(n).catch(s);
        });
      }) : O.from(e).then((n) => {
        let s = {};
        for (let h in t) {
          let o = n.tex.width, l = n.tex.height, d = t[h], f = d.frames ? d.frames.map((y) => new G((d.x + y.x) / o, (d.y + y.y) / l, y.w / o, y.h / l)) : Qt(d.sliceX, d.sliceY, d.x / o, d.y / l, d.width / o, d.height / l), g = new O(n.tex, f, d.anims);
          U.sprites.addLoaded(h, g), s[h] = g;
        }
        return s;
      }));
    }
    __name(Ut, "Ut");
    c(Ut, "loadSpriteAtlas");
    function Zt(e, t = {}) {
      let n = document.createElement("canvas"), s = e[0].width, h = e[0].height;
      n.width = s * e.length, n.height = h;
      let o = n.getContext("2d");
      e.forEach((d, f) => {
        d instanceof ImageData ? o.putImageData(d, f * s, 0) : o.drawImage(d, f * s, 0);
      });
      let l = o.getImageData(0, 0, e.length * s, h);
      return O.fromImage(l, __spreadProps(__spreadValues({}, t), { sliceX: e.length, sliceY: 1 }));
    }
    __name(Zt, "Zt");
    c(Zt, "createSpriteSheet");
    function Se(e, t, n = { sliceX: 1, sliceY: 1, anims: {}, filter: "nearest", wrap: "clampToEdge" }) {
      return Array.isArray(t) ? t.some((s) => typeof s == "string") ? U.sprites.add(e, Promise.all(t.map((s) => typeof s == "string" ? Ee(s) : Promise.resolve(s))).then((s) => Zt(s, n))) : U.sprites.addLoaded(e, Zt(t, n)) : typeof t == "string" ? U.sprites.add(e, O.from(t, n)) : U.sprites.addLoaded(e, O.fromImage(t, n));
    }
    __name(Se, "Se");
    c(Se, "loadSprite");
    function wr(e, t) {
      return U.sprites.add(e, new Promise((n) => __async(this, null, function* () {
        let s = typeof t == "string" ? yield xe(t) : t, h = yield Promise.all(s.frames.map(Ee)), o = document.createElement("canvas");
        o.width = s.width, o.height = s.height * s.frames.length;
        let l = o.getContext("2d");
        h.forEach((f, g) => {
          l.drawImage(f, 0, g * s.height);
        });
        let d = yield Se(null, o, { sliceY: s.frames.length, anims: s.anims });
        n(d);
      })));
    }
    __name(wr, "wr");
    c(wr, "loadPedit");
    function br(e, t, n) {
      return U.sprites.add(e, new Promise((s) => __async(this, null, function* () {
        let h = yield Se(null, t), o = typeof n == "string" ? yield xe(n) : n, l = o.meta.size;
        h.frames = o.frames.map((d) => new G(d.frame.x / l.w, d.frame.y / l.h, d.frame.w / l.w, d.frame.h / l.h));
        for (let d of o.meta.frameTags)
          d.from === d.to ? h.anims[d.name] = d.from : h.anims[d.name] = { from: d.from, to: d.to, speed: 10, loop: true, pingpong: d.direction === "pingpong" };
        s(h);
      })));
    }
    __name(br, "br");
    c(br, "loadAseprite");
    function vr() {
      let e = [...U.sprites.assets.entries()].map(([o, l]) => {
        let d = l.data.tex.src;
        return { width: d.width, height: d.height, data: { src: d, name: o, frames: l.data.frames, anims: l.data.anims, tex: l.data.tex } };
      }), t = document.createElement("canvas");
      t.width = Hs, t.height = qs;
      let n = t.getContext("2d"), { packed: s } = Yt(t.width, t.height, e), h = {};
      for (let o of s) {
        let l = o.data.name;
        U.sprites.assets.delete(l), o.data.tex.free(), h[o.data.name] = { x: o.x, y: o.y, width: o.width, height: o.height, anims: o.data.anims }, o.data.frames && (h[o.data.name].frames = o.data.frames.map((d) => new G(d.x * o.width, d.y * o.height, d.w * o.width, d.h * o.height))), o.data.src instanceof ImageData ? n.putImageData(o.data.src, o.x, o.y) : n.drawImage(o.data.src, o.x, o.y);
      }
      Ut(t, h);
    }
    __name(vr, "vr");
    c(vr, "packSprites");
    function yr(e, t, n) {
      return U.shaders.addLoaded(e, xt(t, n));
    }
    __name(yr, "yr");
    c(yr, "loadShader");
    function Ur(e, t, n) {
      return U.shaders.add(e, new Promise((s) => {
        let h = c((o) => o ? tt(o) : new Promise((l) => l(null)), "resolveUrl");
        return Promise.all([h(t), h(n)]).then(([o, l]) => {
          s(xt(o, l));
        });
      }));
    }
    __name(Ur, "Ur");
    c(Ur, "loadShaderURL");
    function xr(e, t) {
      return U.sounds.add(e, typeof t == "string" ? P.fromURL(t) : P.fromArrayBuffer(t));
    }
    __name(xr, "xr");
    c(xr, "loadSound");
    function Er(e = "bean") {
      return Se(e, Zn);
    }
    __name(Er, "Er");
    c(Er, "loadBean");
    function en(e) {
      return U.sprites.get(e);
    }
    __name(en, "en");
    c(en, "getSprite");
    function tn(e) {
      return U.sounds.get(e);
    }
    __name(tn, "tn");
    c(tn, "getSound");
    function Sr(e) {
      return U.fonts.get(e);
    }
    __name(Sr, "Sr");
    c(Sr, "getFont");
    function nn(e) {
      return U.bitmapFonts.get(e);
    }
    __name(nn, "nn");
    c(nn, "getBitmapFont");
    function rn(e) {
      return U.shaders.get(e);
    }
    __name(rn, "rn");
    c(rn, "getShader");
    function sn(e) {
      if (typeof e == "string") {
        let t = en(e);
        if (t)
          return t;
        if (_() < 1)
          return null;
        throw new Error(`Sprite not found: ${e}`);
      } else {
        if (e instanceof O)
          return S.loaded(e);
        if (e instanceof S)
          return e;
        throw new Error(`Invalid sprite: ${e}`);
      }
    }
    __name(sn, "sn");
    c(sn, "resolveSprite");
    function Cr(e) {
      if (typeof e == "string") {
        let t = tn(e);
        if (t)
          return t.data ? t.data : t;
        if (_() < 1)
          return null;
        throw new Error(`Sound not found: ${e}`);
      } else {
        if (e instanceof P)
          return e;
        if (e instanceof S)
          return e.data ? e.data : e;
        throw new Error(`Invalid sound: ${e}`);
      }
    }
    __name(Cr, "Cr");
    c(Cr, "resolveSound");
    function Tr(e) {
      if (!e)
        return p.defShader;
      if (typeof e == "string") {
        let t = rn(e);
        if (t)
          return t.data ? t.data : t;
        if (_() < 1)
          return null;
        throw new Error(`Shader not found: ${e}`);
      } else if (e instanceof S)
        return e.data ? e.data : e;
      return e;
    }
    __name(Tr, "Tr");
    c(Tr, "resolveShader");
    function on(e) {
      var _a;
      if (!e)
        return on((_a = i.font) != null ? _a : _s);
      if (typeof e == "string") {
        let t = nn(e);
        if (t)
          return t.data ? t.data : t;
        if (document.fonts.check(`${ur}px ${e}`))
          return e;
        if (_() < 1)
          return null;
        throw new Error(`Font not found: ${e}`);
      } else if (e instanceof S)
        return e.data ? e.data : e;
      return e;
    }
    __name(on, "on");
    c(on, "resolveFont");
    function Ar(e) {
      return e !== void 0 && (C.masterNode.gain.value = re(e, sr, or)), C.masterNode.gain.value;
    }
    __name(Ar, "Ar");
    c(Ar, "volume");
    function Ne(e, t = { loop: false, volume: 1, speed: 1, detune: 0, seek: 0 }) {
      var _a;
      let n = Cr(e);
      if (n instanceof S) {
        let x = Ne(new P(Jt(C.ctx))), M = c((D) => {
          let $ = Ne(D, t);
          for (let z2 in $)
            x[z2] = $[z2];
        }, "doPlay");
        return n.onLoad(M), x;
      } else if (n === null) {
        let x = Ne(new P(Jt(C.ctx)));
        return Bt(() => {
        }), x;
      }
      let s = C.ctx, h = false, o = s.createBufferSource();
      o.buffer = n.buf, o.loop = !!t.loop;
      let l = s.createGain();
      o.connect(l), l.connect(C.masterNode);
      let d = (_a = t.seek) != null ? _a : 0;
      o.start(0, d);
      let f = s.currentTime - d, g = null, y = { stop() {
        h || (this.pause(), f = s.currentTime);
      }, play(x) {
        if (!h)
          return;
        let M = o;
        o = s.createBufferSource(), o.buffer = M.buffer, o.loop = M.loop, o.playbackRate.value = M.playbackRate.value, o.detune && (o.detune.value = M.detune.value), o.connect(l);
        let D = x != null ? x : this.time();
        o.start(0, D), f = s.currentTime - D, h = false, g = null;
      }, pause() {
        h || (o.stop(), h = true, g = s.currentTime);
      }, isPaused() {
        return h;
      }, isStopped() {
        return h;
      }, speed(x) {
        return x !== void 0 && (o.playbackRate.value = re(x, Gs, Vs)), o.playbackRate.value;
      }, detune(x) {
        return o.detune ? (x !== void 0 && (o.detune.value = re(x, ks, js)), o.detune.value) : 0;
      }, volume(x) {
        return x !== void 0 && (l.gain.value = re(x, sr, or)), l.gain.value;
      }, loop() {
        o.loop = true;
      }, unloop() {
        o.loop = false;
      }, duration() {
        return n.buf.duration;
      }, time() {
        return h ? g - f : s.currentTime - f;
      } };
      return y.speed(t.speed), y.detune(t.detune), y.volume(t.volume), y;
    }
    __name(Ne, "Ne");
    c(Ne, "play");
    function an(e) {
      return Ne(C.burpSnd, e);
    }
    __name(an, "an");
    c(an, "burp");
    function xt(e = Kt, t = Wt) {
      let n = zs.replace("{{user}}", e != null ? e : Kt), s = Ys.replace("{{user}}", t != null ? t : Wt), h = u.createShader(u.VERTEX_SHADER), o = u.createShader(u.FRAGMENT_SHADER);
      u.shaderSource(h, n), u.shaderSource(o, s), u.compileShader(h), u.compileShader(o);
      let l = u.createProgram();
      if (r.push(() => u.deleteProgram(l)), u.attachShader(l, h), u.attachShader(l, o), u.bindAttribLocation(l, 0, "a_pos"), u.bindAttribLocation(l, 1, "a_uv"), u.bindAttribLocation(l, 2, "a_color"), u.linkProgram(l), !u.getProgramParameter(l, u.LINK_STATUS)) {
        let d = c((x) => {
          let M = new RegExp("^ERROR:\\s0:(?<line>\\d+):\\s(?<msg>.+)"), D = x.match(M);
          return { line: Number(D.groups.line), msg: D.groups.msg.replace(/\n\0$/, "") };
        }, "formatShaderError"), f = u.getShaderInfoLog(h), g = u.getShaderInfoLog(o), y = "";
        if (f) {
          let x = d(f);
          y += `Vertex shader line ${x.line - 14}: ${x.msg}`;
        }
        if (g) {
          let x = d(g);
          y += `Fragment shader line ${x.line - 14}: ${x.msg}`;
        }
        throw new Error(y);
      }
      return u.deleteShader(h), u.deleteShader(o), { bind() {
        u.useProgram(l);
      }, unbind() {
        u.useProgram(null);
      }, free() {
        u.deleteProgram(l);
      }, send(d) {
        for (let f in d) {
          let g = d[f], y = u.getUniformLocation(l, f);
          typeof g == "number" ? u.uniform1f(y, g) : g instanceof B ? u.uniformMatrix4fv(y, false, new Float32Array(g.m)) : g instanceof A ? u.uniform3f(y, g.r, g.g, g.b) : g instanceof w && u.uniform2f(y, g.x, g.y);
        }
      } };
    }
    __name(xt, "xt");
    c(xt, "makeShader");
    function Or(e, t, n, s) {
      let h = e.width / t, o = {}, l = s.split("").entries();
      for (let [d, f] of l)
        o[f] = new G(d % h * t, Math.floor(d / h) * n, t, n);
      return { tex: e, map: o, size: n };
    }
    __name(Or, "Or");
    c(Or, "makeFont");
    function Et(e, t, n, s = p.defTex, h = p.defShader, o = {}) {
      let l = Tr(h);
      if (!l || l instanceof S)
        return;
      (s !== p.curTex || l !== p.curShader || !Ht(p.curUniform, o) || p.vqueue.length + e.length * yt > fr || p.iqueue.length + t.length > mr) && ce();
      let d = n ? p.transform : m.cam.transform.mult(p.transform);
      for (let f of e) {
        let g = Mr(d.multVec2(f.pos));
        p.vqueue.push(g.x, g.y, f.uv.x, f.uv.y, f.color.r / 255, f.color.g / 255, f.color.b / 255, f.opacity);
      }
      for (let f of t)
        p.iqueue.push(f + p.vqueue.length / yt - e.length);
      p.curTex = s, p.curShader = l, p.curUniform = o;
    }
    __name(Et, "Et");
    c(Et, "drawRaw");
    function ce() {
      !p.curTex || !p.curShader || p.vqueue.length === 0 || p.iqueue.length === 0 || (u.bindBuffer(u.ARRAY_BUFFER, p.vbuf), u.bufferSubData(u.ARRAY_BUFFER, 0, new Float32Array(p.vqueue)), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, p.ibuf), u.bufferSubData(u.ELEMENT_ARRAY_BUFFER, 0, new Uint16Array(p.iqueue)), p.curShader.bind(), p.curShader.send(p.curUniform), p.curTex.bind(), u.drawElements(u.TRIANGLES, p.iqueue.length, u.UNSIGNED_SHORT, 0), p.curTex.unbind(), p.curShader.unbind(), u.bindBuffer(u.ARRAY_BUFFER, null), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null), p.vqueue = [], p.iqueue = [], p.drawCalls++);
    }
    __name(ce, "ce");
    c(ce, "flush");
    function Rr() {
      u.clear(u.COLOR_BUFFER_BIT), p.frameBuffer.bind(), u.clear(u.COLOR_BUFFER_BIT), Vr(), i.background || oe(() => {
        Ae({ width: N(), height: I(), quad: new G(0, 0, N() / ar, I() / ar), tex: p.bgTex, fixed: true });
      }), p.drawCalls = 0, p.transformStack = [], p.transform = new B();
    }
    __name(Rr, "Rr");
    c(Rr, "frameStart");
    function Pr(e, t) {
      p.postShader = e, p.postShaderUniform = t != null ? t : null;
    }
    __name(Pr, "Pr");
    c(Pr, "usePostEffect");
    function Dr() {
      ce(), p.frameBuffer.unbind(), oe(() => {
        St({ flipY: true, tex: p.frameBuffer.tex, scale: new w(1 / a.pixelDensity), shader: p.postShader, uniform: p.postShaderUniform, fixed: true });
      }), ce(), p.lastDrawCalls = p.drawCalls;
    }
    __name(Dr, "Dr");
    c(Dr, "frameEnd");
    function Mr(e) {
      return new w(e.x / N() * 2 - 1, -e.y / I() * 2 + 1);
    }
    __name(Mr, "Mr");
    c(Mr, "screen2ndc");
    function Fr(e) {
      p.transform = e.clone();
    }
    __name(Fr, "Fr");
    c(Fr, "pushMatrix");
    function V(...e) {
      if (e[0] === void 0)
        return;
      let t = b(...e);
      t.x === 0 && t.y === 0 || p.transform.translate(t);
    }
    __name(V, "V");
    c(V, "pushTranslate");
    function Ce(...e) {
      if (e[0] === void 0)
        return;
      let t = b(...e);
      t.x === 1 && t.y === 1 || p.transform.scale(t);
    }
    __name(Ce, "Ce");
    c(Ce, "pushScale");
    function Te(e) {
      !e || p.transform.rotate(e);
    }
    __name(Te, "Te");
    c(Te, "pushRotate");
    function ee() {
      p.transformStack.push(p.transform.clone());
    }
    __name(ee, "ee");
    c(ee, "pushTransform");
    function K() {
      p.transformStack.length > 0 && (p.transform = p.transformStack.pop());
    }
    __name(K, "K");
    c(K, "popTransform");
    function Ae(e) {
      var _a;
      if (e.width === void 0 || e.height === void 0)
        throw new Error('drawUVQuad() requires property "width" and "height".');
      if (e.width <= 0 || e.height <= 0)
        return;
      let t = e.width, n = e.height, h = Ze(e.anchor || bt).scale(new w(t, n).scale(-0.5)), o = e.quad || new G(0, 0, 1, 1), l = e.color || T(255, 255, 255), d = (_a = e.opacity) != null ? _a : 1, f = e.tex ? dr / e.tex.width : 0, g = e.tex ? dr / e.tex.height : 0, y = o.x + f, x = o.y + g, M = o.w - f * 2, D = o.h - g * 2;
      ee(), V(e.pos), Te(e.angle), Ce(e.scale), V(h), Et([{ pos: new w(-t / 2, n / 2), uv: new w(e.flipX ? y + M : y, e.flipY ? x : x + D), color: l, opacity: d }, { pos: new w(-t / 2, -n / 2), uv: new w(e.flipX ? y + M : y, e.flipY ? x + D : x), color: l, opacity: d }, { pos: new w(t / 2, -n / 2), uv: new w(e.flipX ? y : y + M, e.flipY ? x + D : x), color: l, opacity: d }, { pos: new w(t / 2, n / 2), uv: new w(e.flipX ? y : y + M, e.flipY ? x : x + D), color: l, opacity: d }], [0, 1, 3, 1, 2, 3], e.fixed, e.tex, e.shader, e.uniform), K();
    }
    __name(Ae, "Ae");
    c(Ae, "drawUVQuad");
    function St(e) {
      var _a;
      if (!e.tex)
        throw new Error('drawTexture() requires property "tex".');
      let t = (_a = e.quad) != null ? _a : new G(0, 0, 1, 1), n = e.tex.width * t.w, s = e.tex.height * t.h, h = new w(1);
      if (e.tiled) {
        let o = Math.ceil((e.width || n) / n), l = Math.ceil((e.height || s) / s), f = Ze(e.anchor || bt).add(new w(1, 1)).scale(0.5).scale(o * n, l * s);
        for (let g = 0; g < o; g++)
          for (let y = 0; y < l; y++)
            Ae(Object.assign(e, { pos: (e.pos || new w(0)).add(new w(n * g, s * y)).sub(f), scale: h.scale(e.scale || new w(1)), tex: e.tex, quad: t, width: n, height: s, anchor: "topleft" }));
      } else
        e.width && e.height ? (h.x = e.width / n, h.y = e.height / s) : e.width ? (h.x = e.width / n, h.y = h.x) : e.height && (h.y = e.height / s, h.x = h.y), Ae(Object.assign(e, { scale: h.scale(e.scale || new w(1)), tex: e.tex, quad: t, width: n, height: s }));
    }
    __name(St, "St");
    c(St, "drawTexture");
    function Br(e) {
      var _a, _b;
      if (!e.sprite)
        throw new Error('drawSprite() requires property "sprite"');
      let t = sn(e.sprite);
      if (!t || !t.data)
        return;
      let n = t.data.frames[(_a = e.frame) != null ? _a : 0];
      if (!n)
        throw new Error(`Frame not found: ${(_b = e.frame) != null ? _b : 0}`);
      St(Object.assign(e, { tex: t.data.tex, quad: n.scale(e.quad || new G(0, 0, 1, 1)) }));
    }
    __name(Br, "Br");
    c(Br, "drawSprite");
    function He(e, t, n, s, h, o = 1) {
      s = le(s % 360), h = le(h % 360), h <= s && (h += Math.PI * 2);
      let l = Math.ceil(Math.max(Math.sqrt(t + n) * 3 * (o || 1), 16)), d = (h - s) / l, f = [];
      for (let g = s; g < h; g += d)
        f.push(e.add(t * Math.cos(g), n * Math.sin(g)));
      return f.push(e.add(t * Math.cos(h), n * Math.sin(h))), f;
    }
    __name(He, "He");
    c(He, "getArcPts");
    function W(e) {
      if (e.width === void 0 || e.height === void 0)
        throw new Error('drawRect() requires property "width" and "height".');
      if (e.width <= 0 || e.height <= 0)
        return;
      let t = e.width, n = e.height, h = Ze(e.anchor || bt).add(1, 1).scale(new w(t, n).scale(-0.5)), o = [new w(0, 0), new w(t, 0), new w(t, n), new w(0, n)];
      if (e.radius) {
        let l = Math.min(Math.min(t, n) / 2, e.radius);
        o = [new w(l, 0), new w(t - l, 0), ...He(new w(t - l, l), l, l, 270, 360), new w(t, l), new w(t, n - l), ...He(new w(t - l, n - l), l, l, 0, 90), new w(t - l, n), new w(l, n), ...He(new w(l, n - l), l, l, 90, 180), new w(0, n - l), new w(0, l), ...He(new w(l, l), l, l, 180, 270)];
      }
      pe(Object.assign(e, __spreadValues({ offset: h, pts: o }, e.gradient ? { colors: e.horizontal ? [e.gradient[0], e.gradient[1], e.gradient[1], e.gradient[0]] : [e.gradient[0], e.gradient[0], e.gradient[1], e.gradient[1]] } : {})));
    }
    __name(W, "W");
    c(W, "drawRect");
    function qe(e) {
      let { p1: t, p2: n } = e;
      if (!t || !n)
        throw new Error('drawLine() requires properties "p1" and "p2".');
      let s = e.width || 1, h = n.sub(t).unit().normal().scale(s * 0.5), o = [t.sub(h), t.add(h), n.add(h), n.sub(h)].map((l) => {
        var _a, _b;
        return { pos: new w(l.x, l.y), uv: new w(0), color: (_a = e.color) != null ? _a : A.WHITE, opacity: (_b = e.opacity) != null ? _b : 1 };
      });
      Et(o, [0, 1, 3, 1, 2, 3], e.fixed, p.defTex, e.shader, e.uniform);
    }
    __name(qe, "qe");
    c(qe, "drawLine");
    function un(e) {
      let t = e.pts;
      if (!t)
        throw new Error('drawLines() requires property "pts".');
      if (!(t.length < 2))
        if (e.radius && t.length >= 3) {
          let n = t[0].sdist(t[1]);
          for (let h = 1; h < t.length - 1; h++)
            n = Math.min(t[h].sdist(t[h + 1]), n);
          let s = Math.min(e.radius, Math.sqrt(n) / 2);
          qe(Object.assign(e, { p1: t[0], p2: t[1] }));
          for (let h = 1; h < t.length - 2; h++) {
            let o = t[h], l = t[h + 1];
            qe(Object.assign(e, { p1: o, p2: l }));
          }
          qe(Object.assign(e, { p1: t[t.length - 2], p2: t[t.length - 1] }));
        } else
          for (let n = 0; n < t.length - 1; n++)
            qe(Object.assign(e, { p1: t[n], p2: t[n + 1] })), e.join !== "none" && me(Object.assign(e, { pos: t[n], radius: e.width / 2 }));
    }
    __name(un, "un");
    c(un, "drawLines");
    function cn(e) {
      if (!e.p1 || !e.p2 || !e.p3)
        throw new Error('drawPolygon() requires properties "p1", "p2" and "p3".');
      return pe(Object.assign(e, { pts: [e.p1, e.p2, e.p3] }));
    }
    __name(cn, "cn");
    c(cn, "drawTriangle");
    function me(e) {
      if (!e.radius)
        throw new Error('drawCircle() requires property "radius".');
      e.radius !== 0 && ln(Object.assign(e, { radiusX: e.radius, radiusY: e.radius, angle: 0 }));
    }
    __name(me, "me");
    c(me, "drawCircle");
    function ln(e) {
      var _a, _b;
      if (e.radiusX === void 0 || e.radiusY === void 0)
        throw new Error('drawEllipse() requires properties "radiusX" and "radiusY".');
      if (e.radiusX === 0 || e.radiusY === 0)
        return;
      let t = (_a = e.start) != null ? _a : 0, n = (_b = e.end) != null ? _b : 360, s = He(new w(0), e.radiusX, e.radiusY, t, n, e.resolution);
      s.unshift(new w(0));
      let h = Object.assign(e, __spreadValues({ pts: s, radius: 0 }, e.gradient ? { colors: [e.gradient[0], ...Array(s.length - 1).fill(e.gradient[1])] } : {}));
      if (n - t >= 360 && e.outline) {
        e.fill !== false && pe(Object.assign(h, { outline: null })), pe(Object.assign(h, { pts: s.slice(1), fill: false }));
        return;
      }
      pe(h);
    }
    __name(ln, "ln");
    c(ln, "drawEllipse");
    function pe(e) {
      var _a, _b;
      if (!e.pts)
        throw new Error('drawPolygon() requires property "pts".');
      let t = e.pts.length;
      if (!(t < 3)) {
        if (ee(), V(e.pos), Ce(e.scale), Te(e.angle), V(e.offset), e.fill !== false) {
          let n = (_a = e.color) != null ? _a : A.WHITE, s = e.pts.map((o, l) => {
            var _a2, _b2;
            return { pos: new w(o.x, o.y), uv: new w(0, 0), color: e.colors ? (_a2 = e.colors[l]) != null ? _a2 : n : n, opacity: (_b2 = e.opacity) != null ? _b2 : 1 };
          }), h = [...Array(t - 2).keys()].map((o) => [0, o + 1, o + 2]).flat();
          Et(s, (_b = e.indices) != null ? _b : h, e.fixed, p.defTex, e.shader, e.uniform);
        }
        e.outline && un({ pts: [...e.pts, e.pts[0]], radius: e.radius, width: e.outline.width, color: e.outline.color, join: e.outline.join, uniform: e.uniform, fixed: e.fixed, opacity: e.opacity }), K();
      }
    }
    __name(pe, "pe");
    c(pe, "drawPolygon");
    function hn(e, t, n) {
      ce(), u.clear(u.STENCIL_BUFFER_BIT), u.enable(u.STENCIL_TEST), u.stencilFunc(u.NEVER, 1, 255), u.stencilOp(u.REPLACE, u.REPLACE, u.REPLACE), t(), ce(), u.stencilFunc(n, 1, 255), u.stencilOp(u.KEEP, u.KEEP, u.KEEP), e(), ce(), u.disable(u.STENCIL_TEST);
    }
    __name(hn, "hn");
    c(hn, "drawStenciled");
    function Lr(e, t) {
      hn(e, t, u.EQUAL);
    }
    __name(Lr, "Lr");
    c(Lr, "drawMasked");
    function Ir(e, t) {
      hn(e, t, u.NOTEQUAL);
    }
    __name(Ir, "Ir");
    c(Ir, "drawSubtracted");
    function dn() {
      return (p.viewport.width + p.viewport.height) / (p.width + p.height);
    }
    __name(dn, "dn");
    c(dn, "getViewportScale");
    function oe(e) {
      ce();
      let t = p.width, n = p.height;
      p.width = p.viewport.width, p.height = p.viewport.height, e(), ce(), p.width = t, p.height = n;
    }
    __name(oe, "oe");
    c(oe, "drawUnscaled");
    function fn(e, t) {
      t.pos && (e.pos = e.pos.add(t.pos)), t.scale && (e.scale = e.scale.scale(b(t.scale))), t.angle && (e.angle += t.angle), t.color && (e.color = e.color.mult(t.color)), t.opacity && (e.opacity *= t.opacity);
    }
    __name(fn, "fn");
    c(fn, "applyCharTransform");
    let mn = new RegExp("\\[(?<text>[^\\]]*)\\]\\.(?<style>[\\w\\.]+)+", "g");
    function Gr(e) {
      let t = {}, n = e.replace(mn, "$1"), s = 0;
      for (let h of e.matchAll(mn)) {
        let o = h.groups.style.split("."), l = h.index - s;
        for (let d = l; d < h.index + h.groups.text.length; d++)
          t[d] = { localIdx: d - l, styles: o };
        s += 3 + h.groups.style.length;
      }
      return { charStyleMap: t, text: n };
    }
    __name(Gr, "Gr");
    c(Gr, "compileStyledText");
    let Ct = {};
    function ge(e) {
      var _a, _b, _c, _d, _e2, _f, _g;
      if (e.text === void 0)
        throw new Error('formatText() requires property "text".');
      let t = on(e.font);
      if (e.text === "" || t instanceof S || !t)
        return { width: 0, height: 0, chars: [], opt: e };
      let { charStyleMap: n, text: s } = Gr(e.text + ""), h = s.split("");
      if (t instanceof FontFace || typeof t == "string") {
        let H = t instanceof FontFace ? t.family : t, R = (_a = Ct[H]) != null ? _a : { font: { tex: new v(lr, hr), map: {}, size: ur }, cursor: new w(0) };
        Ct[H] || (Ct[H] = R), t = R.font;
        for (let k of h)
          if (!R.font.map[k]) {
            let ie = a.fontCacheCtx;
            ie.font = `${t.size}px ${H}`, ie.clearRect(0, 0, a.fontCacheCanvas.width, a.fontCacheCanvas.height), ie.textBaseline = "top", ie.textAlign = "left", ie.fillStyle = "rgb(255, 255, 255)", ie.fillText(k, 0, 0);
            let We = ie.measureText(k), Me = Math.ceil(We.width), Fe = ie.getImageData(0, 0, Me, t.size);
            if (R.cursor.x + Me > lr && (R.cursor.x = 0, R.cursor.y += t.size, R.cursor.y > hr))
              throw new Error("Font atlas exceeds character limit");
            t.tex.update(R.cursor.x, R.cursor.y, Fe), t.map[k] = new G(R.cursor.x, R.cursor.y, Me, t.size), R.cursor.x += Me;
          }
      }
      let o = e.size || t.size, l = b((_b = e.scale) != null ? _b : 1).scale(o / t.size), d = (_c = e.lineSpacing) != null ? _c : 0, f = (_d = e.letterSpacing) != null ? _d : 0, g = 0, y = 0, x = 0, M = [], D = [], $ = 0, z2 = null, be = null;
      for (; $ < h.length; ) {
        let H = h[$];
        if (H === `
`)
          x += o + d, M.push({ width: g - f, chars: D }), z2 = null, be = null, g = 0, D = [];
        else {
          let R = t.map[H];
          if (R) {
            let k = R.w * l.x;
            e.width && g + k > e.width && (x += o + d, z2 != null && ($ -= D.length - z2, H = h[$], R = t.map[H], k = R.w * l.x, D = D.slice(0, z2 - 1), g = be), z2 = null, be = null, M.push({ width: g - f, chars: D }), g = 0, D = []), D.push({ tex: t.tex, width: R.w, height: R.h, quad: new G(R.x / t.tex.width, R.y / t.tex.height, R.w / t.tex.width, R.h / t.tex.height), ch: H, pos: new w(g, x), opacity: (_e2 = e.opacity) != null ? _e2 : 1, color: (_f = e.color) != null ? _f : A.WHITE, scale: b(l), angle: 0 }), H === " " && (z2 = D.length, be = g), g += k, y = Math.max(y, g), g += f;
          }
        }
        $++;
      }
      M.push({ width: g - f, chars: D }), x += o, e.width && (y = e.width);
      let J = [];
      for (let H of M) {
        let R = (y - H.width) * Zs((_g = e.align) != null ? _g : "left");
        for (let k of H.chars) {
          let ie = t.map[k.ch], We = J.length, Me = new w(ie.w * l.x * 0.5, ie.h * l.y * 0.5);
          if (k.pos = k.pos.add(R, 0).add(Me), e.transform) {
            let Fe = typeof e.transform == "function" ? e.transform(We, k.ch) : e.transform;
            Fe && fn(k, Fe);
          }
          if (n[We]) {
            let { styles: Fe, localIdx: Us } = n[We];
            for (let xs of Fe) {
              let Gt = e.styles[xs], Bn = typeof Gt == "function" ? Gt(Us, k.ch) : Gt;
              Bn && fn(k, Bn);
            }
          }
          J.push(k);
        }
      }
      return { width: y, height: x, chars: J, opt: e };
    }
    __name(ge, "ge");
    c(ge, "formatText");
    function rt(e) {
      we(ge(e));
    }
    __name(rt, "rt");
    c(rt, "drawText");
    function we(e) {
      var _a;
      ee(), V(e.opt.pos), Te(e.opt.angle), V(Ze((_a = e.opt.anchor) != null ? _a : "topleft").add(1, 1).scale(e.width, e.height).scale(-0.5)), e.chars.forEach((t) => {
        Ae({ tex: t.tex, width: t.width, height: t.height, pos: t.pos, scale: t.scale, angle: t.angle, color: t.color, opacity: t.opacity, quad: t.quad, anchor: "center", uniform: e.opt.uniform, shader: e.opt.shader, fixed: e.opt.fixed });
      }), K();
    }
    __name(we, "we");
    c(we, "drawFormattedText");
    function Vr() {
      var _a;
      if (a.stretchToParent && !Rt()) {
        let h = a.canvas.parentElement.offsetWidth, o = a.canvas.parentElement.offsetHeight;
        if (h !== a.lastParentWidth || o !== a.lastParentHeight) {
          a.canvas.width = h * a.pixelDensity, a.canvas.height = o * a.pixelDensity, a.canvas.style.width = h + "px", a.canvas.style.height = o + "px";
          let l = N(), d = I();
          m.ev.onOnce("frameEnd", () => {
            m.ev.trigger("resize", l, d, N(), I());
          });
        }
        a.lastParentWidth = h, a.lastParentHeight = o;
      }
      let e = a.pixelDensity, t = u.drawingBufferWidth / e, n = u.drawingBufferHeight / e;
      if (Rt()) {
        let h = window.innerWidth, o = window.innerHeight, l = h / o, d = t / n;
        if (l > d) {
          let f = window.innerHeight * d;
          p.viewport = { x: (h - f) / 2, y: 0, width: f, height: o };
        } else {
          let f = window.innerWidth / d;
          p.viewport = { x: 0, y: (o - f) / 2, width: h, height: f };
        }
        return;
      }
      if (i.letterbox) {
        if (!i.width || !i.height)
          throw new Error("Letterboxing requires width and height defined.");
        let h = t / n, o = i.width / i.height;
        if (h > o) {
          i.stretch || (p.width = n * o, p.height = n);
          let l = n * o, d = n, f = (t - l) / 2;
          u.scissor(f * e, 0, l * e, d * e), u.viewport(f * e, 0, l * e, n * e), p.viewport = { x: f, y: 0, width: l, height: n };
        } else {
          i.stretch || (p.width = t, p.height = t / o);
          let l = t, d = t / o, f = (n - d) / 2;
          u.scissor(0, f * e, l * e, d * e), u.viewport(0, f * e, t * e, d * e), p.viewport = { x: 0, y: f, width: t, height: d };
        }
        return;
      }
      if (i.stretch) {
        if (!i.width || !i.height)
          throw new Error("Stretching requires width and height defined.");
        u.viewport(0, 0, t * e, n * e), p.viewport = { x: 0, y: 0, width: t, height: n };
        return;
      }
      let s = (_a = i.scale) != null ? _a : 1;
      p.width = t / s, p.height = n / s, u.viewport(0, 0, t * e, n * e), p.viewport = { x: 0, y: 0, width: t, height: n };
    }
    __name(Vr, "Vr");
    c(Vr, "updateViewport");
    function N() {
      return p.width;
    }
    __name(N, "N");
    c(N, "width");
    function I() {
      return p.height;
    }
    __name(I, "I");
    c(I, "height");
    let X = {}, $e = {}, Oe = {};
    function ze(e) {
      return new w((e.x - p.viewport.x) * N() / p.viewport.width, (e.y - p.viewport.y) * I() / p.viewport.height);
    }
    __name(ze, "ze");
    c(ze, "windowToContent");
    function kr(e) {
      return new w(e.x * p.viewport.width / p.width, e.y * p.viewport.height / p.height);
    }
    __name(kr, "kr");
    c(kr, "contentToView");
    function Tt(e, t) {
      let n = ze(new w(e, t));
      a.mouseStarted && (a.mouseDeltaPos = n.sub(a.mousePos)), a.mousePos = n, a.mouseStarted = true, a.isMouseMoved = true;
    }
    __name(Tt, "Tt");
    c(Tt, "setMousePos"), X.mousemove = (e) => {
      let [t, n] = [e.offsetX, e.offsetY];
      m.ev.onOnce("input", () => {
        Tt(t, n), m.ev.trigger("mouseMove");
      });
    }, X.mousedown = (e) => {
      m.ev.onOnce("input", () => {
        let t = rr[e.button];
        t && a.mouseState.press(t), m.ev.trigger("mousePress", t);
      });
    }, X.mouseup = (e) => {
      m.ev.onOnce("input", () => {
        let t = rr[e.button];
        t && a.mouseState.release(t), m.ev.trigger("mouseRelease", t);
      });
    }, X.keydown = (e) => {
      Is.has(e.key) && e.preventDefault(), m.ev.onOnce("input", () => {
        let t = nr[e.key] || e.key.toLowerCase();
        t.length === 1 ? (m.ev.trigger("charInput", t), a.charInputted.push(t)) : t === "space" && (m.ev.trigger("charInput", " "), a.charInputted.push(" ")), e.repeat ? (a.keyState.pressRepeat(t), m.ev.trigger("keyPressRepeat", t)) : (a.keyState.press(t), m.ev.trigger("keyPressRepeat", t), m.ev.trigger("keyPress", t));
      });
    }, X.keyup = (e) => {
      m.ev.onOnce("input", () => {
        let t = nr[e.key] || e.key.toLowerCase();
        a.keyState.release(t), m.ev.trigger("keyRelease", t);
      });
    }, X.touchstart = (e) => {
      e.preventDefault(), m.ev.onOnce("input", () => {
        let t = [...e.changedTouches];
        t.forEach((n) => {
          m.ev.trigger("onTouchStart", ze(new w(n.clientX, n.clientY)), n);
        }), i.touchToMouse !== false && (Tt(t[0].clientX, t[0].clientY), a.mouseState.press("left"), m.ev.trigger("mousePress", "left"));
      });
    }, X.touchmove = (e) => {
      e.preventDefault(), m.ev.onOnce("input", () => {
        let t = [...e.changedTouches];
        t.forEach((n) => {
          m.ev.trigger("onTouchMove", ze(new w(n.clientX, n.clientY)), n);
        }), i.touchToMouse !== false && (m.ev.trigger("mouseMove", "left"), Tt(t[0].clientX, t[0].clientY));
      });
    }, X.touchend = (e) => {
      m.ev.onOnce("input", () => {
        [...e.changedTouches].forEach((n) => {
          m.ev.trigger("onTouchEnd", ze(new w(n.clientX, n.clientY)), n);
        }), i.touchToMouse !== false && (a.mouseState.release("left"), m.ev.trigger("mouseRelease", "left"));
      });
    }, X.touchcancel = (e) => {
      m.ev.onOnce("input", () => {
        [...e.changedTouches].forEach((n) => {
          m.ev.trigger("onTouchEnd", ze(new w(n.clientX, n.clientY)), n);
        }), i.touchToMouse !== false && (a.mouseState.release("left"), m.ev.trigger("mouseRelease", "left"));
      });
    }, X.wheel = (e) => {
      e.preventDefault(), m.ev.onOnce("input", () => {
        m.ev.trigger("scroll", new w(e.deltaX, e.deltaY));
      });
    }, X.contextmenu = (e) => e.preventDefault(), $e.visibilitychange = () => {
      switch (document.visibilityState) {
        case "visible":
          a.skipTime = true, F.paused || C.ctx.resume();
          break;
        case "hidden":
          i.backgroundAudio || C.ctx.suspend();
          break;
      }
    }, Oe.error = (e) => {
      e.error ? Lt(e.error) : Lt(new Error(e.message));
    }, Oe.unhandledrejection = (e) => Lt(e.reason);
    for (let e in X)
      a.canvas.addEventListener(e, X[e]);
    for (let e in $e)
      document.addEventListener(e, $e[e]);
    for (let e in Oe)
      window.addEventListener(e, Oe[e]);
    function Re() {
      return a.mousePos.clone();
    }
    __name(Re, "Re");
    c(Re, "mousePos");
    function pn() {
      return a.mouseDeltaPos.clone();
    }
    __name(pn, "pn");
    c(pn, "mouseDeltaPos");
    function it(e = "left") {
      return a.mouseState.pressed.has(e);
    }
    __name(it, "it");
    c(it, "isMousePressed");
    function jr(e = "left") {
      return a.mouseState.down.has(e);
    }
    __name(jr, "jr");
    c(jr, "isMouseDown");
    function At(e = "left") {
      return a.mouseState.released.has(e);
    }
    __name(At, "At");
    c(At, "isMouseReleased");
    function _r() {
      return a.isMouseMoved;
    }
    __name(_r, "_r");
    c(_r, "isMouseMoved");
    function Nr(e) {
      return e === void 0 ? a.keyState.pressed.size > 0 : a.keyState.pressed.has(e);
    }
    __name(Nr, "Nr");
    c(Nr, "isKeyPressed");
    function Hr(e) {
      return e === void 0 ? a.keyState.pressedRepeat.size > 0 : a.keyState.pressedRepeat.has(e);
    }
    __name(Hr, "Hr");
    c(Hr, "isKeyPressedRepeat");
    function qr(e) {
      return e === void 0 ? a.keyState.down.size > 0 : a.keyState.down.has(e);
    }
    __name(qr, "qr");
    c(qr, "isKeyDown");
    function $r(e) {
      return e === void 0 ? a.keyState.released.size > 0 : a.keyState.released.has(e);
    }
    __name($r, "$r");
    c($r, "isKeyReleased");
    function zr(e) {
      return a.virtualButtonState.pressed.has(e);
    }
    __name(zr, "zr");
    c(zr, "isVirtualButtonPressed");
    function Yr(e) {
      return a.virtualButtonState.down.has(e);
    }
    __name(Yr, "Yr");
    c(Yr, "isVirtualButtonDown");
    function Xr(e) {
      return a.virtualButtonState.released.has(e);
    }
    __name(Xr, "Xr");
    c(Xr, "isVirtualButtonReleased");
    function Kr() {
      return [...a.charInputted];
    }
    __name(Kr, "Kr");
    c(Kr, "charInputted");
    function Ot() {
      return a.time;
    }
    __name(Ot, "Ot");
    c(Ot, "time");
    function Wr() {
      return a.canvas.toDataURL();
    }
    __name(Wr, "Wr");
    c(Wr, "screenshot");
    function gn(e) {
      return e && (a.canvas.style.cursor = e), a.canvas.style.cursor;
    }
    __name(gn, "gn");
    c(gn, "setCursor");
    function Jr(e = true) {
      e ? Ws(a.canvas) : Js();
    }
    __name(Jr, "Jr");
    c(Jr, "setFullscreen");
    function Rt() {
      return Boolean(Qs());
    }
    __name(Rt, "Rt");
    c(Rt, "isFullscreen");
    function wn() {
      return a.isTouchScreen;
    }
    __name(wn, "wn");
    c(wn, "isTouchScreen");
    let F = { inspect: false, timeScale: 1, showLog: true, fps: () => a.fpsCounter.fps, numFrames: () => a.numFrames, stepFrame: Dn, drawCalls: () => p.drawCalls, clearLog: () => m.logs = [], log: (e) => {
      var _a;
      let t = (_a = i.logMax) != null ? _a : $s;
      m.logs.unshift(`${`[${Ot().toFixed(2)}].time `}[${(e == null ? void 0 : e.toString) ? e.toString() : e}].${e instanceof Error ? "error" : "info"}`), m.logs.length > t && (m.logs = m.logs.slice(0, t));
    }, error: (e) => F.log(new Error(e.toString ? e.toString() : e)), curRecording: null, get paused() {
      return a.paused;
    }, set paused(e) {
      a.paused = e, e ? C.ctx.suspend() : C.ctx.resume();
    } };
    function te() {
      return a.dt * F.timeScale;
    }
    __name(te, "te");
    c(te, "dt");
    function Qr(...e) {
      return e.length > 0 && (m.cam.pos = b(...e)), m.cam.pos ? m.cam.pos.clone() : ht();
    }
    __name(Qr, "Qr");
    c(Qr, "camPos");
    function Zr(...e) {
      return e.length > 0 && (m.cam.scale = b(...e)), m.cam.scale.clone();
    }
    __name(Zr, "Zr");
    c(Zr, "camScale");
    function ei(e) {
      return e !== void 0 && (m.cam.angle = e), m.cam.angle;
    }
    __name(ei, "ei");
    c(ei, "camRot");
    function ti(e = 12) {
      m.cam.shake = e;
    }
    __name(ti, "ti");
    c(ti, "shake");
    function Pt(e) {
      return m.cam.transform.multVec2(e);
    }
    __name(Pt, "Pt");
    c(Pt, "toScreen");
    function bn(e) {
      return m.cam.transform.invert().multVec2(e);
    }
    __name(bn, "bn");
    c(bn, "toWorld");
    function st(e) {
      let t = new B();
      return e.pos && t.translate(e.pos), e.scale && t.scale(e.scale), e.angle && t.rotate(e.angle), e.parent ? t.mult(e.parent.transform) : t;
    }
    __name(st, "st");
    c(st, "calcTransform");
    function vn(e) {
      let t = /* @__PURE__ */ new Map(), n = {}, s = new ue(), h = { id: Qn(), hidden: false, paused: false, transform: new B(), children: [], parent: null, add(o) {
        let l = (() => {
          if (Array.isArray(o))
            return vn(o);
          if (o.parent)
            throw new Error("Cannot add a game obj that already has a parent.");
          return o;
        })();
        return l.parent = this, l.transform = st(l), this.children.push(l), l.trigger("add", this), m.ev.trigger("add", this), l;
      }, readd(o) {
        let l = this.children.indexOf(o);
        return l !== -1 && (this.children.splice(l, 1), this.children.push(o)), o;
      }, remove(o) {
        let l = this.children.indexOf(o);
        l !== -1 && (o.parent = null, o.trigger("destroy"), m.ev.trigger("destroy", o), this.children.splice(l, 1));
      }, removeAll(o) {
        this.get(o).forEach((l) => this.remove(l));
      }, update() {
        this.paused || (this.get().forEach((o) => o.update()), this.trigger("update"));
      }, draw() {
        this.hidden || (ee(), V(this.pos), Ce(this.scale), Te(this.angle), this.trigger("draw"), this.get().forEach((o) => o.draw()), K());
      }, drawInspect() {
        this.hidden || (ee(), V(this.pos), Ce(this.scale), Te(this.angle), this.get().forEach((o) => o.drawInspect()), this.trigger("drawInspect"), K());
      }, use(o) {
        if (!o)
          return;
        if (typeof o == "string")
          return this.use({ id: o });
        o.id && (this.unuse(o.id), t.set(o.id, { cleanups: [] }));
        let l = o.id ? t.get(o.id) : n, d = o.id ? l.cleanups : [], f = c(() => {
          if (o.require) {
            for (let g of o.require)
              if (!this.c(g))
                throw new Error(`Component "${o.id}" requires component "${g}"`);
          }
        }, "checkDeps");
        o.destroy && d.push(o.destroy), o.require && !this.exists() && l.cleanups && d.push(this.on("add", f));
        for (let g in o)
          if (!Xs.has(g)) {
            if (typeof o[g] == "function") {
              let y = o[g].bind(this);
              if (Ks.has(g)) {
                d.push(this.on(g, y)), l[g] = y;
                continue;
              } else
                l[g] = y;
            } else
              l[g] = o[g];
            if (this[g] === void 0)
              Object.defineProperty(this, g, { get: () => l[g], set: (y) => l[g] = y, configurable: true, enumerable: true });
            else
              throw new Error(`Duplicate component property: "${g}"`);
          }
        this.exists() && (f(), o.add && o.add.call(this));
      }, unuse(o) {
        if (t.has(o)) {
          let l = t.get(o);
          l.cleanups.forEach((d) => d.cancel());
          for (let d in l)
            delete l[d];
        }
        t.delete(o);
      }, c(o) {
        return t.get(o);
      }, get(o) {
        return this.children.filter((l) => o ? l.is(o) : true).sort((l, d) => {
          var _a, _b;
          return ((_a = l.z) != null ? _a : 0) - ((_b = d.z) != null ? _b : 0);
        });
      }, getAll(o) {
        return this.children.sort((l, d) => {
          var _a, _b;
          return ((_a = l.z) != null ? _a : 0) - ((_b = d.z) != null ? _b : 0);
        }).flatMap((l) => [l, ...l.getAll(o)]).filter((l) => o ? l.is(o) : true);
      }, isAncestorOf(o) {
        return o.parent ? o.parent === this || this.isAncestorOf(o.parent) : false;
      }, exists() {
        return m.root.isAncestorOf(this);
      }, is(o) {
        if (o === "*")
          return true;
        if (Array.isArray(o)) {
          for (let l of o)
            if (!this.c(l))
              return false;
          return true;
        } else
          return this.c(o) != null;
      }, on(o, l) {
        return s.on(o, l.bind(this));
      }, trigger(o, ...l) {
        s.trigger(o, ...l), m.objEvents.trigger(o, this, ...l);
      }, destroy() {
        this.parent && this.parent.remove(this);
      }, inspect() {
        let o = {};
        for (let [l, d] of t)
          o[l] = d.inspect ? d.inspect() : null;
        return o;
      }, onAdd(o) {
        return this.on("add", o);
      }, onUpdate(o) {
        return this.on("update", o);
      }, onDraw(o) {
        return this.on("draw", o);
      }, onDestroy(o) {
        return this.on("destroy", o);
      }, clearEvents() {
        s.clear();
      } };
      for (let o of e)
        h.use(o);
      return h;
    }
    __name(vn, "vn");
    c(vn, "make");
    function Pe(e, t, n) {
      return m.objEvents[e] || (m.objEvents[e] = new ye()), m.objEvents.on(e, (s, ...h) => {
        s.is(t) && n(s, ...h);
      });
    }
    __name(Pe, "Pe");
    c(Pe, "on");
    let Dt = c((e, t) => {
      if (typeof e == "function" && t === void 0) {
        let n = Ke([{ update: e }]);
        return { get paused() {
          return n.paused;
        }, set paused(s) {
          n.paused = s;
        }, cancel: () => n.destroy() };
      } else if (typeof e == "string")
        return Pe("update", e, t);
    }, "onUpdate"), ni = c((e, t) => {
      if (typeof e == "function" && t === void 0) {
        let n = Ke([{ draw: e }]);
        return { get paused() {
          return n.hidden;
        }, set paused(s) {
          n.hidden = s;
        }, cancel: () => n.destroy() };
      } else if (typeof e == "string")
        return Pe("draw", e, t);
    }, "onDraw");
    function yn(e, t) {
      if (typeof e == "function" && t === void 0)
        return m.ev.on("add", e);
      if (typeof e == "string")
        return Pe("add", e, t);
    }
    __name(yn, "yn");
    c(yn, "onAdd");
    function ri(e, t) {
      if (typeof e == "function" && t === void 0)
        return m.ev.on("destroy", e);
      if (typeof e == "string")
        return Pe("destroy", e, t);
    }
    __name(ri, "ri");
    c(ri, "onDestroy");
    function ii(e, t, n) {
      return Pe("collide", e, (s, h, o) => h.is(t) && n(s, h, o));
    }
    __name(ii, "ii");
    c(ii, "onCollide");
    function ot(e, t) {
      On(e).forEach(t), yn(e, t);
    }
    __name(ot, "ot");
    c(ot, "forAllCurrentAndFuture");
    function si(e, t) {
      if (typeof e == "function")
        return Un(e);
      {
        let n = [];
        return ot(e, (s) => {
          if (!s.area)
            throw new Error("onClick() requires the object to have area() component");
          n.push(s.onClick(() => t(s)));
        }), ut(n);
      }
    }
    __name(si, "si");
    c(si, "onClick");
    function oi(e, t) {
      let n = [];
      return ot(e, (s) => {
        if (!s.area)
          throw new Error("onHover() requires the object to have area() component");
        n.push(s.onHover(() => t(s)));
      }), ut(n);
    }
    __name(oi, "oi");
    c(oi, "onHover");
    function ai(e, t) {
      let n = [];
      return ot(e, (s) => {
        if (!s.area)
          throw new Error("onHoverUpdate() requires the object to have area() component");
        n.push(s.onHoverUpdate(() => t(s)));
      }), ut(n);
    }
    __name(ai, "ai");
    c(ai, "onHoverUpdate");
    function ui(e, t) {
      let n = [];
      return ot(e, (s) => {
        if (!s.area)
          throw new Error("onHoverEnd() requires the object to have area() component");
        n.push(s.onHoverEnd(() => t(s)));
      }), ut(n);
    }
    __name(ui, "ui");
    c(ui, "onHoverEnd");
    function at(e, t) {
      let n = 0, s = [];
      t && s.push(t);
      let h = Dt(() => {
        n += te(), n >= e && (h.cancel(), s.forEach((o) => o()));
      });
      return { paused: h.paused, cancel: h.cancel, onFinish(o) {
        s.push(o);
      }, then(o) {
        return this.onFinish(o), this;
      } };
    }
    __name(at, "at");
    c(at, "wait");
    function ci(e, t) {
      let n = null, s = c(() => {
        n = at(e, s), t();
      }, "newAction");
      return n = at(0, s), { get paused() {
        return n.paused;
      }, set paused(h) {
        n.paused = h;
      }, cancel: () => n.cancel() };
    }
    __name(ci, "ci");
    c(ci, "loop");
    function ut(e) {
      return { get paused() {
        return e[0].paused;
      }, set paused(t) {
        e.forEach((n) => n.paused = t);
      }, cancel: () => e.forEach((t) => t.cancel()) };
    }
    __name(ut, "ut");
    c(ut, "joinEventControllers");
    let li = c((e, t) => {
      if (typeof e == "function")
        return m.ev.on("keyDown", e);
      if (typeof e == "string" && typeof t == "function")
        return m.ev.on("keyDown", (n) => n === e && t(e));
    }, "onKeyDown"), de = c((e, t) => {
      if (typeof e == "function")
        return m.ev.on("keyPress", e);
      if (typeof e == "string" && typeof t == "function")
        return m.ev.on("keyPress", (n) => n === e && t(e));
    }, "onKeyPress"), hi = c((e, t) => {
      if (typeof e == "function")
        return m.ev.on("keyPressRepeat", e);
      if (typeof e == "string" && typeof t == "function")
        return m.ev.on("keyPressRepeat", (n) => n === e && t(e));
    }, "onKeyPressRepeat"), di = c((e, t) => {
      if (typeof e == "function")
        return m.ev.on("keyRelease", e);
      if (typeof e == "string" && typeof t == "function")
        return m.ev.on("keyRelease", (n) => n === e && t(e));
    }, "onKeyRelease");
    function fi(e, t) {
      return typeof e == "function" ? m.ev.on("mouseDown", (n) => e(n)) : m.ev.on("mouseDown", (n) => n === e && t(n));
    }
    __name(fi, "fi");
    c(fi, "onMouseDown");
    function Un(e, t) {
      return typeof e == "function" ? m.ev.on("mousePress", (n) => e(n)) : m.ev.on("mousePress", (n) => n === e && t(n));
    }
    __name(Un, "Un");
    c(Un, "onMousePress");
    function mi(e, t) {
      return typeof e == "function" ? m.ev.on("mouseRelease", (n) => e(n)) : m.ev.on("mouseRelease", (n) => n === e && t(n));
    }
    __name(mi, "mi");
    c(mi, "onMouseRelease");
    function pi(e) {
      return m.ev.on("mouseMove", () => e(Re(), pn()));
    }
    __name(pi, "pi");
    c(pi, "onMouseMove");
    function gi(e) {
      return m.ev.on("charInput", e);
    }
    __name(gi, "gi");
    c(gi, "onCharInput");
    function wi(e) {
      return m.ev.on("onTouchStart", e);
    }
    __name(wi, "wi");
    c(wi, "onTouchStart");
    function bi(e) {
      return m.ev.on("onTouchMove", e);
    }
    __name(bi, "bi");
    c(bi, "onTouchMove");
    function vi(e) {
      return m.ev.on("onTouchEnd", e);
    }
    __name(vi, "vi");
    c(vi, "onTouchEnd");
    function yi(e) {
      return m.ev.on("scroll", e);
    }
    __name(yi, "yi");
    c(yi, "onScroll");
    function Ui(e, t) {
      return m.ev.on("virtualButtonDown", (n) => n === e && t());
    }
    __name(Ui, "Ui");
    c(Ui, "onVirtualButtonDown");
    function xi(e, t) {
      return m.ev.on("virtualButtonPress", (n) => n === e && t());
    }
    __name(xi, "xi");
    c(xi, "onVirtualButtonPress");
    function Ei(e, t) {
      return m.ev.on("virtualButtonRelease", (n) => n === e && t());
    }
    __name(Ei, "Ei");
    c(Ei, "onVirtualButtonRelease");
    function xn() {
      de("f1", () => {
        F.inspect = !F.inspect;
      }), de("f2", () => {
        F.clearLog();
      }), de("f8", () => {
        F.paused = !F.paused;
      }), de("f7", () => {
        F.timeScale = Ye(re(F.timeScale - 0.2, 0, 2), 1);
      }), de("f9", () => {
        F.timeScale = Ye(re(F.timeScale + 0.2, 0, 2), 1);
      }), de("f10", () => {
        F.stepFrame();
      });
    }
    __name(xn, "xn");
    c(xn, "enterDebugMode");
    function En() {
      de("b", () => an());
    }
    __name(En, "En");
    c(En, "enterBurpMode");
    function Si(e) {
      return e !== void 0 && (m.gravity = e), m.gravity;
    }
    __name(Si, "Si");
    c(Si, "gravity");
    function ct(...e) {
      return { id: "pos", pos: b(...e), moveBy(...t) {
        this.pos = this.pos.add(b(...t));
      }, move(...t) {
        this.moveBy(b(...t).scale(te()));
      }, moveTo(...t) {
        if (typeof t[0] == "number" && typeof t[1] == "number")
          return this.moveTo(b(t[0], t[1]), t[2]);
        let n = t[0], s = t[1];
        if (s === void 0) {
          this.pos = b(n);
          return;
        }
        let h = n.sub(this.pos);
        if (h.len() <= s * te()) {
          this.pos = b(n);
          return;
        }
        this.move(h.unit().scale(s));
      }, worldPos() {
        return this.parent ? this.parent.transform.multVec2(this.pos) : this.pos;
      }, screenPos() {
        return this.fixed ? this.pos : Pt(this.pos);
      }, inspect() {
        return `(${Math.round(this.pos.x)}, ${Math.round(this.pos.y)})`;
      }, drawInspect() {
        me({ color: T(255, 0, 0), radius: 4 / dn() });
      } };
    }
    __name(ct, "ct");
    c(ct, "pos");
    function lt(...e) {
      return e.length === 0 ? lt(1) : { id: "scale", scale: b(...e), scaleTo(...t) {
        this.scale = b(...t);
      }, scaleBy(...t) {
        this.scale.scale(b(...t));
      }, inspect() {
        return `(${Ye(this.scale.x, 2)}, ${Ye(this.scale.y, 2)})`;
      } };
    }
    __name(lt, "lt");
    c(lt, "scale");
    function Ci(e) {
      return { id: "rotate", angle: e != null ? e : 0, rotateBy(t) {
        this.angle += t;
      }, rotateTo(t) {
        this.angle = t;
      }, inspect() {
        return `${Math.round(this.angle)}`;
      } };
    }
    __name(Ci, "Ci");
    c(Ci, "rotate");
    function Ti(...e) {
      return { id: "color", color: T(...e), inspect() {
        return this.color.toString();
      } };
    }
    __name(Ti, "Ti");
    c(Ti, "color");
    function Ye(e, t) {
      return Number(e.toFixed(t));
    }
    __name(Ye, "Ye");
    c(Ye, "toFixed");
    function Ai(e) {
      return { id: "opacity", opacity: e != null ? e : 1, inspect() {
        return `${Ye(this.opacity, 1)}`;
      }, fadeOut(t = 1, n = Qe.linear) {
        return It(this.opacity, 0, t, (s) => this.opacity = s, n);
      } };
    }
    __name(Ai, "Ai");
    c(Ai, "opacity");
    function Mt(e) {
      if (!e)
        throw new Error("Please define an anchor");
      return { id: "anchor", anchor: e, inspect() {
        return typeof this.anchor == "string" ? this.anchor : this.anchor.toString();
      } };
    }
    __name(Mt, "Mt");
    c(Mt, "anchor");
    function Oi(e) {
      return { id: "z", z: e, inspect() {
        return `${this.z}`;
      } };
    }
    __name(Oi, "Oi");
    c(Oi, "z");
    function Ri(e, t) {
      return { id: "follow", require: ["pos"], follow: { obj: e, offset: t != null ? t : b(0) }, add() {
        e.exists() && (this.pos = this.follow.obj.pos.add(this.follow.offset));
      }, update() {
        e.exists() && (this.pos = this.follow.obj.pos.add(this.follow.offset));
      } };
    }
    __name(Ri, "Ri");
    c(Ri, "follow");
    function Pi(e, t) {
      let n = typeof e == "number" ? w.fromAngle(e) : e.unit();
      return { id: "move", require: ["pos"], update() {
        this.move(n.scale(t));
      } };
    }
    __name(Pi, "Pi");
    c(Pi, "move");
    let Di = 200;
    function Mi(e = {}) {
      var _a;
      let t = (_a = e.distance) != null ? _a : Di, n = false;
      return { id: "offscreen", require: ["pos"], isOffScreen() {
        let s = Pt(this.pos), h = new L(b(0), N(), I());
        return !Ge(h, s) && h.sdistToPoint(s) > t * t;
      }, onExitScreen(s) {
        return this.on("exitView", s);
      }, onEnterScreen(s) {
        return this.on("enterView", s);
      }, update() {
        this.isOffScreen() ? (n || (this.trigger("exitView"), n = true), e.hide && (this.hidden = true), e.pause && (this.paused = true), e.destroy && this.destroy()) : (n && (this.trigger("enterView"), n = false), e.hide && (this.hidden = false), e.pause && (this.paused = false));
      }, inspect() {
        return `${this.isOffScreen()}`;
      } };
    }
    __name(Mi, "Mi");
    c(Mi, "offscreen");
    function Fi(e = {}) {
      var _a, _b, _c, _d, _e2;
      let t = [];
      return { id: "area", colliding: {}, collisionIgnore: (_a = e.collisionIgnore) != null ? _a : [], add() {
        this.area.cursor && t.push(this.onHover(() => gn(this.area.cursor))), t.push(this.onCollideUpdate((n, s) => {
          this.colliding[n.id] || this.trigger("collide", n, s), this.colliding[n.id] = s;
        }));
      }, update() {
        for (let n in this.colliding) {
          let s = this.colliding[n];
          this.checkCollision(s.target) || (delete this.colliding[n], this.trigger("collideEnd", s.target, s));
        }
      }, drawInspect() {
        let n = this.localArea();
        ee(), Ce(this.area.scale), V(this.area.offset);
        let s = { outline: { width: 4 / dn(), color: T(0, 0, 255) }, anchor: this.anchor, fill: false, fixed: this.fixed };
        n instanceof L ? W(__spreadProps(__spreadValues({}, s), { pos: n.pos, width: n.width, height: n.height })) : n instanceof se ? pe(__spreadProps(__spreadValues({}, s), { pts: n.pts })) : n instanceof he && me(__spreadProps(__spreadValues({}, s), { pos: n.center, radius: n.radius })), K();
      }, destroy() {
        t.forEach((n) => n.cancel());
      }, area: { shape: (_b = e.shape) != null ? _b : null, scale: (_c = e.scale) != null ? _c : b(1), offset: (_d = e.offset) != null ? _d : b(0), cursor: (_e2 = e.cursor) != null ? _e2 : null }, isClicked() {
        return it() && this.isHovering();
      }, isHovering() {
        let n = this.fixed ? Re() : bn(Re());
        return this.hasPoint(n);
      }, checkCollision(n) {
        if (this === n || !n.area || !n.exists())
          return null;
        let s = this.worldArea(), h = n.worldArea();
        return zn(s, h);
      }, isColliding(n) {
        let s = this.checkCollision(n);
        return s && !s.isZero();
      }, isTouching(n) {
        return Boolean(this.checkCollision(n));
      }, onClick(n) {
        return this.onUpdate(() => {
          this.isClicked() && n();
        });
      }, onHover(n) {
        let s = false;
        return this.onUpdate(() => {
          s ? s = this.isHovering() : this.isHovering() && (s = true, n());
        });
      }, onHoverUpdate(n) {
        return this.onUpdate(() => {
          this.isHovering() && n();
        });
      }, onHoverEnd(n) {
        let s = false;
        return this.onUpdate(() => {
          s ? this.isHovering() || (s = false, n()) : s = this.isHovering();
        });
      }, onCollide(n, s) {
        if (typeof n == "function" && s === void 0)
          return this.on("collide", n);
        if (typeof n == "string")
          return this.onCollide((h, o) => {
            h.is(n) && s(h, o);
          });
      }, onCollideUpdate(n, s) {
        if (typeof n == "function" && s === void 0)
          return this.on("collideUpdate", n);
        if (typeof n == "string")
          return this.on("collideUpdate", (h, o) => h.is(n) && s(h, o));
      }, onCollideEnd(n, s) {
        if (typeof n == "function" && s === void 0)
          return this.on("collideEnd", n);
        if (typeof n == "string")
          return this.on("collideEnd", (h) => h.is(n) && s(h));
      }, hasPoint(n) {
        return $n(this.worldArea(), n);
      }, pushOut(n) {
        let s = this.checkCollision(n);
        s && (this.pos = this.pos.add(s));
      }, pushOutAll() {
        m.root.getAll().forEach(this.pushOut);
      }, localArea() {
        return this.area.shape ? this.area.shape : this.renderArea();
      }, worldArea() {
        var _a2;
        let n = this.localArea();
        if (!(n instanceof se || n instanceof L))
          throw new Error("Only support polygon and rect shapes for now");
        let s = this.transform.clone().scale(b((_a2 = this.area.scale) != null ? _a2 : 1)).translate(this.area.offset);
        if (n instanceof L) {
          let h = Ze(this.anchor || bt).add(1, 1).scale(-0.5).scale(n.width, n.height);
          s.translate(h);
        }
        return n.transform(s);
      }, screenArea() {
        let n = this.worldArea();
        return this.fixed ? n : n.transform(m.cam.transform);
      } };
    }
    __name(Fi, "Fi");
    c(Fi, "area");
    function Xe(e) {
      return { color: e.color, opacity: e.opacity, anchor: e.anchor, outline: e.outline, fixed: e.fixed, shader: e.shader, uniform: e.uniform };
    }
    __name(Xe, "Xe");
    c(Xe, "getRenderProps");
    function Ft(e, t = {}) {
      var _a, _b, _c;
      let n = null, s = null;
      if (!e)
        throw new Error("Please pass the resource name or data to sprite()");
      let h = c((o, l, d, f) => {
        let g = b(1, 1);
        return d && f ? (g.x = d / (o.width * l.w), g.y = f / (o.height * l.h)) : d ? (g.x = d / (o.width * l.w), g.y = g.x) : f && (g.y = f / (o.height * l.h), g.x = g.y), g;
      }, "calcTexScale");
      return { id: "sprite", width: 0, height: 0, frame: t.frame || 0, quad: t.quad || new G(0, 0, 1, 1), animSpeed: (_a = t.animSpeed) != null ? _a : 1, flipX: (_b = t.flipX) != null ? _b : false, flipY: (_c = t.flipY) != null ? _c : false, draw() {
        var _a2, _b2;
        if (!n)
          return;
        let o = n.frames[(_a2 = this.frame) != null ? _a2 : 0];
        if (!o)
          throw new Error(`Frame not found: ${(_b2 = this.frame) != null ? _b2 : 0}`);
        St(Object.assign(Xe(this), { tex: n.tex, quad: o, flipX: this.flipX, flipY: this.flipY, tiled: t.tiled, width: t.width, height: t.height }));
      }, update() {
        if (!n) {
          let l = sn(e);
          if (!l || !l.data)
            return;
          let d = l.data.frames[0].clone();
          t.quad && (d = d.scale(t.quad));
          let f = h(l.data.tex, d, t.width, t.height);
          this.width = l.data.tex.width * d.w * f.x, this.height = l.data.tex.height * d.h * f.y, t.anim && this.play(t.anim), n = l.data, this.trigger("spriteLoaded", n);
        }
        if (!s)
          return;
        let o = n.anims[s.name];
        if (typeof o == "number") {
          this.frame = o;
          return;
        }
        if (o.speed === 0)
          throw new Error("Sprite anim speed cannot be 0");
        s.timer += te() * this.animSpeed, s.timer >= 1 / s.speed && (s.timer = 0, o.from > o.to ? (this.frame--, this.frame < o.to && (s.loop ? this.frame = o.from : (this.frame++, s.onEnd(), this.stop()))) : (this.frame++, this.frame > o.to && (s.loop ? this.frame = o.from : (this.frame--, s.onEnd(), this.stop()))));
      }, play(o, l = {}) {
        var _a2, _b2, _c2, _d, _e2, _f, _g;
        if (!n) {
          this.on("spriteLoaded", () => {
            this.play(o, l);
          });
          return;
        }
        let d = n.anims[o];
        if (!d)
          throw new Error(`Anim not found: ${o}`);
        s && this.stop(), s = typeof d == "number" ? { name: o, timer: 0, loop: false, pingpong: false, speed: 0, onEnd: () => {
        } } : { name: o, timer: 0, loop: (_b2 = (_a2 = l.loop) != null ? _a2 : d.loop) != null ? _b2 : false, pingpong: (_d = (_c2 = l.pingpong) != null ? _c2 : d.pingpong) != null ? _d : false, speed: (_f = (_e2 = l.speed) != null ? _e2 : d.speed) != null ? _f : 10, onEnd: (_g = l.onEnd) != null ? _g : () => {
        } }, this.frame = typeof d == "number" ? d : d.from, this.trigger("animStart", o);
      }, stop() {
        if (!s)
          return;
        let o = s.name;
        s = null, this.trigger("animEnd", o);
      }, numFrames() {
        return n ? n.frames.length : 0;
      }, curAnim() {
        return s == null ? void 0 : s.name;
      }, onAnimEnd(o, l) {
        return this.on("animEnd", (d) => {
          d === o && l();
        });
      }, onAnimStart(o, l) {
        return this.on("animStart", (d) => {
          d === o && l();
        });
      }, renderArea() {
        return new L(b(0), this.width, this.height);
      }, inspect() {
        if (typeof e == "string")
          return `"${e}"`;
      } };
    }
    __name(Ft, "Ft");
    c(Ft, "sprite");
    function Bi(e, t = {}) {
      var _a;
      function n(s) {
        var _a2, _b;
        let h = ge(Object.assign(Xe(s), { text: s.text + "", size: s.textSize, font: s.font, width: t.width && s.width, align: s.align, letterSpacing: s.letterSpacing, lineSpacing: s.lineSpacing, transform: s.textTransform, styles: s.textStyles }));
        return t.width || (s.width = h.width / (((_a2 = s.scale) == null ? void 0 : _a2.x) || 1)), s.height = h.height / (((_b = s.scale) == null ? void 0 : _b.y) || 1), h;
      }
      __name(n, "n");
      return c(n, "update"), { id: "text", text: e, textSize: (_a = t.size) != null ? _a : Ns, font: t.font, width: t.width, height: 0, align: t.align, lineSpacing: t.lineSpacing, letterSpacing: t.letterSpacing, textTransform: t.transform, textStyles: t.styles, add() {
        Bt(() => n(this));
      }, draw() {
        we(n(this));
      }, renderArea() {
        return new L(b(0), this.width, this.height);
      } };
    }
    __name(Bi, "Bi");
    c(Bi, "text");
    function Li(e, t, n = {}) {
      return { id: "rect", width: e, height: t, radius: n.radius || 0, draw() {
        W(Object.assign(Xe(this), { width: this.width, height: this.height, radius: this.radius }));
      }, renderArea() {
        return new L(b(0), this.width, this.height);
      }, inspect() {
        return `${Math.ceil(this.width)}, ${Math.ceil(this.height)}`;
      } };
    }
    __name(Li, "Li");
    c(Li, "rect");
    function Ii(e, t) {
      return { id: "rect", width: e, height: t, draw() {
        Ae(Object.assign(Xe(this), { width: this.width, height: this.height }));
      }, renderArea() {
        return new L(b(0), this.width, this.height);
      }, inspect() {
        return `${Math.ceil(this.width)}, ${Math.ceil(this.height)}`;
      } };
    }
    __name(Ii, "Ii");
    c(Ii, "uvquad");
    function Gi(e) {
      return { id: "circle", radius: e, draw() {
        me(Object.assign(Xe(this), { radius: this.radius }));
      }, renderArea() {
        return new L(b(-this.radius), this.radius * 2, this.radius * 2);
      }, inspect() {
        return `${Math.ceil(this.radius)}`;
      } };
    }
    __name(Gi, "Gi");
    c(Gi, "circle");
    function Vi(e = 1, t = T(0, 0, 0)) {
      return { id: "outline", outline: { width: e, color: t } };
    }
    __name(Vi, "Vi");
    c(Vi, "outline");
    function Sn(e, t) {
      let n = new ye();
      return e && t && n.pushd(new fe(e, t)), { id: "timer", wait(s, h) {
        let o = [h], l = new fe(s, () => o.forEach((f) => f())), d = n.pushd(l);
        return { get paused() {
          return l.paused;
        }, set paused(f) {
          l.paused = f;
        }, cancel: d, onFinish(f) {
          o.push(f);
        }, then(f) {
          return this.onFinish(f), this;
        } };
      }, update() {
        n.forEach((s, h) => {
          s.tick(te()) && n.delete(h);
        });
      } };
    }
    __name(Sn, "Sn");
    c(Sn, "timer");
    let ki = 640, ji = 65536;
    function _i(e = {}) {
      var _a, _b, _c, _d;
      let t = 0, n = null, s = null, h = false, o = [];
      return { id: "body", require: ["pos", "area"], jumpForce: (_a = e.jumpForce) != null ? _a : ki, gravityScale: (_b = e.gravityScale) != null ? _b : 1, isStatic: (_c = e.isStatic) != null ? _c : false, mass: (_d = e.mass) != null ? _d : 1, add() {
        if (this.mass === 0)
          throw new Error("Can't set body mass to 0");
        o.push(this.onCollideUpdate((l, d) => {
          if (!!l.is("body") && !d.resolved && (this.trigger("beforePhysicsResolve", d), l.trigger("beforePhysicsResolve", d.reverse()), !d.resolved && !(this.isStatic && l.isStatic))) {
            if (!this.isStatic && !l.isStatic) {
              let f = this.mass + l.mass;
              this.pos = this.pos.add(d.displacement.scale(l.mass / f)), l.pos = l.pos.add(d.displacement.scale(-this.mass / f)), this.transform = st(this), l.transform = st(l);
            } else {
              let f = !this.isStatic && l.isStatic ? d : d.reverse();
              f.source.pos = f.source.pos.add(f.displacement), f.source.transform = st(f.source);
            }
            d.resolved = true, this.trigger("physicsResolve", d), l.trigger("physicsResolve", d.reverse());
          }
        })), o.push(this.onPhysicsResolve((l) => {
          m.gravity && (l.isBottom() && this.isFalling() ? (t = 0, n = l.target, s = l.target.pos, h ? h = false : this.trigger("ground", n)) : l.isTop() && this.isJumping() && (t = 0, this.trigger("headbutt", l.target)));
        }));
      }, update() {
        var _a2;
        if (!m.gravity || this.isStatic)
          return;
        if (h && (n = null, s = null, this.trigger("fallOff"), h = false), n)
          if (!this.isTouching(n) || !n.exists() || !n.is("body"))
            h = true;
          else {
            !n.pos.eq(s) && e.stickToPlatform !== false && this.moveBy(n.pos.sub(s)), s = n.pos;
            return;
          }
        let l = t;
        t += m.gravity * this.gravityScale * te(), t = Math.min(t, (_a2 = e.maxVelocity) != null ? _a2 : ji), l < 0 && t >= 0 && this.trigger("fall"), this.move(0, t);
      }, destroy() {
        o.forEach((l) => l.cancel());
      }, onPhysicsResolve(l) {
        return this.on("physicsResolve", l);
      }, onBeforePhysicsResolve(l) {
        return this.on("beforePhysicsResolve", l);
      }, curPlatform() {
        return n;
      }, isGrounded() {
        return n !== null;
      }, isFalling() {
        return t > 0;
      }, isJumping() {
        return t < 0;
      }, jump(l) {
        n = null, s = null, t = -l || -this.jumpForce;
      }, onGround(l) {
        return this.on("ground", l);
      }, onFall(l) {
        return this.on("fall", l);
      }, onFallOff(l) {
        return this.on("fallOff", l);
      }, onHeadbutt(l) {
        return this.on("headbutt", l);
      } };
    }
    __name(_i, "_i");
    c(_i, "body");
    function Ni(e = 2) {
      let t = e, n = [];
      return { id: "doubleJump", require: ["body"], numJumps: e, add() {
        n.push(this.onGround(() => {
          t = this.numJumps;
        }));
      }, destroy() {
        n.forEach((s) => s.cancel());
      }, doubleJump(s) {
        t <= 0 || (t < this.numJumps && this.trigger("doubleJump"), t--, this.jump(s));
      }, onDoubleJump(s) {
        return this.on("doubleJump", s);
      }, inspect() {
        return `${t}`;
      } };
    }
    __name(Ni, "Ni");
    c(Ni, "doubleJump");
    function Hi(e, t = {}) {
      return { id: "shader", shader: e, uniform: t };
    }
    __name(Hi, "Hi");
    c(Hi, "shader");
    function qi() {
      return { id: "fixed", fixed: true };
    }
    __name(qi, "qi");
    c(qi, "fixed");
    function Cn(e) {
      return { id: "stay", stay: true, scenesToStay: e };
    }
    __name(Cn, "Cn");
    c(Cn, "stay");
    function $i(e) {
      if (e == null)
        throw new Error("health() requires the initial amount of hp");
      return { id: "health", hurt(t = 1) {
        this.setHP(e - t), this.trigger("hurt");
      }, heal(t = 1) {
        this.setHP(e + t), this.trigger("heal");
      }, hp() {
        return e;
      }, setHP(t) {
        e = t, e <= 0 && this.trigger("death");
      }, onHurt(t) {
        return this.on("hurt", t);
      }, onHeal(t) {
        return this.on("heal", t);
      }, onDeath(t) {
        return this.on("death", t);
      }, inspect() {
        return `${e}`;
      } };
    }
    __name($i, "$i");
    c($i, "health");
    function zi(e, t = {}) {
      var _a;
      if (e == null)
        throw new Error("lifespan() requires time");
      let n = (_a = t.fade) != null ? _a : 0;
      return { id: "lifespan", add() {
        return __async(this, null, function* () {
          yield at(e), n > 0 && this.opacity && (yield It(this.opacity, 0, n, (s) => this.opacity = s, Qe.linear)), this.destroy();
        });
      } };
    }
    __name(zi, "zi");
    c(zi, "lifespan");
    function Yi(e, t, n) {
      if (!e)
        throw new Error("state() requires an initial state");
      let s = {};
      function h(f) {
        s[f] || (s[f] = { enter: new Z(), end: new Z(), update: new Z(), draw: new Z() });
      }
      __name(h, "h");
      c(h, "initStateEvents");
      function o(f, g, y) {
        return h(g), s[g][f].add(y);
      }
      __name(o, "o");
      c(o, "on");
      function l(f, g, ...y) {
        h(g), s[g][f].trigger(...y);
      }
      __name(l, "l");
      c(l, "trigger");
      let d = false;
      return { id: "state", state: e, enterState(f, ...g) {
        if (d = true, t && !t.includes(f))
          throw new Error(`State not found: ${f}`);
        let y = this.state;
        if (n) {
          if (!(n == null ? void 0 : n[y]))
            return;
          let x = typeof n[y] == "string" ? [n[y]] : n[y];
          if (!x.includes(f))
            throw new Error(`Cannot transition state from "${y}" to "${f}". Available transitions: ${x.map((M) => `"${M}"`).join(", ")}`);
        }
        l("end", y, ...g), this.state = f, l("enter", f, ...g), l("enter", `${y} -> ${f}`, ...g);
      }, onStateTransition(f, g, y) {
        return o("enter", `${f} -> ${g}`, y);
      }, onStateEnter(f, g) {
        return o("enter", f, g);
      }, onStateUpdate(f, g) {
        return o("update", f, g);
      }, onStateDraw(f, g) {
        return o("draw", f, g);
      }, onStateEnd(f, g) {
        return o("end", f, g);
      }, update() {
        d || (l("enter", e), d = true), l("update", this.state);
      }, draw() {
        l("draw", this.state);
      }, inspect() {
        return this.state;
      } };
    }
    __name(Yi, "Yi");
    c(Yi, "state");
    function Xi(e = 1) {
      let t = 0, n = false;
      return { require: ["opacity"], add() {
        this.opacity = 0;
      }, update() {
        n || (t += te(), this.opacity = mt(t, 0, e, 0, 1), t >= e && (this.opacity = 1, n = true));
      } };
    }
    __name(Xi, "Xi");
    c(Xi, "fadeIn");
    function Bt(e) {
      U.loaded ? e() : m.ev.on("load", e);
    }
    __name(Bt, "Bt");
    c(Bt, "onLoad");
    function Ki(e, t) {
      m.scenes[e] = t;
    }
    __name(Ki, "Ki");
    c(Ki, "scene");
    function Wi(e, ...t) {
      if (!m.scenes[e])
        throw new Error(`Scene not found: ${e}`);
      m.ev.onOnce("frameEnd", () => {
        m.ev = new ue(), m.objEvents = new ue(), m.root.get().forEach((n) => {
          (!n.stay || n.scenesToStay && !n.scenesToStay.includes(e)) && m.root.remove(n);
        }), m.root.clearEvents(), m.cam = { pos: null, scale: b(1), angle: 0, shake: 0, transform: new B() }, m.gravity = 0, m.scenes[e](...t), i.debug !== false && xn(), i.burp && En();
      });
    }
    __name(Wi, "Wi");
    c(Wi, "go");
    function Ji(e, t) {
      try {
        return JSON.parse(window.localStorage[e]);
      } catch (e2) {
        return t ? (Tn(e, t), t) : null;
      }
    }
    __name(Ji, "Ji");
    c(Ji, "getData");
    function Tn(e, t) {
      window.localStorage[e] = JSON.stringify(t);
    }
    __name(Tn, "Tn");
    c(Tn, "setData");
    function An(e) {
      let t = e(De);
      for (let n in t)
        De[n] = t[n], i.global !== false && (window[n] = t[n]);
      return De;
    }
    __name(An, "An");
    c(An, "plug");
    function ht() {
      return b(N() / 2, I() / 2);
    }
    __name(ht, "ht");
    c(ht, "center");
    function Qi(e, t) {
      return { id: "tile", tilePos: t.clone(), setTilePos(...n) {
        let s = b(...n);
        this.tilePos = s.clone(), this.pos = b(this.tilePos.x * e.tileWidth(), this.tilePos.y * e.tileHeight());
      }, moveLeft() {
        this.setTilePos(this.tilePos.add(b(-1, 0)));
      }, moveRight() {
        this.setTilePos(this.tilePos.add(b(1, 0)));
      }, moveUp() {
        this.setTilePos(this.tilePos.add(b(0, -1)));
      }, moveDown() {
        this.setTilePos(this.tilePos.add(b(0, 1)));
      } };
    }
    __name(Qi, "Qi");
    c(Qi, "tile");
    function Zi() {
      return { id: "obstacle", require: ["tile"], isObstacle: true };
    }
    __name(Zi, "Zi");
    c(Zi, "obstacle");
    function es(e, t) {
      var _a;
      if (!t.tileWidth || !t.tileHeight)
        throw new Error("Must provide tileWidth and tileHeight.");
      let n = Ke([ct((_a = t.pos) != null ? _a : b(0))]), s = e.length, h = 0, o = { id: "level", tileWidth() {
        return t.tileWidth;
      }, tileHeight() {
        return t.tileHeight;
      }, getPos(...l) {
        let d = b(...l);
        return b(d.x * t.tileWidth, d.y * t.tileHeight);
      }, spawn(l, ...d) {
        let f = b(...d), g = (() => {
          if (t.tiles[l]) {
            if (typeof t.tiles[l] != "function")
              throw new Error("Level symbol def must be a function returning a component list");
            return t.tiles[l](f);
          } else if (t.wildcardTile)
            return t.wildcardTile(l, f);
        })();
        if (!g)
          return;
        let y = b(f.x * t.tileWidth, f.y * t.tileHeight);
        for (let x of g)
          if (x.id === "pos") {
            y.x += x.pos.x, y.y += x.pos.y;
            break;
          }
        return g.push(ct(y)), g.push(Qi(this, f)), n.add(g);
      }, numColumns() {
        return h;
      }, numRows() {
        return s;
      }, levelWidth() {
        return h * t.tileWidth;
      }, levelHeight() {
        return s * t.tileHeight;
      } };
      return n.use(o), e.forEach((l, d) => {
        let f = l.split("");
        h = Math.max(f.length, h), f.forEach((g, y) => {
          n.spawn(g, b(y, d));
        });
      }), n;
    }
    __name(es, "es");
    c(es, "addLevel");
    function ts(e) {
      let t = a.canvas.captureStream(e), n = C.ctx.createMediaStreamDestination();
      C.masterNode.connect(n);
      let s = new MediaRecorder(t), h = [];
      return s.ondataavailable = (o) => {
        o.data.size > 0 && h.push(o.data);
      }, s.onerror = () => {
        C.masterNode.disconnect(n), t.getTracks().forEach((o) => o.stop());
      }, s.start(), { resume() {
        s.resume();
      }, pause() {
        s.pause();
      }, stop() {
        return s.stop(), C.masterNode.disconnect(n), t.getTracks().forEach((o) => o.stop()), new Promise((o) => {
          s.onstop = () => {
            o(new Blob(h, { type: "video/mp4" }));
          };
        });
      }, download(o = "kaboom.mp4") {
        this.stop().then((l) => $t(o, l));
      } };
    }
    __name(ts, "ts");
    c(ts, "record");
    function ns() {
      return document.activeElement === a.canvas;
    }
    __name(ns, "ns");
    c(ns, "isFocused");
    function rs(e) {
      e.destroy();
    }
    __name(rs, "rs");
    c(rs, "destroy");
    let Ke = m.root.add.bind(m.root), is = m.root.readd.bind(m.root), ss = m.root.removeAll.bind(m.root), On = m.root.get.bind(m.root), Rn = m.root.getAll.bind(m.root);
    function Pn(e = 2, t = 1) {
      let n = 0;
      return { id: "boom", require: ["scale"], update() {
        let s = Math.sin(n * e) * t;
        s < 0 && this.destroy(), this.scale = b(s), n += te();
      } };
    }
    __name(Pn, "Pn");
    c(Pn, "boom");
    let os = Se(null, er), as = Se(null, tr);
    function us(e, t = {}) {
      var _a, _b;
      let n = Ke([ct(e), Cn()]), s = (t.speed || 1) * 5, h = t.scale || 1;
      n.add([Ft(as), lt(0), Mt("center"), Pn(s, h), ...(_a = t.comps) != null ? _a : []]);
      let o = n.add([Ft(os), lt(0), Mt("center"), Sn(0.4 / s, () => o.use(Pn(s, h))), ...(_b = t.comps) != null ? _b : []]);
      return o.onDestroy(() => n.destroy()), n;
    }
    __name(us, "us");
    c(us, "addKaboom");
    function cs() {
      m.ev.trigger("input"), a.keyState.down.forEach((e) => m.ev.trigger("keyDown", e)), a.mouseState.down.forEach((e) => m.ev.trigger("mouseDown", e)), a.virtualButtonState.down.forEach((e) => m.ev.trigger("virtualButtonDown", e));
    }
    __name(cs, "cs");
    c(cs, "inputFrame");
    function Dn() {
      m.root.update();
    }
    __name(Dn, "Dn");
    c(Dn, "updateFrame");
    let ls = 64;
    class dt {
      constructor(t, n, s, h = false) {
        __publicField(this, "source");
        __publicField(this, "target");
        __publicField(this, "displacement");
        __publicField(this, "resolved", false);
        this.source = t, this.target = n, this.displacement = s, this.resolved = h;
      }
      reverse() {
        return new dt(this.target, this.source, this.displacement.scale(-1), this.resolved);
      }
      isLeft() {
        return this.displacement.x > 0;
      }
      isRight() {
        return this.displacement.x < 0;
      }
      isTop() {
        return this.displacement.y > 0;
      }
      isBottom() {
        return this.displacement.y < 0;
      }
      preventResolve() {
        this.resolved = true;
      }
    }
    __name(dt, "dt");
    c(dt, "Collision");
    function hs() {
      let e = {}, t = i.hashGridSize || ls, n = new B(), s = [];
      function h(o) {
        if (s.push(n.clone()), o.pos && n.translate(o.pos), o.scale && n.scale(o.scale), o.angle && n.rotate(o.angle), o.transform = n.clone(), o.c("area") && !o.paused) {
          let l = o, f = l.worldArea().bbox(), g = Math.floor(f.pos.x / t), y = Math.floor(f.pos.y / t), x = Math.ceil((f.pos.x + f.width) / t), M = Math.ceil((f.pos.y + f.height) / t), D = /* @__PURE__ */ new Set();
          for (let $ = g; $ <= x; $++)
            for (let z2 = y; z2 <= M; z2++)
              if (!e[$])
                e[$] = {}, e[$][z2] = [l];
              else if (!e[$][z2])
                e[$][z2] = [l];
              else {
                let be = e[$][z2];
                e:
                  for (let J of be) {
                    if (!J.exists() || D.has(J.id))
                      continue;
                    for (let R of l.collisionIgnore)
                      if (J.is(R))
                        continue e;
                    for (let R of J.collisionIgnore)
                      if (l.is(R))
                        continue e;
                    let H = l.checkCollision(J);
                    if (H && !H.isZero()) {
                      let R = new dt(l, J, H);
                      l.trigger("collideUpdate", J, R);
                      let k = R.reverse();
                      k.resolved = R.resolved, J.trigger("collideUpdate", l, k);
                    }
                    D.add(J.id);
                  }
                be.push(l);
              }
        }
        o.get().forEach(h), n = s.pop();
      }
      __name(h, "h");
      c(h, "checkObj"), h(m.root);
    }
    __name(hs, "hs");
    c(hs, "checkFrame");
    function ds() {
      var _a;
      let e = m.cam, t = w.fromAngle(Je(0, 360)).scale(e.shake);
      e.shake = Ie(e.shake, 0, 5 * te()), e.transform = new B().translate(ht()).scale(e.scale).rotate(e.angle).translate(((_a = e.pos) != null ? _a : ht()).scale(-1).add(t)), m.root.draw(), ce();
    }
    __name(ds, "ds");
    c(ds, "drawFrame");
    function fs() {
      let e = _();
      oe(() => {
        let t = N() / 2, n = 24, s = b(N() / 2, I() / 2).sub(b(t / 2, n / 2));
        W({ pos: b(0), width: N(), height: I(), color: T(0, 0, 0) }), W({ pos: s, width: t, height: n, fill: false, outline: { width: 4 } }), W({ pos: s, width: t * e, height: n });
      }), m.ev.trigger("loading", e);
    }
    __name(fs, "fs");
    c(fs, "drawLoadScreen");
    function Mn(e, t) {
      oe(() => {
        let n = b(8);
        ee(), V(e);
        let s = ge({ text: t, font: vt, size: 16, pos: n, color: T(255, 255, 255), fixed: true }), h = s.width + n.x * 2, o = s.height + n.x * 2;
        e.x + h >= N() && V(b(-h, 0)), e.y + o >= I() && V(b(0, -o)), W({ width: h, height: o, color: T(0, 0, 0), radius: 4, opacity: 0.8, fixed: true }), we(s), K();
      });
    }
    __name(Mn, "Mn");
    c(Mn, "drawInspectText");
    function ms() {
      if (F.inspect) {
        let e = null;
        for (let t of Rn())
          if (t.c("area") && t.isHovering()) {
            e = t;
            break;
          }
        if (m.root.drawInspect(), e) {
          let t = [], n = e.inspect();
          for (let s in n)
            n[s] ? t.push(`${s}: ${n[s]}`) : t.push(`${s}`);
          Mn(kr(Re()), t.join(`
`));
        }
        Mn(b(8), `FPS: ${F.fps()}`);
      }
      F.paused && oe(() => {
        ee(), V(N(), 0), V(-8, 8);
        let e = 32;
        W({ width: e, height: e, anchor: "topright", color: T(0, 0, 0), opacity: 0.8, radius: 4, fixed: true });
        for (let t = 1; t <= 2; t++)
          W({ width: 4, height: e * 0.6, anchor: "center", pos: b(-e / 3 * t, e * 0.5), color: T(255, 255, 255), radius: 2, fixed: true });
        K();
      }), F.timeScale !== 1 && oe(() => {
        ee(), V(N(), I()), V(-8, -8);
        let e = 8, t = ge({ text: F.timeScale.toFixed(1), font: vt, size: 16, color: T(255, 255, 255), pos: b(-e), anchor: "botright", fixed: true });
        W({ width: t.width + e * 2 + e * 4, height: t.height + e * 2, anchor: "botright", color: T(0, 0, 0), opacity: 0.8, radius: 4, fixed: true });
        for (let n = 0; n < 2; n++) {
          let s = F.timeScale < 1;
          cn({ p1: b(-t.width - e * (s ? 2 : 3.5), -e), p2: b(-t.width - e * (s ? 2 : 3.5), -e - t.height), p3: b(-t.width - e * (s ? 3.5 : 2), -e - t.height / 2), pos: b(-n * e * 1 + (s ? -e * 0.5 : 0), 0), color: T(255, 255, 255), fixed: true });
        }
        we(t), K();
      }), F.curRecording && oe(() => {
        ee(), V(0, I()), V(24, -24), me({ radius: 12, color: T(255, 0, 0), opacity: _t(0, 1, Ot() * 4), fixed: true }), K();
      }), F.showLog && m.logs.length > 0 && oe(() => {
        ee(), V(0, I()), V(8, -8);
        let e = 8, t = ge({ text: m.logs.join(`
`), font: vt, pos: b(e, -e), anchor: "botleft", size: 16, width: N() * 0.6, lineSpacing: e / 2, fixed: true, styles: { time: { color: T(127, 127, 127) }, info: { color: T(255, 255, 255) }, error: { color: T(255, 0, 127) } } });
        W({ width: t.width + e * 2, height: t.height + e * 2, anchor: "botleft", color: T(0, 0, 0), radius: 4, opacity: 0.8, fixed: true }), we(t), K();
      });
    }
    __name(ms, "ms");
    c(ms, "drawDebug");
    function ps() {
      let e = Re(), t = c((s, h, o) => {
        me({ radius: 80 / 2, pos: s, outline: { width: 4, color: T(0, 0, 0) }, opacity: 0.5, fixed: true }), o && rt({ text: o, pos: s, color: T(0, 0, 0), size: 40, anchor: "center", opacity: 0.5, fixed: true }), it("left") && qn(new he(s, 80 / 2), e) && m.ev.onOnce("input", () => {
          a.virtualButtonState.press(h), m.ev.trigger("virtualButtonPress", h), a.keyState.press(h), m.ev.trigger("keyPress", h);
        }), At("left") && m.ev.onOnce("input", () => {
          a.virtualButtonState.release(h), m.ev.trigger("virtualButtonRelease", h), a.keyState.release(h), m.ev.trigger("keyRelease", h);
        });
      }, "drawCircleButton"), n = c((s, h, o) => {
        W({ width: 64, height: 64, pos: s, outline: { width: 4, color: T(0, 0, 0) }, radius: 4, anchor: "center", opacity: 0.5, fixed: true }), o && rt({ text: o, pos: s, color: T(0, 0, 0), size: 40, anchor: "center", opacity: 0.5, fixed: true }), it("left") && Ge(new L(s.add(-64 / 2, -64 / 2), 64, 64), e) && m.ev.onOnce("input", () => {
          a.virtualButtonState.press(h), m.ev.trigger("virtualButtonPress", h), a.keyState.press(h), m.ev.trigger("keyPress", h);
        }), At("left") && m.ev.onOnce("input", () => {
          a.virtualButtonState.release(h), m.ev.trigger("virtualButtonRelease", h), a.keyState.release(h), m.ev.trigger("keyRelease", h);
        });
      }, "drawSquareButton");
      oe(() => {
        t(b(N() - 80, I() - 160), "a"), t(b(N() - 160, I() - 80), "b"), n(b(60, I() - 124), "left"), n(b(188, I() - 124), "right"), n(b(124, I() - 188), "up"), n(b(124, I() - 60), "down");
      });
    }
    __name(ps, "ps");
    c(ps, "drawVirtualControls"), i.debug !== false && xn(), i.burp && En();
    function gs(e) {
      m.ev.on("loading", e);
    }
    __name(gs, "gs");
    c(gs, "onLoadUpdate");
    function ws(e) {
      m.ev.on("resize", e);
    }
    __name(ws, "ws");
    c(ws, "onResize");
    function bs(e) {
      m.ev.on("error", e);
    }
    __name(bs, "bs");
    c(bs, "onError");
    function Lt(e) {
      Fn(() => {
        oe(() => {
          let s = N(), h = I(), o = { size: 36, width: s - 32 * 2, letterSpacing: 4, lineSpacing: 4, font: vt, fixed: true };
          W({ width: s, height: h, color: T(0, 0, 255), fixed: true });
          let l = ge(__spreadProps(__spreadValues({}, o), { text: e.name, pos: b(32), color: T(255, 128, 0), fixed: true }));
          we(l), rt(__spreadProps(__spreadValues({}, o), { text: e.message, pos: b(32, 32 + l.height + 16), fixed: true })), K(), m.ev.trigger("error", e);
        });
      });
    }
    __name(Lt, "Lt");
    c(Lt, "handleErr");
    function vs() {
      a.keyState.update(), a.mouseState.update(), a.virtualButtonState.update(), a.charInputted = [], a.isMouseMoved = false;
    }
    __name(vs, "vs");
    c(vs, "resetInputState");
    function Fn(e) {
      a.loopID !== null && cancelAnimationFrame(a.loopID);
      let t = c((n) => {
        if (a.stopped)
          return;
        if (document.visibilityState !== "visible") {
          a.loopID = requestAnimationFrame(t);
          return;
        }
        let s = n / 1e3, h = s - a.realTime;
        a.realTime = s, a.skipTime || (a.dt = h, a.time += te(), a.fpsCounter.tick(a.dt)), a.skipTime = false, a.numFrames++, Rr(), e(), Dr(), vs(), m.ev.trigger("frameEnd"), a.loopID = requestAnimationFrame(t);
      }, "frame");
      t(0);
    }
    __name(Fn, "Fn");
    c(Fn, "run");
    function ys() {
      m.ev.onOnce("frameEnd", () => {
        a.stopped = true, u.clear(u.COLOR_BUFFER_BIT | u.DEPTH_BUFFER_BIT | u.STENCIL_BUFFER_BIT);
        let e = u.getParameter(u.MAX_TEXTURE_IMAGE_UNITS);
        for (let t = 0; t < e; t++)
          u.activeTexture(u.TEXTURE0 + t), u.bindTexture(u.TEXTURE_2D, null), u.bindTexture(u.TEXTURE_CUBE_MAP, null);
        u.bindBuffer(u.ARRAY_BUFFER, null), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null), u.bindRenderbuffer(u.RENDERBUFFER, null), u.bindFramebuffer(u.FRAMEBUFFER, null), r.forEach((t) => t()), u.deleteBuffer(p.vbuf), u.deleteBuffer(p.ibuf);
        for (let t in X)
          a.canvas.removeEventListener(t, X[t]);
        for (let t in $e)
          document.removeEventListener(t, $e[t]);
        for (let t in Oe)
          window.removeEventListener(t, Oe[t]);
      });
    }
    __name(ys, "ys");
    c(ys, "quit");
    function It(e, t, n, s, h = Qe.linear) {
      let o = 0, l = [], d = Dt(() => {
        o += te();
        let f = Math.min(o / n, 1);
        s(Ie(e, t, h(f))), f === 1 && (d.cancel(), s(t), l.forEach((g) => g()));
      });
      return { get paused() {
        return d.paused;
      }, set paused(f) {
        d.paused = f;
      }, onFinish(f) {
        l.push(f);
      }, then(f) {
        return this.onFinish(f), this;
      }, cancel() {
        d.cancel();
      }, finish() {
        d.cancel(), s(t), l.forEach((f) => f());
      } };
    }
    __name(It, "It");
    c(It, "tween");
    let ft = true;
    Fn(() => {
      U.loaded || _() === 1 && !ft && (U.loaded = true, vr(), m.ev.trigger("load")), !U.loaded && i.loadingScreen !== false || ft ? fs() : (cs(), F.paused || Dn(), hs(), ds(), i.debug !== false && ms(), i.virtualControls && wn() && ps()), ft && (ft = false);
    });
    let De = { VERSION: Ls, loadRoot: et, loadProgress: _, loadSprite: Se, loadSpriteAtlas: Ut, loadSound: xr, loadBitmapFont: _e, loadFont: je, loadShader: yr, loadShaderURL: Ur, loadAseprite: br, loadPedit: wr, loadBean: Er, load: q, getSprite: en, getSound: tn, getFont: Sr, getBitmapFont: nn, getShader: rn, Asset: S, SpriteData: O, SoundData: P, width: N, height: I, center: ht, dt: te, time: Ot, screenshot: Wr, record: ts, isFocused: ns, setCursor: gn, setFullscreen: Jr, isFullscreen: Rt, isTouchScreen: wn, onLoad: Bt, onLoadUpdate: gs, onResize: ws, onError: bs, camPos: Qr, camScale: Zr, camRot: ei, shake: ti, toScreen: Pt, toWorld: bn, gravity: Si, add: Ke, destroy: rs, destroyAll: ss, get: On, getAll: Rn, readd: is, pos: ct, scale: lt, rotate: Ci, color: Ti, opacity: Ai, anchor: Mt, area: Fi, sprite: Ft, text: Bi, rect: Li, circle: Gi, uvquad: Ii, outline: Vi, body: _i, doubleJump: Ni, shader: Hi, timer: Sn, fixed: qi, stay: Cn, health: $i, lifespan: zi, z: Oi, move: Pi, offscreen: Mi, follow: Ri, state: Yi, fadeIn: Xi, obstacle: Zi, on: Pe, onUpdate: Dt, onDraw: ni, onAdd: yn, onDestroy: ri, onCollide: ii, onClick: si, onHover: oi, onHoverUpdate: ai, onHoverEnd: ui, onKeyDown: li, onKeyPress: de, onKeyPressRepeat: hi, onKeyRelease: di, onMouseDown: fi, onMousePress: Un, onMouseRelease: mi, onMouseMove: pi, onCharInput: gi, onTouchStart: wi, onTouchMove: bi, onTouchEnd: vi, onScroll: yi, onVirtualButtonPress: xi, onVirtualButtonDown: Ui, onVirtualButtonRelease: Ei, mousePos: Re, mouseDeltaPos: pn, isKeyDown: qr, isKeyPressed: Nr, isKeyPressedRepeat: Hr, isKeyReleased: $r, isMouseDown: jr, isMousePressed: it, isMouseReleased: At, isMouseMoved: _r, isVirtualButtonPressed: zr, isVirtualButtonDown: Yr, isVirtualButtonReleased: Xr, charInputted: Kr, loop: ci, wait: at, play: Ne, volume: Ar, burp: an, audioCtx: C.ctx, Timer: fe, Line: ne, Rect: L, Circle: he, Polygon: se, Vec2: w, Color: A, Mat4: B, Quad: G, RNG: Le, rand: Je, randi: Nt, randSeed: kn, vec2: b, rgb: T, hsl2rgb: Gn, quad: Vn, choose: _n, chance: jn, lerp: Ie, tween: It, easings: Qe, map: mt, mapc: In, wave: _t, deg2rad: le, rad2deg: jt, testLineLine: Be, testRectRect: Nn, testRectLine: Hn, testRectPoint: Ge, drawSprite: Br, drawText: rt, formatText: ge, drawRect: W, drawLine: qe, drawLines: un, drawTriangle: cn, drawCircle: me, drawEllipse: ln, drawUVQuad: Ae, drawPolygon: pe, drawFormattedText: we, drawMasked: Lr, drawSubtracted: Ir, pushTransform: ee, popTransform: K, pushTranslate: V, pushScale: Ce, pushRotate: Te, pushMatrix: Fr, usePostEffect: Pr, debug: F, scene: Ki, go: Wi, addLevel: es, getData: Ji, setData: Tn, download: wt, downloadJSON: Jn, downloadText: qt, downloadBlob: $t, plug: An, ASCII_CHARS: ir, canvas: a.canvas, addKaboom: us, LEFT: w.LEFT, RIGHT: w.RIGHT, UP: w.UP, DOWN: w.DOWN, RED: A.RED, GREEN: A.GREEN, BLUE: A.BLUE, YELLOW: A.YELLOW, MAGENTA: A.MAGENTA, CYAN: A.CYAN, WHITE: A.WHITE, BLACK: A.BLACK, quit: ys, Event: Z, EventHandler: ue };
    if (i.plugins && i.plugins.forEach(An), i.global !== false)
      for (let e in De)
        window[e] = De[e];
    return a.canvas.focus(), De;
  }, "default");

  // code/binary_heap.ts
  var BinaryHeap = class {
    constructor(compareFn = (a, b2) => a < b2) {
      this._compareFn = compareFn;
      this._items = [];
    }
    insert(item) {
      this._items.push(item);
      this.moveUp(this._items.length - 1);
    }
    remove() {
      if (this._items.length === 0)
        return null;
      const item = this._items[0];
      const lastItem = this._items.pop();
      if (this._items.length !== 0) {
        this._items[0] = lastItem;
        this.moveDown(0);
      }
      return item;
    }
    update(item) {
      const index = this._items.indexOf(item);
      if (index >= 0) {
        this.moveUp(index);
      }
    }
    clear() {
      this._items.splice(0, this._items.length);
    }
    moveUp(pos2) {
      while (pos2 > 0) {
        const parent = Math.floor((pos2 - 1) / 2);
        if (!this._compareFn(this._items[pos2], this._items[parent])) {
          if (this._items[pos2] >= this._items[parent])
            break;
        }
        this.swap(pos2, parent);
        pos2 = parent;
      }
    }
    moveDown(pos2) {
      while (pos2 < Math.floor(this._items.length / 2)) {
        let child = 2 * pos2 + 1;
        if (child < this._items.length - 1 && !this._compareFn(this._items[child], this._items[child + 1]))
          ++child;
        if (this._compareFn(this._items[pos2], this._items[child]))
          break;
        this.swap(pos2, child);
        pos2 = child;
      }
    }
    swap(index1, index2) {
      [this._items[index1], this._items[index2]] = [this._items[index2], this._items[index1]];
    }
    get length() {
      return this._items.length;
    }
  };
  __name(BinaryHeap, "BinaryHeap");

  // code/main.ts
  Ro();
  loadSprite("bean", "sprites/bean.png");
  function tile(level, p) {
    return {
      id: "tile",
      tilePos: p.clone(),
      setTilePos(...args) {
        const p2 = vec2(...args);
        this.tilePos = p2.clone();
        this.pos = vec2(
          this.tilePos.x * level.tileWidth(),
          this.tilePos.y * level.tileHeight()
        );
      },
      getLevel() {
        return level;
      },
      moveLeft() {
        this.setTilePos(this.tilePos.add(vec2(-1, 0)));
      },
      moveRight() {
        this.setTilePos(this.tilePos.add(vec2(1, 0)));
      },
      moveUp() {
        this.setTilePos(this.tilePos.add(vec2(0, -1)));
      },
      moveDown() {
        this.setTilePos(this.tilePos.add(vec2(0, 1)));
      }
    };
  }
  __name(tile, "tile");
  function obstacle(isObstacle = true) {
    let _isObstacle = isObstacle;
    return {
      id: "obstacle",
      require: ["tile"],
      set isObstacle(isObstacle2) {
        console.log("changed obstacle");
        if (_isObstacle !== isObstacle2) {
          _isObstacle = isObstacle2;
          this.getLevel().invalidateNavigationMap();
        }
      },
      get isObstacle() {
        console.log("got obstacle");
        return _isObstacle;
      }
    };
  }
  __name(obstacle, "obstacle");
  function edges(mask = 15 /* All */) {
    const lookup = {
      "left": 1 /* Left */,
      "top": 2 /* Top */,
      "right": 4 /* Right */,
      "bottom": 8 /* Bottom */
    };
    const _mask = Array.isArray(mask) ? mask.map((s) => lookup[s] || 0).reduce((mask2, dir) => mask2 | dir, 0) : mask;
    return {
      id: "edges",
      require: ["tile"],
      mask: _mask,
      canGo(direction) {
        return (_mask & direction) === direction;
      }
    };
  }
  __name(edges, "edges");
  function cost(cost2 = 1) {
    return {
      id: "cost",
      require: ["tile"],
      cost: cost2
    };
  }
  __name(cost, "cost");
  function pathfinding() {
    let _costMap;
    let _edgeMap;
    let _connectivityMap;
    return {
      id: "pathfinding",
      require: ["level"],
      add() {
        this.onNavigationMapInvalid(() => {
          console.log("onNavigationMapInvalid");
          this.invalidateNavigationMap();
          this.trigger("navigation_map_changed");
        });
      },
      invalidateNavigationMap() {
        console.log("Invalidating maps");
        _costMap = null;
        _edgeMap = null;
        _connectivityMap = null;
      },
      onNavigationMapChanged(cb) {
        return this.on("navigation_map_changed", cb);
      },
      getTilePath(from, to, diagonals) {
        var _a;
        if (!_costMap) {
          this._createCostMap();
          console.log("Cost map", _costMap);
        }
        if (!_edgeMap) {
          this._createEdgeMap();
          console.log("Edge map", _edgeMap);
        }
        if (!_connectivityMap) {
          this._createConnectivityMap();
          console.log("Connectivity map", _connectivityMap);
        }
        const numColumns = this.numColumns();
        const numRows = this.numRows();
        if (from.x < 0 || from.x >= numColumns || from.y < 0 || from.y >= numRows) {
          console.log("start outside grid");
          return null;
        }
        if (to.x < 0 || to.x >= numColumns || to.y < 0 || to.y >= numRows) {
          console.log("goal outside grid");
          return null;
        }
        const start = this._tile2Hash(from);
        const goal = this._tile2Hash(to);
        if (_costMap[goal] === Infinity) {
          console.log("goal inaccessible");
          return null;
        }
        if (start === goal) {
          console.log("same tile");
          return [];
        }
        if (_connectivityMap[start] != -1 && _connectivityMap[start] !== _connectivityMap[goal]) {
          console.log("different region");
          return null;
        }
        ;
        const frontier = new BinaryHeap((a, b2) => a.cost < b2.cost);
        frontier.insert({ cost: 0, node: start });
        const cameFrom = /* @__PURE__ */ new Map();
        cameFrom.set(start, start);
        const costSoFar = /* @__PURE__ */ new Map();
        costSoFar.set(start, 0);
        while (frontier.length !== 0) {
          const current = (_a = frontier.remove()) == null ? void 0 : _a.node;
          if (current === goal)
            break;
          const neighbours = this._getNeighbours(current, diagonals);
          for (let next of neighbours) {
            const newCost = (costSoFar.get(current) || 0) + this._getCost(current, next) + this._getHeuristic(next, goal);
            if (!costSoFar.has(next) || newCost < costSoFar.get(next)) {
              costSoFar.set(next, newCost);
              frontier.insert({ cost: newCost, node: next });
              cameFrom.set(next, current);
            }
          }
        }
        const path = [];
        let node = goal;
        const p = this._hash2Tile(node);
        path.push(p);
        while (node !== start) {
          node = cameFrom.get(node);
          const p2 = this._hash2Tile(node);
          path.push(p2);
        }
        return path.reverse();
      },
      getPath(from, to, diagonals) {
        const tw = this.tileWidth();
        const th = this.tileHeight();
        const path = this.getTilePath(this.pos2Tile(from), this.pos2Tile(to), diagonals);
        if (path) {
          return [from, ...path.slice(1, -1).map((tilePos) => tilePos.scale(tw, th).add(tw / 2, th / 2)), to];
        } else {
          return null;
        }
      },
      _getNeighbours(node, diagonals) {
        const numColumns = this.numColumns();
        const numRows = this.numRows();
        const n = [];
        const x = Math.floor(node % numColumns);
        const left = x > 0 && _edgeMap[node] & 1 /* Left */ && _costMap[node - 1] !== Infinity;
        const top = node >= numColumns && _edgeMap[node] & 2 /* Top */ && _costMap[node - numColumns] !== Infinity;
        const right = x < numColumns - 1 && _edgeMap[node] & 4 /* Right */ && _costMap[node + 1] !== Infinity;
        const bottom = node < numColumns * numRows - numColumns - 1 && _edgeMap[node] & 8 /* Bottom */ && _costMap[node + numColumns] !== Infinity;
        if (diagonals) {
          if (left) {
            if (top) {
              n.push(node - numColumns - 1);
            }
            n.push(node - 1);
            if (bottom) {
              n.push(node + numColumns - 1);
            }
          }
          if (top) {
            n.push(node - numColumns);
          }
          if (right) {
            if (top) {
              n.push(node - numColumns + 1);
            }
            n.push(node + 1);
            if (bottom) {
              n.push(node + numColumns + 1);
            }
          }
          if (bottom) {
            n.push(node + numColumns);
          }
        } else {
          if (left) {
            n.push(node - 1);
          }
          if (top) {
            n.push(node - numColumns);
          }
          if (right) {
            n.push(node + 1);
          }
          if (bottom) {
            n.push(node + numColumns);
          }
        }
        return n;
      },
      _getCost(node, neighbour) {
        return _costMap[neighbour];
      },
      _getHeuristic(node, goal) {
        const p1 = this._hash2Tile(node);
        const p2 = this._hash2Tile(goal);
        return p1.dist(p2);
      },
      _createCostMap() {
        const spatialMap = this.getSpatialMap();
        const size = this.numRows() * this.numColumns();
        if (!_costMap) {
          _costMap = new Array(size);
        } else {
          _costMap.length = size;
        }
        _costMap.fill(1, 0, size);
        for (let i = 0; i < spatialMap.length; i++) {
          const objects = spatialMap[i];
          if (objects) {
            const len = objects.length;
            let cost2 = 0;
            for (let j = 0; j < len; j++) {
              const object = objects[j];
              if (object.isObstacle !== void 0) {
                if (object.isObstacle) {
                  cost2 = Infinity;
                  break;
                }
              } else {
                cost2 += object.cost || 0;
              }
            }
            _costMap[i] = cost2 || 1;
          }
        }
      },
      _createEdgeMap() {
        const spatialMap = this.getSpatialMap();
        const size = this.numRows() * this.numColumns();
        if (!_edgeMap) {
          _edgeMap = new Array(size);
        } else {
          _edgeMap.length = size;
        }
        _edgeMap.fill(15 /* All */, 0, size);
        for (let i = 0; i < spatialMap.length; i++) {
          const objects = spatialMap[i];
          if (objects) {
            const len = objects.length;
            let mask = 15 /* All */;
            for (let j = 0; j < len; j++) {
              if (objects[j].mask !== void 0) {
                mask &= objects[j].mask;
              }
            }
            _edgeMap[i] = mask;
          }
        }
      },
      _createConnectivityMap() {
        const traverse = /* @__PURE__ */ __name((i, index2) => {
          let frontier = [];
          frontier.push(i);
          while (frontier.length > 0) {
            const i2 = frontier.pop();
            this._getNeighbours(i2).forEach((i3) => {
              if (_connectivityMap[i3] < 0) {
                _connectivityMap[i3] = index2;
                frontier.push(i3);
              }
            });
          }
        }, "traverse");
        const size = this.numRows() * this.numColumns();
        if (!_connectivityMap) {
          _connectivityMap = new Array(size);
        } else {
          _connectivityMap.length = size;
        }
        _connectivityMap.fill(-1, 0, size);
        let index = 0;
        for (let i = 0; i < _costMap.length; i++) {
          if (_connectivityMap[i] >= 0) {
            index++;
            continue;
          }
          traverse(i, index);
          index++;
        }
      }
    };
  }
  __name(pathfinding, "pathfinding");
  function pathfindingstub() {
    return {
      id: "pathfindingstub",
      invalidateNavigationMap() {
        this.unuse("pathfindingstub");
        this.use(pathfinding());
        return this.invalidateNavigationMap();
      },
      onNavigationMapChanged(cb) {
        this.unuse("pathfindingstub");
        this.use(pathfinding());
        return this.onNavigationMapChanged(cb);
      },
      getTilePath(from, to, diagonals) {
        this.unuse("pathfindingstub");
        this.use(pathfinding());
        return this.getTilePath(from, to, diagonals);
      },
      getPath(from, to, diagonals) {
        this.unuse("pathfindingstub");
        this.use(pathfinding());
        return this.getPath(from, to, diagonals);
      }
    };
  }
  __name(pathfindingstub, "pathfindingstub");
  function addLevel(map2, opt) {
    var _a;
    if (!opt.tileWidth || !opt.tileHeight) {
      throw new Error("Must provide tileWidth and tileHeight.");
    }
    const level = add([
      pos((_a = opt.pos) != null ? _a : vec2(0))
    ]);
    const numRows = map2.length;
    let numColumns = 0;
    let spatialMap;
    const levelComp = {
      id: "level",
      tileWidth() {
        return opt.tileWidth;
      },
      tileHeight() {
        return opt.tileHeight;
      },
      getPos(...args) {
        const p = vec2(...args);
        return vec2(
          p.x * opt.tileWidth,
          p.y * opt.tileHeight
        );
      },
      spawn(key, ...args) {
        const p = vec2(...args);
        const comps = (() => {
          if (opt.tiles[key]) {
            if (typeof opt.tiles[key] !== "function") {
              throw new Error("Level symbol def must be a function returning a component list");
            }
            return opt.tiles[key](p);
          } else if (opt.wildcardTile) {
            return opt.wildcardTile(key, p);
          }
        })();
        if (!comps) {
          return;
        }
        const posComp = vec2(
          p.x * opt.tileWidth,
          p.y * opt.tileHeight
        );
        for (const comp of comps) {
          if (comp.id === "pos") {
            posComp.x += comp.pos.x;
            posComp.y += comp.pos.y;
            break;
          }
        }
        comps.push(pos(posComp));
        comps.push(tile(this, p));
        const object = level.add(comps);
        if (spatialMap) {
          this._insertIntoSpatialMap(object);
          this.trigger("spatial_map_changed");
          if (object.isObstacle !== void 0 || object.cost) {
            this.trigger("navigation_map_invalid");
          }
        }
        return object;
      },
      numRows() {
        return numRows;
      },
      numColumns() {
        return numColumns;
      },
      levelWidth() {
        return numColumns * opt.tileWidth;
      },
      levelHeight() {
        return numRows * opt.tileHeight;
      },
      tile2Pos(tilePos) {
        return tilePos.scale(opt.tileWidth, opt.tileHeight);
      },
      pos2Tile(pos2) {
        return vec2(Math.floor(pos2.x / opt.tileWidth), Math.floor(pos2.y / opt.tileHeight));
      },
      getSpatialMap() {
        if (!spatialMap) {
          this._createSpatialMap();
        }
        return spatialMap;
      },
      onSpatialMapChanged(cb) {
        return this.on("spatial_map_changed", cb);
      },
      onNavigationMapInvalid(cb) {
        return this.on("navigation_map_invalid", cb);
      },
      getAt(tilePos) {
        if (!spatialMap) {
          this._createSpatialMap();
        }
        const hash = this._tile2Hash(tilePos);
        return spatialMap[hash] || [];
      },
      update() {
        if (spatialMap) {
          this._updateSpatialMap();
        }
      },
      _tile2Hash(tilePos) {
        return tilePos.x + tilePos.y * numColumns;
      },
      _hash2Tile(hash) {
        return vec2(Math.floor(hash % numColumns), Math.floor(hash / numColumns));
      },
      _createSpatialMap() {
        spatialMap = [];
        for (const child of this.children) {
          this._insertIntoSpatialMap(child);
        }
      },
      _updateSpatialMap() {
        let spatialMapChanged = false;
        let navigationMapChanged = false;
        for (const child of this.children) {
          const tilePos = this.pos2Tile(child.pos);
          if (child.tilePos.x != tilePos.x || child.tilePos.y != tilePos.y) {
            spatialMapChanged = true;
            navigationMapChanged = navigationMapChanged || (child.isObstacle !== void 0 || child.cost);
            this._removeFromSpatialMap(child);
            child.tilePos.x = tilePos.x;
            child.tilePos.y = tilePos.y;
            this._insertIntoSpatialMap(child);
          }
        }
        if (spatialMapChanged) {
          console.log("spatialMapChanged");
          this.trigger("spatial_map_changed");
        }
        if (navigationMapChanged) {
          console.log("navigationMapChanged");
          this.trigger("navigation_map_invalid");
        }
      },
      _insertIntoSpatialMap(object) {
        const hash = this._tile2Hash(object.tilePos);
        if (spatialMap[hash]) {
          spatialMap[hash].push(object);
        } else {
          spatialMap[hash] = [object];
        }
      },
      _removeFromSpatialMap(object) {
        const hash = this._tile2Hash(object.tilePos);
        if (spatialMap[hash]) {
          const index = spatialMap[hash].indexOf(object);
          if (index >= 0) {
            spatialMap[hash].splice(index, 1);
          }
        }
      }
    };
    level.use(levelComp);
    level.use(pathfindingstub());
    map2.forEach((row, i) => {
      const keys = row.split("");
      numColumns = Math.max(keys.length, numColumns);
      keys.forEach((key, j) => {
        level.spawn(key, vec2(j, i));
      });
    });
    return level;
  }
  __name(addLevel, "addLevel");
  function agent({ speed = 64, diagonals = true } = {}) {
    let _target = null;
    let _path = null;
    let _index = null;
    let _speed = speed || 1;
    let _diagonals = diagonals;
    let _changedEventCleanup = null;
    function reflectPoint(point, focus) {
      return point.add(focus.sub(point).scale(2));
    }
    __name(reflectPoint, "reflectPoint");
    function seek(target) {
      return (agent2) => {
        return target.pos.sub(agent2.pos).unit();
      };
    }
    __name(seek, "seek");
    function flee(target) {
      return (agent2) => {
        return agent2.pos.sub(target.pos).unit();
      };
    }
    __name(flee, "flee");
    function cohereWith(targets, distance, angle) {
      return (agent2) => {
        let pos2 = vec2();
        let count = 0;
        for (const target of targets) {
          if (target === agent2) {
            continue;
          }
          if (target.pos.sdist(agent2.pos) < distance * distance) {
            pos2 = pos2.add(target.pos);
            count++;
          }
        }
        return count ? pos2.scale(1 / count).sub(agent2.pos).unit() : pos2;
      };
    }
    __name(cohereWith, "cohereWith");
    function separateFrom(targets, distance, angle) {
      return (agent2) => {
        let pos2 = vec2();
        let count = 0;
        for (const target of targets) {
          if (target === agent2) {
            continue;
          }
          if (target.pos.sdist(agent2.pos) < distance * distance) {
            pos2 = pos2.add(target.pos);
            count++;
          }
        }
        return count ? agent2.pos.sub(pos2.scale(1 / count)).unit() : pos2;
      };
    }
    __name(separateFrom, "separateFrom");
    function alignWith(targets, distance, angle) {
      return (agent2) => {
        let dir = vec2();
        let count = 0;
        for (const target of targets) {
          if (target === agent2) {
            continue;
          }
          if (target.pos.sdist(agent2.pos) < distance * distance) {
            dir = dir.add(target.vel);
            count++;
          }
        }
        return count ? dir.unit() : dir;
      };
    }
    __name(alignWith, "alignWith");
    const _rules = [];
    let _moving = 0;
    let _dir = vec2();
    return {
      id: "agent",
      require: ["pos", "tile"],
      getDistanceToTarget() {
        return _target ? this.pos.dist(_target) : 0;
      },
      getNextLocation() {
        return _path && _index ? _path[_index] : null;
      },
      getPath() {
        return _path ? _path.slice() : null;
      },
      getTarget() {
        return _target;
      },
      isNavigationFinished() {
        return _path ? _index === null : true;
      },
      isTargetReachable() {
        return _path !== null;
      },
      isTargetReached() {
        return _target ? this.pos.eq(_target) : true;
      },
      setTarget(target) {
        _target = target;
        _path = this.getLevel().getPath(this.pos, target, _diagonals);
        const started = _index === null;
        _index = _path ? 0 : null;
        if (_path) {
          if (!_changedEventCleanup) {
            _changedEventCleanup = this.getLevel().onNavigationMapChanged(() => {
              if (_path && _index !== null) {
                console.log("recalculating path");
                _path = this.getLevel().getPath(this.pos, target, _diagonals);
                _index = _path ? 0 : null;
                if (_path) {
                  this.trigger("navigation-next", this, _path[_index]);
                } else {
                  this.trigger("navigation-ended", this);
                }
              }
            });
            this.onDestroy(() => {
              _changedEventCleanup.cancel();
            });
          }
          if (started) {
            this.trigger("navigation-started", this);
          }
          this.trigger("navigation-next", this, _path[_index]);
        } else {
          this.trigger("navigation-ended", this);
        }
      },
      seekAgent(target) {
        _rules.push(seek(target));
      },
      fleeAgent(target) {
        _rules.push(flee(target));
      },
      cohereWithAgents(targets, distance, angle) {
        _rules.push(cohereWith(targets, distance, angle));
      },
      separateFromAgents(targets, distance, angle) {
        _rules.push(separateFrom(targets, distance, angle));
      },
      alignWithAgents(targets, distance, angle) {
        _rules.push(alignWith(targets, distance, angle));
      },
      set speed(speed2) {
        _speed = speed2;
      },
      get dir() {
        return _dir;
      },
      update() {
        if (_path && _index !== null) {
          if (this.pos.sdist(_path[_index]) < 2) {
            if (_index === _path.length - 1) {
              this.pos = _target.clone();
              _index = null;
              this.trigger("navigation-ended", this);
              this.trigger("target-reached", this);
              return;
            } else {
              _index++;
              this.trigger("navigation-next", this, _path[_index]);
            }
          }
          this.moveTo(_path[_index], _speed);
        } else if (_rules.length) {
          let dir = vec2();
          for (const rule of _rules) {
            const v = rule(this);
            dir = dir.add(v);
          }
          if (dir.x !== 0 || dir.y !== 0) {
            _dir = dir;
            this.setTarget(this.pos.add(dir.scale(_speed)));
          }
        }
      },
      onNavigationStarted(cb) {
        return this.on("navigation-started", cb);
      },
      onNavigationNext(cb) {
        return this.on("navigation-next", cb);
      },
      onNavigationEnded(cb) {
        return this.on("navigation-ended", cb);
      },
      onTargetReached(cb) {
        return this.on("target-reached", cb);
      },
      inspect() {
        return {
          target: JSON.stringify(_target),
          path: JSON.stringify(_path)
        };
      }
    };
  }
  __name(agent, "agent");
  var map = [
    "~epw~~~~~~~~",
    "*yuf+>~~~~~~",
    "!g^kn#->~/->",
    "|######i~|#i",
    "|######i~|#i",
    "|######i~|#i",
    "l=#####i~l=j",
    "~~|####i~~~~",
    "~~l=====xxxb"
  ];
  onLoad(() => {
    loadSprite(
      "ground",
      "sprites/Tilemap_Flat.png",
      {
        sliceX: 10,
        sliceY: 4
      }
    );
    loadSprite(
      "elevation",
      "sprites/Tilemap_Elevation.png",
      {
        sliceX: 4,
        sliceY: 8
      }
    );
    loadSprite(
      "bridge",
      "sprites/Bridge_All.png",
      {
        sliceX: 3,
        sliceY: 4
      }
    );
    loadSprite("water", "sprites/Water.png");
    loadAseprite("pawn_blue", "sprites/Pawn_Blue.png", "Pawn_Blue.json");
    loadAseprite("tree", "sprites/Tree.png", "Tree.json");
    loadAseprite("sheep", "sprites/Happy_Sheep.png", "Happy_Sheep.json");
    loadSprite("shrub", "sprites/09.png");
    loadSprite("house_blue", "sprites/House_Blue.png");
    loadSprite("tower_blue", "sprites/Tower_Blue.png");
    loadSprite("castle_blue", "sprites/Castle_Blue.png");
    go("main");
  });
  scene("main", () => {
    add([
      rect(width(), height()),
      z(-2),
      color(70, 171, 169)
    ]);
    function zsync() {
      return {
        id: "zsync",
        require: ["pos", "z"],
        add() {
          this.z = this.pos.y;
        }
      };
    }
    __name(zsync, "zsync");
    function autozsync() {
      return {
        id: "autozsync",
        require: ["pos", "z"],
        update() {
          this.z = this.pos.y;
        }
      };
    }
    __name(autozsync, "autozsync");
    const level = addLevel(map, {
      tileWidth: 64,
      tileHeight: 64,
      pos: vec2(0, 0),
      usePathfinding: true,
      tiles: {
        "~": () => [
          "water",
          obstacle()
        ],
        "/": () => [
          sprite("ground", { frame: 0 }),
          "grass"
        ],
        "*": () => [
          sprite("ground", { frame: 0 }),
          "grass",
          edges(8 /* Bottom */)
        ],
        "-": () => [
          sprite("ground", { frame: 1 }),
          "grass"
        ],
        "+": () => [
          sprite("ground", { frame: 1 }),
          "grass",
          edges(12 /* RightBottom */)
        ],
        ">": () => [
          sprite("ground", { frame: 2 }),
          "grass"
        ],
        "|": () => [
          sprite("ground", { frame: 10 }),
          "grass"
        ],
        "!": () => [
          sprite("ground", { frame: 10 }),
          "grass",
          edges(10 /* Vertical */)
        ],
        "#": () => [
          sprite("ground", { frame: 11 }),
          "grass"
        ],
        "n": () => [
          sprite("ground", { frame: 11 }),
          "grass",
          edges(14 /* RightVertical */)
        ],
        "i": () => [
          sprite("ground", { frame: 12 }),
          "grass"
        ],
        "l": () => [
          sprite("ground", { frame: 20 }),
          "grass"
        ],
        "=": () => [
          sprite("ground", { frame: 21 }),
          "grass"
        ],
        "j": () => [
          sprite("ground", { frame: 22 }),
          "grass"
        ],
        "x": () => [
          sprite("ground", { frame: 31 }),
          "grass"
        ],
        "b": () => [
          sprite("ground", { frame: 32 }),
          "grass"
        ],
        "e": () => [
          sprite("elevation", { frame: 0 }),
          "rock",
          edges(12 /* RightBottom */)
        ],
        "p": () => [
          sprite("elevation", { frame: 1 }),
          "rock",
          edges(13 /* HorizontalBottom */)
        ],
        "w": () => [
          sprite("elevation", { frame: 2 }),
          "rock",
          edges(9 /* LeftBottom */)
        ],
        "a": () => [
          sprite("elevation", { frame: 4 }),
          "rock"
        ],
        "s": () => [
          sprite("elevation", { frame: 5 }),
          "rock"
        ],
        "d": () => [
          sprite("elevation", { frame: 6 }),
          "rock"
        ],
        "y": () => [
          sprite("elevation", { frame: 8 }),
          "rock",
          edges(6 /* RightTop */)
        ],
        "u": () => [
          sprite("elevation", { frame: 9 }),
          "rock"
        ],
        "f": () => [
          sprite("elevation", { frame: 10 }),
          "rock",
          edges(3 /* LeftTop */)
        ],
        "g": () => [
          sprite("elevation", { frame: 12 }),
          "rock",
          obstacle()
        ],
        "h": () => [
          sprite("elevation", { frame: 13 }),
          "rock",
          obstacle()
        ],
        "k": () => [
          sprite("elevation", { frame: 14 }),
          "rock",
          obstacle()
        ],
        "^": () => [
          sprite("elevation", { frame: 31 }),
          "rock"
        ],
        "o": () => [
          pos(32, 32),
          sprite("pawn_blue", { anim: "Idle" }),
          anchor(vec2(0, 0.75)),
          z(1),
          agent({ speed: 64, diagonals: true }),
          autozsync(),
          "pawn"
        ],
        "@": () => [
          pos(0, 0),
          sprite("sheep", { anim: "Idle" }),
          anchor(vec2(0, 0.75)),
          z(1),
          agent({ speed: 16, diagonals: true }),
          autozsync(),
          "sheep"
        ],
        "S": () => [
          pos(32, 48),
          sprite("shrub"),
          anchor(vec2(0, 0.5)),
          z(1),
          "shrub",
          zsync(),
          cost(10)
        ],
        "T": () => [
          pos(32, 32),
          sprite("tree", { anim: "Idle" }),
          anchor("bot"),
          z(1),
          "tree",
          zsync(),
          cost(10)
        ],
        "B": () => [
          sprite("bridge", { frame: 0 }),
          z(1),
          "bridge",
          zsync()
        ],
        "H": () => [
          sprite("house_blue", { frame: 0 }),
          anchor(vec2(-1, 0.15)),
          z(1),
          "house",
          zsync(),
          obstacle()
        ],
        "W": () => [
          sprite("tower_blue", { frame: 0 }),
          anchor(vec2(-1, 0.25)),
          z(1),
          "tower",
          zsync(),
          obstacle()
        ],
        "C": () => [
          sprite("castle_blue", { frame: 0 }),
          anchor(vec2(-1, 0.35)),
          z(1),
          "castle",
          zsync(),
          obstacle()
        ],
        "O": () => [
          obstacle()
        ]
      }
    });
    let path;
    const pawn = level.spawn("o", vec2(1, 1));
    level.spawn("S", vec2(4, 2));
    level.spawn("S", vec2(5, 2));
    level.spawn("S", vec2(6, 2));
    level.spawn("S", vec2(6, 3));
    level.spawn("S", vec2(6, 4));
    level.spawn("S", vec2(5, 4));
    level.spawn("S", vec2(4, 4));
    level.spawn("S", vec2(4, 3));
    level.spawn("T", vec2(10, 3));
    level.spawn("T", vec2(11, 4));
    level.spawn("T", vec2(3, 5));
    pawn.onNavigationStarted((pawn2) => {
      pawn2.play("Run");
      path = pawn2.getPath();
      console.log("onNavigationStarted", path);
    });
    pawn.onNavigationNext((pawn2, waypoint) => {
      pawn2.flipX = waypoint.x < pawn2.pos.x;
      path = pawn2.getPath();
      console.log("onNavigationNext", path);
    });
    pawn.onNavigationEnded((pawn2) => {
      pawn2.play("Idle");
      path = null;
    });
    onMousePress("left", () => {
      const pos2 = mousePos();
      pawn.setTarget(pos2);
    });
    let BuildAction;
    ((BuildAction2) => {
      BuildAction2[BuildAction2["Bridge"] = 0] = "Bridge";
      BuildAction2[BuildAction2["House"] = 1] = "House";
      BuildAction2[BuildAction2["Tower"] = 2] = "Tower";
      BuildAction2[BuildAction2["Castle"] = 3] = "Castle";
    })(BuildAction || (BuildAction = {}));
    let buildAction = 0 /* Bridge */;
    let buildAnchor = null;
    let buildTarget = null;
    onMousePress("right", () => {
      const pos2 = mousePos();
      buildAnchor = level.pos2Tile(pos2);
    });
    onMouseMove(() => {
      if (buildAnchor) {
        const pos2 = mousePos();
        buildTarget = level.pos2Tile(pos2);
      }
    });
    onMouseRelease("right", () => {
      if (buildTarget) {
        place(buildAction, buildAnchor, buildTarget);
      }
      buildAnchor = null;
      buildTarget = null;
    });
    onDraw(() => {
      if (buildAnchor) {
        drawPlacement(buildAction, buildAnchor, buildTarget || buildAnchor);
      }
    });
    function canPlaceBridge(anchorTile, length, offset) {
      if (length < 2) {
        return false;
      }
      for (let i = 1; i < length; i++) {
        const tilePos = anchorTile.add(offset.scale(i));
        const objects = level.getAt(tilePos);
        if (objects.length > 1 || objects.length > 0 && !objects[0].is("water")) {
          return false;
        }
      }
      return true;
    }
    __name(canPlaceBridge, "canPlaceBridge");
    function getBridgeBuildInfo(anchorTile, targetTile) {
      const w2 = Math.abs(targetTile.x - anchorTile.x);
      const h = Math.abs(targetTile.y - anchorTile.y);
      let length, offset, frames;
      if (w2 >= h) {
        anchorTile = anchorTile.x < targetTile.x ? anchorTile : targetTile;
        length = w2;
        offset = vec2(1, 0);
        frames = [0, 1, 2];
      } else {
        anchorTile = anchorTile.y < targetTile.y ? anchorTile : targetTile;
        length = h;
        offset = vec2(0, 1);
        frames = [3, 6, 9];
      }
      return {
        anchorTile,
        length,
        offset,
        frames
      };
    }
    __name(getBridgeBuildInfo, "getBridgeBuildInfo");
    function drawBridgePlacement(anchorTile1, targetTile) {
      const {
        anchorTile,
        length,
        offset,
        frames
      } = getBridgeBuildInfo(anchorTile1, targetTile);
      let color2 = canPlaceBridge(anchorTile, length, offset) ? WHITE : RED;
      drawSprite({
        sprite: "bridge",
        pos: level.tile2Pos(anchorTile),
        frame: frames[0],
        color: color2,
        opacity: 0.5
      });
      for (let i = 1; i < length; i++) {
        drawSprite({
          sprite: "bridge",
          pos: level.tile2Pos(anchorTile.add(offset.scale(i))),
          frame: frames[1],
          color: color2,
          opacity: 0.5
        });
      }
      if (length > 0) {
        drawSprite({
          sprite: "bridge",
          pos: level.tile2Pos(anchorTile.add(offset.scale(length))),
          frame: frames[2],
          color: color2,
          opacity: 0.5
        });
      }
    }
    __name(drawBridgePlacement, "drawBridgePlacement");
    function placeBridge(anchorTile1, targetTile) {
      const {
        anchorTile,
        length,
        offset,
        frames
      } = getBridgeBuildInfo(anchorTile1, targetTile);
      if (!canPlaceBridge(anchorTile, length, offset)) {
        return;
      }
      let bridge = level.spawn("B", anchorTile);
      bridge.frame = frames[0];
      for (let i = 1; i < length; i++) {
        const tilePos = anchorTile.add(offset.scale(i));
        level.getAt(tilePos).forEach((object) => {
          if (object.isObstacle !== void 0) {
            object.isObstacle = false;
          }
        });
        level.invalidateNavigationMap();
        bridge = level.spawn("B", tilePos);
        bridge.frame = frames[1];
      }
      bridge = level.spawn("B", anchorTile.add(offset.scale(length)));
      bridge.frame = frames[2];
    }
    __name(placeBridge, "placeBridge");
    function canPlaceHouse(anchorTile, targetTile) {
      for (let i = 0; i < 2; i++) {
        const tilePos = targetTile.add(i, 0);
        const objects = level.getAt(tilePos);
        if (objects.length > 1 || objects.length > 0 && objects[0].is("water")) {
          return false;
        }
      }
      return true;
    }
    __name(canPlaceHouse, "canPlaceHouse");
    function drawHousePlacement(anchorTile, targetTile) {
      let color2 = canPlaceHouse(anchorTile, targetTile) ? WHITE : RED;
      drawSprite({
        sprite: "house_blue",
        anchor: vec2(-1, 0.15),
        pos: level.tile2Pos(targetTile),
        color: color2,
        opacity: 0.5
      });
    }
    __name(drawHousePlacement, "drawHousePlacement");
    function placeHouse(anchorTile, targetTile) {
      if (!canPlaceHouse(anchorTile, targetTile)) {
        return;
      }
      const house = level.spawn("H", targetTile);
      const extraHouseObstacle = level.spawn("O", targetTile.add(1, 0));
    }
    __name(placeHouse, "placeHouse");
    function canPlaceTower(anchorTile, targetTile) {
      for (let i = 0; i < 2; i++) {
        const tilePos = targetTile.add(i, 0);
        const objects = level.getAt(tilePos);
        if (objects.length > 1 || objects.length > 0 && objects[0].is("water")) {
          return false;
        }
      }
      return true;
    }
    __name(canPlaceTower, "canPlaceTower");
    function drawTowerPlacement(anchorTile, targetTile) {
      let color2 = canPlaceTower(anchorTile, targetTile) ? WHITE : RED;
      drawSprite({
        sprite: "tower_blue",
        anchor: vec2(-1, 0.25),
        pos: level.tile2Pos(targetTile),
        color: color2,
        opacity: 0.5
      });
    }
    __name(drawTowerPlacement, "drawTowerPlacement");
    function placeTower(anchorTile, targetTile) {
      if (!canPlaceTower(anchorTile, targetTile)) {
        return;
      }
      const tower = level.spawn("W", targetTile);
      const extraTowerObstacle = level.spawn("O", targetTile.add(1, 0));
    }
    __name(placeTower, "placeTower");
    function canPlaceCastle(anchorTile, targetTile) {
      for (let i = 0; i < 5; i++) {
        const tilePos = targetTile.add(i, 0);
        const objects = level.getAt(tilePos);
        if (objects.length > 1 || objects.length > 0 && objects[0].is("water")) {
          return false;
        }
      }
      return true;
    }
    __name(canPlaceCastle, "canPlaceCastle");
    function drawCastlePlacement(anchorTile, targetTile) {
      let color2 = canPlaceCastle(anchorTile, targetTile) ? WHITE : RED;
      drawSprite({
        sprite: "castle_blue",
        anchor: vec2(-1, 0.35),
        pos: level.tile2Pos(targetTile),
        color: color2,
        opacity: 0.5
      });
    }
    __name(drawCastlePlacement, "drawCastlePlacement");
    function placeCastle(anchorTile, targetTile) {
      if (!canPlaceCastle(anchorTile, targetTile)) {
        return;
      }
      const castle = level.spawn("C", targetTile);
      for (let i = 1; i < 5; i++) {
        level.spawn("O", targetTile.add(i, 0));
      }
    }
    __name(placeCastle, "placeCastle");
    function drawPlacement(action, buildAnchor2, buildTarget2) {
      switch (action) {
        case 0 /* Bridge */:
          drawBridgePlacement(buildAnchor2, buildTarget2);
          break;
        case 1 /* House */:
          drawHousePlacement(buildAnchor2, buildTarget2);
          break;
        case 2 /* Tower */:
          drawTowerPlacement(buildAnchor2, buildTarget2);
          break;
        case 3 /* Castle */:
          drawCastlePlacement(buildAnchor2, buildTarget2);
          break;
      }
    }
    __name(drawPlacement, "drawPlacement");
    function place(action, buildAnchor2, buildTarget2) {
      switch (action) {
        case 0 /* Bridge */:
          placeBridge(buildAnchor2, buildTarget2);
          break;
        case 1 /* House */:
          placeHouse(buildAnchor2, buildTarget2);
          break;
        case 2 /* Tower */:
          placeTower(buildAnchor2, buildTarget2);
          break;
        case 3 /* Castle */:
          placeCastle(buildAnchor2, buildTarget2);
          break;
      }
    }
    __name(place, "place");
    Vec2.prototype.cross = function(other) {
      return this.x * other.y - this.y * other.x;
    };
    Vec2.prototype.normalize = function() {
      return this.scale(1 / this.len());
    };
    Vec2.prototype.floor = function() {
      return vec2(Math.floor(this.x), Math.floor(this.y));
    };
    Vec2.prototype.toAngle = function() {
      return Math.atan2(this.y, this.x);
    };
    Vec2.prototype.reflect = function(normal) {
      return this.sub(normal.scale(2 * this.dot(normal)));
    };
    Vec2.prototype.project = function(on) {
      return on.scale(on.dot(this) / on.len());
    };
    Vec2.prototype.reject = function(on) {
      return this.sub(this.project(on));
    };
    const hud = add([
      pos(0, height() - 64),
      rect(width(), 64),
      color(BLACK),
      opacity(0.5)
    ]);
    const bridgeButton = hud.add([
      pos(0, 0),
      sprite("bridge", { frame: 0 }),
      color(WHITE),
      area(),
      "build-bridge",
      "build-button"
    ]);
    bridgeButton.onClick(() => {
      buildAction = 0 /* Bridge */;
      hud.get("build-button").forEach((button) => button.color = rgb(180, 180, 180));
      bridgeButton.color = WHITE;
    });
    const houseButton = hud.add([
      pos(74, -20),
      scale(0.45),
      sprite("house_blue", { frame: 0 }),
      color(180, 180, 180),
      area(),
      "build-house",
      "build-button"
    ]);
    houseButton.onClick(() => {
      buildAction = 1 /* House */;
      hud.get("build-button").forEach((button) => button.color = rgb(180, 180, 180));
      houseButton.color = WHITE;
    });
    const towerButton = hud.add([
      pos(128, -40),
      scale(0.45),
      sprite("tower_blue", { frame: 0 }),
      color(180, 180, 180),
      area(),
      "build-tower",
      "build-button"
    ]);
    towerButton.onClick(() => {
      buildAction = 2 /* Tower */;
      hud.get("build-button").forEach((button) => button.color = rgb(180, 180, 180));
      towerButton.color = WHITE;
    });
    const castleButton = hud.add([
      pos(192, -47),
      scale(0.45),
      sprite("castle_blue", { frame: 0 }),
      color(180, 180, 180),
      area(),
      "build-castle",
      "build-button"
    ]);
    castleButton.onClick(() => {
      buildAction = 3 /* Castle */;
      hud.get("build-button").forEach((button) => button.color = rgb(180, 180, 180));
      castleButton.color = WHITE;
    });
  });
})();
//# sourceMappingURL=game.js.map
