import './virtualExposes-HiTaDHuP.js';
import './remoteEntry-VcpPMsIu.js';
import { _ as __mf_1, a as __mf_2 } from './_virtual_mf___mfe_internal__mfe_shell__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.js-DJVUU5ri.js';
import { a as __mf_37, b as __mf_28, c as __mf_33, d as __mf_24, e as __mf_13, f as __mf_25, R as React, g as __mf_16, h as __mf_14, i as __mf_3, j as __mfDefaultExport, k as __mf_19, l as __mf_34, m as __mf_36, n as __mf_38, o as __mf_18, p as __mf_7 } from './_virtual_mf___mfe_internal__mfe_shell__loadShare__react__loadShare__.js-BC0UIKsA.js';
import { _ as __mf_0 } from './_virtual_mf___mfe_internal__mfe_shell__loadShare__react_mf_2_dom_mf_1_client__loadShare__.js-i3c04TJA.js';
import { _ as __vitePreload } from './preload-helper-twVbfxS_.js';
import './__virtual_mf___mfe_internal__mfe_shell__loadShare__react__loadShare__.js_commonjs-proxy-DKVI9JRd.js';
import './__virtual_mf___mfe_internal__mfe_shell__loadShare__react_mf_2_dom__loadShare__.js_commonjs-proxy-CGmgUo6U.js';
import './_virtual_mf___mfe_internal__mfe_shell__loadShare__react_mf_2_dom__loadShare__.js-CAVWYVvg.js';

true              &&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

function _arrayLikeToArray$5(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles$4(r) {
  if (Array.isArray(r)) return r;
}
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey$5(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _createForOfIteratorHelper$2(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray$5(r)) || e) {
      t && (r = t);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    u = false;
  return {
    s: function () {
      t = t.call(r);
    },
    n: function () {
      var r = t.next();
      return a = r.done, r;
    },
    e: function (r) {
      u = true, o = r;
    },
    f: function () {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _defineProperty$5(e, r, t) {
  return (r = _toPropertyKey$5(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArrayLimit$4(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest$4() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys$5(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2$5(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys$5(Object(t), true).forEach(function (r) {
      _defineProperty$5(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$5(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties$1(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose$1(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose$1(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _slicedToArray$4(r, e) {
  return _arrayWithHoles$4(r) || _iterableToArrayLimit$4(r, e) || _unsupportedIterableToArray$5(r, e) || _nonIterableRest$4();
}
function _taggedTemplateLiteral(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, {
    raw: {
      value: Object.freeze(t)
    }
  }));
}
function _toPrimitive$5(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$5(t) {
  var i = _toPrimitive$5(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof$3(o) {
  "@babel/helpers - typeof";

  return _typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof$3(o);
}
function _unsupportedIterableToArray$5(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray$5(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$5(r, a) : void 0;
  }
}

/**
 * A custom Hook that runs a callback at most once when a condition becomes true.
 *
 * @param {function} callback - The callback to run.
 * @param {boolean} when - The condition to run the callback.
 */
var useOnceWhen = function useOnceWhen(callback) {
  var when = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var ref = __mf_37(false);
  if (when && !ref.current) {
    if (typeof callback === 'function') {
      callback();
    }
    ref.current = true;
  }
};
var useOnceWhen$1 = useOnceWhen;

function _arrayLikeToArray$4(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles$3(r) {
  if (Array.isArray(r)) return r;
}
function _arrayWithoutHoles$2(r) {
  if (Array.isArray(r)) return _arrayLikeToArray$4(r);
}
function _createForOfIteratorHelper$1(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray$4(r)) || e) {
      t && (r = t);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    u = false;
  return {
    s: function () {
      t = t.call(r);
    },
    n: function () {
      var r = t.next();
      return a = r.done, r;
    },
    e: function (r) {
      u = true, o = r;
    },
    f: function () {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _defineProperty$4(e, r, t) {
  return (r = _toPropertyKey$4(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArray$2(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _iterableToArrayLimit$3(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest$3() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread$2() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys$4(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2$4(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys$4(Object(t), true).forEach(function (r) {
      _defineProperty$4(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$4(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray$3(r, e) {
  return _arrayWithHoles$3(r) || _iterableToArrayLimit$3(r, e) || _unsupportedIterableToArray$4(r, e) || _nonIterableRest$3();
}
function _toConsumableArray$2(r) {
  return _arrayWithoutHoles$2(r) || _iterableToArray$2(r) || _unsupportedIterableToArray$4(r) || _nonIterableSpread$2();
}
function _toPrimitive$4(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$4(t) {
  var i = _toPrimitive$4(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof$2(o) {
  "@babel/helpers - typeof";

  return _typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof$2(o);
}
function _unsupportedIterableToArray$4(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray$4(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$4(r, a) : void 0;
  }
}

var isNullish = function isNullish(value) {
  return value === null || value === undefined;
};

// https://github.com/sindresorhus/is-plain-obj/blob/main/index.js
var isPlainObject$1 = function isPlainObject(value) {
  if (_typeof$2(value) !== 'object' || value === null) {
    return false;
  }
  var prototype = Object.getPrototypeOf(value);
  return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
};

var canUseDOM = function canUseDOM() {
  return !!(typeof window !== 'undefined' && window.document && window.document.createElement);
};

var ensureArray = function ensureArray(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];

  if (value === undefined || value === null) {
    return [].concat(defaultValue);
  }

  return Array.isArray(value) ? value : [].concat(value);
};

var ensureBoolean = function ensureBoolean(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

  if (value === undefined || value === null) {
    return Boolean(defaultValue);
  }

  return typeof value === 'boolean' ? value : Boolean(value); // boolean coercible value
};

var ensureFunction = function ensureFunction(value, defaultValue) {
  var _defaultValue;

  defaultValue = (_defaultValue = defaultValue) !== null && _defaultValue !== void 0 ? _defaultValue : function () {};

  if (value === undefined || value === null) {
    return ensureFunction(defaultValue);
  }

  return typeof value === 'function' ? value : ensureFunction(defaultValue);
};

var ensureNumber = function ensureNumber(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;

  if (value === undefined || value === null) {
    return ensureNumber(defaultValue);
  }

  value = Number(value); // number coercible value

  if (Number.isNaN(value)) {
    return ensureNumber(defaultValue);
  }

  return value;
};

var ensureFiniteNumber = function ensureFiniteNumber(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  value = ensureNumber(value, defaultValue); // Determines whether the passed value is a finite number

  if (typeof value === 'number' && isFinite(value)) {
    return value;
  }

  return ensureFiniteNumber(defaultValue);
};

function _typeof$1(obj) {
  "@babel/helpers - typeof";

  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    _typeof$1 = function (obj) {
      return typeof obj;
    };
  } else {
    _typeof$1 = function (obj) {
      return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    };
  }

  return _typeof$1(obj);
}

/**
 * @param {any} obj The object to inspect.
 * @returns {boolean} True if the argument appears to be a plain object.
 */
var isPlainObject = function isPlainObject(obj) {
  if (_typeof$1(obj) !== 'object' || obj === null) {
    return false;
  }

  var proto = obj;

  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }

  return Object.getPrototypeOf(obj) === proto;
};

var ensurePlainObject = function ensurePlainObject(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

  if (value === undefined || value === null) {
    return ensurePlainObject(defaultValue);
  }

  return isPlainObject(value) ? value : ensurePlainObject(defaultValue);
};

var ensureString = function ensureString(value) {
  var defaultValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';

  if (value === undefined || value === null) {
    return String(defaultValue);
  }

  return typeof value === 'string' ? value : String(value); // string coercible value
};

/**
 * Converts a path string into an array of keys.
 * Supports:
 *  - Dot notation: foo.bar
 *  - Bracket notation: foo["bar.baz"]
 *  - Array indexes: foo[0]
 *  - Floating point numbers: arr[0.1], arr[-1.5]
 *  - Mixed usage: foo.bar[0]["baz.qux"]
 */
function parsePath(path) {
  if (!path.includes('[') && !path.includes(']')) {
    return path.split('.');
  }
  // Consume separators for empty keys so every match advances the cursor.
  var pattern = /[^.[\]]+|\[(-?\d+(?:\.\d*)?)\]|\["((?:[^"\\]|\\.)*)"\]|\['((?:[^'\\]|\\.)*)'\]|(?:\.|\[\])(?=\.|\[\]|$)/g;
  var parts = path.startsWith('.') ? [''] : [];
  var _iterator = _createForOfIteratorHelper$1(path.matchAll(pattern)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray$3(_step.value, 4),
        match = _step$value[0],
        index = _step$value[1],
        _double = _step$value[2],
        single = _step$value[3];
      var quoted = _double !== null && _double !== void 0 ? _double : single;
      if (quoted !== undefined) {
        parts.push(quoted.replace(/\\(.)/g, '$1'));
      } else {
        parts.push(match === '.' || match === '[]' ? '' : index !== null && index !== void 0 ? index : match);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return parts;
}

// Encode decimal keys before joining segments so [1.5] stays distinct from [1][5].
var cssTokenKey = function cssTokenKey(key) {
  var text = String(key);
  return /^-?\d+\.\d+[a-z]*$/i.test(text) ? text.replace('.', '\\.') : text;
};

// Match get(): a literal key takes precedence over path notation.
var cssTokenPath = function cssTokenPath(scale, path) {
  if (Array.isArray(path)) {
    return path.map(cssTokenKey).join('.');
  }
  if (typeof path !== 'string' || !path.includes('.') && !path.includes('[')) {
    return cssTokenKey(path !== null && path !== void 0 ? path : '');
  }
  if (Object.prototype.hasOwnProperty.call(scale, path)) {
    return cssTokenKey(path);
  }
  return path.includes('[') ? parsePath(path).map(cssTokenKey).join('.') : path;
};

var _deepClone = function _deepClone2(source) {
  var seen = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new WeakMap();
  if (seen.has(source)) {
    return seen.get(source);
  }
  if (Array.isArray(source)) {
    var clonedArray = [];
    seen.set(source, clonedArray);
    for (var i = 0; i < source.length; ++i) {
      clonedArray[i] = _deepClone2(source[i], seen);
    }
    return clonedArray;
  }
  if (isPlainObject$1(source)) {
    var clonedObject = {};
    seen.set(source, clonedObject);
    for (var _i = 0, _Object$entries = Object.entries(source); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray$3(_Object$entries[_i], 2), key = _Object$entries$_i[0], value = _Object$entries$_i[1];
      clonedObject[key] = _deepClone2(value, seen);
    }
    return clonedObject;
  }
  return source;
};
var ariaAttr = function ariaAttr2(condition) {
  return ensureBoolean(condition) ? true : void 0;
};
var callEventHandlers = function callEventHandlers2() {
  for (var _len3 = arguments.length, fns = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
    fns[_key3] = arguments[_key3];
  }
  return function mergedFn(event) {
    fns.some(function(fn) {
      fn === null || fn === void 0 ? void 0 : fn(event);
      return event === null || event === void 0 ? void 0 : event.defaultPrevented;
    });
  };
};
var get = function get2(object, path, defaultValue) {
  if (!isPlainObject$1(object) && !Array.isArray(object)) {
    return defaultValue;
  }
  if (!Array.isArray(path)) {
    var pathStr = String(path);
    if (Object.prototype.hasOwnProperty.call(object, pathStr)) {
      var value = object[pathStr];
      return value === void 0 ? defaultValue : value;
    }
  }
  var keys = Array.isArray(path) ? path : parsePath(String(path));
  var current = object;
  var index = 0;
  while (!isNullish(current) && index < keys.length) {
    current = current[keys[index]];
    index++;
  }
  return index > 0 && index === keys.length && current !== void 0 ? current : defaultValue;
};
var merge = function merge2(target, source) {
  var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    clone: true
  };
  if (Array.isArray(target) && Array.isArray(source)) {
    var output = options.clone ? _toConsumableArray$2(target) : target;
    source.forEach(function(item, index) {
      if (isPlainObject$1(item) && isPlainObject$1(output[index])) {
        output[index] = merge2(output[index], item, options);
      } else {
        output[index] = options.clone ? _deepClone(item) : item;
      }
    });
    return output;
  }
  if (isPlainObject$1(target) && isPlainObject$1(source)) {
    var _output = options.clone ? _objectSpread2$4({}, target) : target;
    for (var _i2 = 0, _Object$entries2 = Object.entries(source); _i2 < _Object$entries2.length; _i2++) {
      var _Object$entries2$_i = _slicedToArray$3(_Object$entries2[_i2], 2), key = _Object$entries2$_i[0], value = _Object$entries2$_i[1];
      if (isPlainObject$1(value) && Object.prototype.hasOwnProperty.call(_output, key) && isPlainObject$1(_output[key])) {
        _output[key] = merge2(_output[key], value, options);
      } else {
        _output[key] = options.clone ? _deepClone(value) : value;
      }
    }
    return _output;
  }
  return options.clone ? _deepClone(source) : source;
};
var noop = function noop2() {
};
var runIfFn = function runIfFn2(valueOrFn) {
  for (var _len4 = arguments.length, args = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
    args[_key4 - 1] = arguments[_key4];
  }
  return typeof valueOrFn === "function" ? valueOrFn.apply(void 0, args) : valueOrFn;
};

var formatMs = function formatMs(ms) {
  return ms > 0 ? "".concat(Math.round(ms), "ms") : '';
};
var transitionDuration = {
  // most basic recommended timing
  standard: 300};
var transitionEasing = {
  // This is the most common easing curve.
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'};
var createTransitionStyle = function createTransitionStyle(props, options) {
  var _props;
  props = (_props = props) !== null && _props !== void 0 ? _props : ['all'];
  var _options = _objectSpread2$4({}, options),
    _options$duration = _options.duration,
    duration = _options$duration === void 0 ? transitionDuration.standard : _options$duration,
    _options$easing = _options.easing,
    easing = _options$easing === void 0 ? transitionEasing.easeInOut : _options$easing,
    _options$delay = _options.delay,
    delay = _options$delay === void 0 ? 0 : _options$delay;
  return ensureArray(props).map(function (transitionProp) {
    var parts = [transitionProp, typeof duration === 'string' ? duration : formatMs(duration), easing, typeof delay === 'string' ? delay : formatMs(delay)].filter(function (x) {
      return x !== undefined && x !== null && x !== '';
    });
    return parts.join(' ');
  }).join(',');
};

function _arrayLikeToArray$3(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithoutHoles$1(r) {
  if (Array.isArray(r)) return _arrayLikeToArray$3(r);
}
function _iterableToArray$1(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _nonIterableSpread$1() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray$1(r) {
  return _arrayWithoutHoles$1(r) || _iterableToArray$1(r) || _unsupportedIterableToArray$3(r) || _nonIterableSpread$1();
}
function _unsupportedIterableToArray$3(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray$3(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$3(r, a) : void 0;
  }
}

/**
 * A custom Hook that resolves to useEffect when "window" is not in scope and useLayoutEffect in the browser.
 */
var useIsomorphicEffect = typeof window === 'undefined' ? __mf_28 : __mf_33;
var useIsomorphicEffect$1 = useIsomorphicEffect;

/**
 * A custom Hook to do escape hatch optimization for event callbacks.
 *
 * @param {function} fn - The function to be called.
 * @param {Array} dependencies - The dependencies of the function.
 * @return {function} Returns a memoized version of the event callback.
 * @see https://reactjs.org/docs/hooks-faq.html#how-to-read-an-often-changing-value-from-usecallback
 * @see https://github.com/facebook/react/issues/14099
 */
var useEventCallback = function useEventCallback(fn, dependencies) {
  var ref = __mf_37(function () {
    throw new Error('Cannot call an event handler while rendering.');
  });

  /**
   * The useLayoutEffect function is triggered synchronously before the DOM mutations are painted.
   * However, the useEffect function is called after the DOM mutations are painted.
   */
  useIsomorphicEffect$1(function () {
    ref.current = fn;
  }, [fn].concat(_toConsumableArray$1(dependencies !== null && dependencies !== void 0 ? dependencies : [])));
  return __mf_24(function () {
    var callback = ref.current;
    return callback.apply(void 0, arguments);
  }, [ref]);
};
var useEventCallback$1 = useEventCallback;

var DefaultPropsContext = /*#__PURE__*/__mf_13({});

/**
 * Add keys, values of `defaultProps` that does not exist in `props`
 * @param defaultProps
 * @param props
 * @returns resolved props
 */
var resolveProps = function resolveProps(defaultProps, props) {
  var output = _objectSpread2$5({}, props);
  for (var _i = 0, _Object$entries = Object.entries(defaultProps); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray$4(_Object$entries[_i], 2),
      propName = _Object$entries$_i[0],
      defaultValue = _Object$entries$_i[1];
    if (propName === 'slots') {
      output[propName] = _objectSpread2$5(_objectSpread2$5({}, defaultValue || {}), output[propName] || {});
    } else if (propName === 'slotProps') {
      var defaultSlotProps = defaultValue;
      var slotProps = props[propName];
      if (!slotProps) {
        output[propName] = defaultSlotProps || {};
      } else if (!defaultSlotProps) {
        output[propName] = slotProps;
      } else {
        output[propName] = _objectSpread2$5({}, slotProps);
        for (var slotKey in defaultSlotProps) {
          if (Object.prototype.hasOwnProperty.call(defaultSlotProps, slotKey)) {
            var slotPropName = slotKey;
            output[propName][slotPropName] = resolveProps(defaultSlotProps[slotPropName], slotProps[slotPropName]);
          }
        }
      }
    } else if (output[propName] === undefined) {
      output[propName] = defaultValue;
    }
  }
  return output;
};
var resolveProps$1 = resolveProps;

var getThemeProps = function getThemeProps(_ref) {
  var _theme$components;
  var props = _ref.props,
    name = _ref.name,
    theme = _ref.theme;
  var config = theme === null || theme === void 0 ? void 0 : (_theme$components = theme.components) === null || _theme$components === void 0 ? void 0 : _theme$components[name];
  if (config === undefined) {
    return props;
  }
  if (config !== null && config !== void 0 && config.defaultProps) {
    return resolveProps$1(config.defaultProps, props);
  }
  if (!(config !== null && config !== void 0 && config.styleOverrides) && !(config !== null && config !== void 0 && config.variants)) {
    // no property 'defaultProps'
    return resolveProps$1(config, props);
  }
  return props;
};
var useDefaultProps = function useDefaultProps(_ref2) {
  var props = _ref2.props,
    name = _ref2.name;
  if (!name || typeof name !== 'string') {
    throw new Error('Invalid or missing component name provided to `useDefaultProps`');
  }
  var context = __mf_25(DefaultPropsContext);
  var defaultProps = {
    'data-tonic': name
  };
  if (!context) {
    return resolveProps$1(defaultProps, props);
  }
  var theme = {
    components: context
  };
  return resolveProps$1(defaultProps, getThemeProps({
    props: props,
    name: name,
    theme: theme
  }));
};
var useDefaultProps$1 = useDefaultProps;

function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}

/*

Based off glamor's StyleSheet, thanks Sunil ❤️

high performance StyleSheet for css-in-js systems

- uses multiple style tags behind the scenes for millions of rules
- uses `insertRule` for appending in production for *much* faster performance

// usage

import { StyleSheet } from '@emotion/sheet'

let styleSheet = new StyleSheet({ key: '', container: document.head })

styleSheet.insert('#box { border: 1px solid red; }')
- appends a css rule into the stylesheet

styleSheet.flush()
- empties the stylesheet of all its contents

*/

function sheetForTag(tag) {
  if (tag.sheet) {
    return tag.sheet;
  } // this weirdness brought to you by firefox

  /* istanbul ignore next */


  for (var i = 0; i < document.styleSheets.length; i++) {
    if (document.styleSheets[i].ownerNode === tag) {
      return document.styleSheets[i];
    }
  } // this function should always return with a value
  // TS can't understand it though so we make it stop complaining here


  return undefined;
}

function createStyleElement(options) {
  var tag = document.createElement('style');
  tag.setAttribute('data-emotion', options.key);

  if (options.nonce !== undefined) {
    tag.setAttribute('nonce', options.nonce);
  }

  tag.appendChild(document.createTextNode(''));
  tag.setAttribute('data-s', '');
  return tag;
}

var StyleSheet = /*#__PURE__*/function () {
  // Using Node instead of HTMLElement since container may be a ShadowRoot
  function StyleSheet(options) {
    var _this = this;

    this._insertTag = function (tag) {
      var before;

      if (_this.tags.length === 0) {
        if (_this.insertionPoint) {
          before = _this.insertionPoint.nextSibling;
        } else if (_this.prepend) {
          before = _this.container.firstChild;
        } else {
          before = _this.before;
        }
      } else {
        before = _this.tags[_this.tags.length - 1].nextSibling;
      }

      _this.container.insertBefore(tag, before);

      _this.tags.push(tag);
    };

    this.isSpeedy = options.speedy === undefined ? true : options.speedy;
    this.tags = [];
    this.ctr = 0;
    this.nonce = options.nonce; // key is the value of the data-emotion attribute, it's used to identify different sheets

    this.key = options.key;
    this.container = options.container;
    this.prepend = options.prepend;
    this.insertionPoint = options.insertionPoint;
    this.before = null;
  }

  var _proto = StyleSheet.prototype;

  _proto.hydrate = function hydrate(nodes) {
    nodes.forEach(this._insertTag);
  };

  _proto.insert = function insert(rule) {
    // the max length is how many rules we have per style tag, it's 65000 in speedy mode
    // it's 1 in dev because we insert source maps that map a single rule to a location
    // and you can only have one source map per style tag
    if (this.ctr % (this.isSpeedy ? 65000 : 1) === 0) {
      this._insertTag(createStyleElement(this));
    }

    var tag = this.tags[this.tags.length - 1];

    if (this.isSpeedy) {
      var sheet = sheetForTag(tag);

      try {
        // this is the ultrafast version, works across browsers
        // the big drawback is that the css won't be editable in devtools
        sheet.insertRule(rule, sheet.cssRules.length);
      } catch (e) {
      }
    } else {
      tag.appendChild(document.createTextNode(rule));
    }

    this.ctr++;
  };

  _proto.flush = function flush() {
    this.tags.forEach(function (tag) {
      var _tag$parentNode;

      return (_tag$parentNode = tag.parentNode) == null ? void 0 : _tag$parentNode.removeChild(tag);
    });
    this.tags = [];
    this.ctr = 0;
  };

  return StyleSheet;
}();

var MS = '-ms-';
var MOZ = '-moz-';
var WEBKIT = '-webkit-';

var COMMENT = 'comm';
var RULESET = 'rule';
var DECLARATION = 'decl';
var IMPORT = '@import';
var KEYFRAMES = '@keyframes';
var LAYER = '@layer';

/**
 * @param {number}
 * @return {number}
 */
var abs = Math.abs;

/**
 * @param {number}
 * @return {string}
 */
var from = String.fromCharCode;

/**
 * @param {object}
 * @return {object}
 */
var assign = Object.assign;

/**
 * @param {string} value
 * @param {number} length
 * @return {number}
 */
function hash (value, length) {
	return charat(value, 0) ^ 45 ? (((((((length << 2) ^ charat(value, 0)) << 2) ^ charat(value, 1)) << 2) ^ charat(value, 2)) << 2) ^ charat(value, 3) : 0
}

/**
 * @param {string} value
 * @return {string}
 */
function trim (value) {
	return value.trim()
}

/**
 * @param {string} value
 * @param {RegExp} pattern
 * @return {string?}
 */
function match (value, pattern) {
	return (value = pattern.exec(value)) ? value[0] : value
}

/**
 * @param {string} value
 * @param {(string|RegExp)} pattern
 * @param {string} replacement
 * @return {string}
 */
function replace (value, pattern, replacement) {
	return value.replace(pattern, replacement)
}

/**
 * @param {string} value
 * @param {string} search
 * @return {number}
 */
function indexof (value, search) {
	return value.indexOf(search)
}

/**
 * @param {string} value
 * @param {number} index
 * @return {number}
 */
function charat (value, index) {
	return value.charCodeAt(index) | 0
}

/**
 * @param {string} value
 * @param {number} begin
 * @param {number} end
 * @return {string}
 */
function substr (value, begin, end) {
	return value.slice(begin, end)
}

/**
 * @param {string} value
 * @return {number}
 */
function strlen (value) {
	return value.length
}

/**
 * @param {any[]} value
 * @return {number}
 */
function sizeof (value) {
	return value.length
}

/**
 * @param {any} value
 * @param {any[]} array
 * @return {any}
 */
function append (value, array) {
	return array.push(value), value
}

/**
 * @param {string[]} array
 * @param {function} callback
 * @return {string}
 */
function combine (array, callback) {
	return array.map(callback).join('')
}

var line = 1;
var column = 1;
var length$1 = 0;
var position$2 = 0;
var character = 0;
var characters = '';

/**
 * @param {string} value
 * @param {object | null} root
 * @param {object | null} parent
 * @param {string} type
 * @param {string[] | string} props
 * @param {object[] | string} children
 * @param {number} length
 */
function node (value, root, parent, type, props, children, length) {
	return {value: value, root: root, parent: parent, type: type, props: props, children: children, line: line, column: column, length: length, return: ''}
}

/**
 * @param {object} root
 * @param {object} props
 * @return {object}
 */
function copy (root, props) {
	return assign(node('', null, null, '', null, null, 0), root, {length: -root.length}, props)
}

/**
 * @return {number}
 */
function char () {
	return character
}

/**
 * @return {number}
 */
function prev () {
	character = position$2 > 0 ? charat(characters, --position$2) : 0;

	if (column--, character === 10)
		column = 1, line--;

	return character
}

/**
 * @return {number}
 */
function next () {
	character = position$2 < length$1 ? charat(characters, position$2++) : 0;

	if (column++, character === 10)
		column = 1, line++;

	return character
}

/**
 * @return {number}
 */
function peek () {
	return charat(characters, position$2)
}

/**
 * @return {number}
 */
function caret () {
	return position$2
}

/**
 * @param {number} begin
 * @param {number} end
 * @return {string}
 */
function slice (begin, end) {
	return substr(characters, begin, end)
}

/**
 * @param {number} type
 * @return {number}
 */
function token (type) {
	switch (type) {
		// \0 \t \n \r \s whitespace token
		case 0: case 9: case 10: case 13: case 32:
			return 5
		// ! + , / > @ ~ isolate token
		case 33: case 43: case 44: case 47: case 62: case 64: case 126:
		// ; { } breakpoint token
		case 59: case 123: case 125:
			return 4
		// : accompanied token
		case 58:
			return 3
		// " ' ( [ opening delimit token
		case 34: case 39: case 40: case 91:
			return 2
		// ) ] closing delimit token
		case 41: case 93:
			return 1
	}

	return 0
}

/**
 * @param {string} value
 * @return {any[]}
 */
function alloc (value) {
	return line = column = 1, length$1 = strlen(characters = value), position$2 = 0, []
}

/**
 * @param {any} value
 * @return {any}
 */
function dealloc (value) {
	return characters = '', value
}

/**
 * @param {number} type
 * @return {string}
 */
function delimit (type) {
	return trim(slice(position$2 - 1, delimiter(type === 91 ? type + 2 : type === 40 ? type + 1 : type)))
}

/**
 * @param {number} type
 * @return {string}
 */
function whitespace (type) {
	while (character = peek())
		if (character < 33)
			next();
		else
			break

	return token(type) > 2 || token(character) > 3 ? '' : ' '
}

/**
 * @param {number} index
 * @param {number} count
 * @return {string}
 */
function escaping (index, count) {
	while (--count && next())
		// not 0-9 A-F a-f
		if (character < 48 || character > 102 || (character > 57 && character < 65) || (character > 70 && character < 97))
			break

	return slice(index, caret() + (count < 6 && peek() == 32 && next() == 32))
}

/**
 * @param {number} type
 * @return {number}
 */
function delimiter (type) {
	while (next())
		switch (character) {
			// ] ) " '
			case type:
				return position$2
			// " '
			case 34: case 39:
				if (type !== 34 && type !== 39)
					delimiter(character);
				break
			// (
			case 40:
				if (type === 41)
					delimiter(type);
				break
			// \
			case 92:
				next();
				break
		}

	return position$2
}

/**
 * @param {number} type
 * @param {number} index
 * @return {number}
 */
function commenter (type, index) {
	while (next())
		// //
		if (type + character === 47 + 10)
			break
		// /*
		else if (type + character === 42 + 42 && peek() === 47)
			break

	return '/*' + slice(index, position$2 - 1) + '*' + from(type === 47 ? type : next())
}

/**
 * @param {number} index
 * @return {string}
 */
function identifier (index) {
	while (!token(peek()))
		next();

	return slice(index, position$2)
}

/**
 * @param {string} value
 * @return {object[]}
 */
function compile (value) {
	return dealloc(parse('', null, null, null, [''], value = alloc(value), 0, [0], value))
}

/**
 * @param {string} value
 * @param {object} root
 * @param {object?} parent
 * @param {string[]} rule
 * @param {string[]} rules
 * @param {string[]} rulesets
 * @param {number[]} pseudo
 * @param {number[]} points
 * @param {string[]} declarations
 * @return {object}
 */
function parse (value, root, parent, rule, rules, rulesets, pseudo, points, declarations) {
	var index = 0;
	var offset = 0;
	var length = pseudo;
	var atrule = 0;
	var property = 0;
	var previous = 0;
	var variable = 1;
	var scanning = 1;
	var ampersand = 1;
	var character = 0;
	var type = '';
	var props = rules;
	var children = rulesets;
	var reference = rule;
	var characters = type;

	while (scanning)
		switch (previous = character, character = next()) {
			// (
			case 40:
				if (previous != 108 && charat(characters, length - 1) == 58) {
					if (indexof(characters += replace(delimit(character), '&', '&\f'), '&\f') != -1)
						ampersand = -1;
					break
				}
			// " ' [
			case 34: case 39: case 91:
				characters += delimit(character);
				break
			// \t \n \r \s
			case 9: case 10: case 13: case 32:
				characters += whitespace(previous);
				break
			// \
			case 92:
				characters += escaping(caret() - 1, 7);
				continue
			// /
			case 47:
				switch (peek()) {
					case 42: case 47:
						append(comment(commenter(next(), caret()), root, parent), declarations);
						break
					default:
						characters += '/';
				}
				break
			// {
			case 123 * variable:
				points[index++] = strlen(characters) * ampersand;
			// } ; \0
			case 125 * variable: case 59: case 0:
				switch (character) {
					// \0 }
					case 0: case 125: scanning = 0;
					// ;
					case 59 + offset: if (ampersand == -1) characters = replace(characters, /\f/g, '');
						if (property > 0 && (strlen(characters) - length))
							append(property > 32 ? declaration(characters + ';', rule, parent, length - 1) : declaration(replace(characters, ' ', '') + ';', rule, parent, length - 2), declarations);
						break
					// @ ;
					case 59: characters += ';';
					// { rule/at-rule
					default:
						append(reference = ruleset(characters, root, parent, index, offset, rules, points, type, props = [], children = [], length), rulesets);

						if (character === 123)
							if (offset === 0)
								parse(characters, root, reference, reference, props, rulesets, length, points, children);
							else
								switch (atrule === 99 && charat(characters, 3) === 110 ? 100 : atrule) {
									// d l m s
									case 100: case 108: case 109: case 115:
										parse(value, reference, reference, rule && append(ruleset(value, reference, reference, 0, 0, rules, points, type, rules, props = [], length), children), rules, children, length, points, rule ? props : children);
										break
									default:
										parse(characters, reference, reference, reference, [''], children, 0, points, children);
								}
				}

				index = offset = property = 0, variable = ampersand = 1, type = characters = '', length = pseudo;
				break
			// :
			case 58:
				length = 1 + strlen(characters), property = previous;
			default:
				if (variable < 1)
					if (character == 123)
						--variable;
					else if (character == 125 && variable++ == 0 && prev() == 125)
						continue

				switch (characters += from(character), character * variable) {
					// &
					case 38:
						ampersand = offset > 0 ? 1 : (characters += '\f', -1);
						break
					// ,
					case 44:
						points[index++] = (strlen(characters) - 1) * ampersand, ampersand = 1;
						break
					// @
					case 64:
						// -
						if (peek() === 45)
							characters += delimit(next());

						atrule = peek(), offset = length = strlen(type = characters += identifier(caret())), character++;
						break
					// -
					case 45:
						if (previous === 45 && strlen(characters) == 2)
							variable = 0;
				}
		}

	return rulesets
}

/**
 * @param {string} value
 * @param {object} root
 * @param {object?} parent
 * @param {number} index
 * @param {number} offset
 * @param {string[]} rules
 * @param {number[]} points
 * @param {string} type
 * @param {string[]} props
 * @param {string[]} children
 * @param {number} length
 * @return {object}
 */
function ruleset (value, root, parent, index, offset, rules, points, type, props, children, length) {
	var post = offset - 1;
	var rule = offset === 0 ? rules : [''];
	var size = sizeof(rule);

	for (var i = 0, j = 0, k = 0; i < index; ++i)
		for (var x = 0, y = substr(value, post + 1, post = abs(j = points[i])), z = value; x < size; ++x)
			if (z = trim(j > 0 ? rule[x] + ' ' + y : replace(y, /&\f/g, rule[x])))
				props[k++] = z;

	return node(value, root, parent, offset === 0 ? RULESET : type, props, children, length)
}

/**
 * @param {number} value
 * @param {object} root
 * @param {object?} parent
 * @return {object}
 */
function comment (value, root, parent) {
	return node(value, root, parent, COMMENT, from(char()), substr(value, 2, -2), 0)
}

/**
 * @param {string} value
 * @param {object} root
 * @param {object?} parent
 * @param {number} length
 * @return {object}
 */
function declaration (value, root, parent, length) {
	return node(value, root, parent, DECLARATION, substr(value, 0, length), substr(value, length + 1, -1), length)
}

/**
 * @param {object[]} children
 * @param {function} callback
 * @return {string}
 */
function serialize (children, callback) {
	var output = '';
	var length = sizeof(children);

	for (var i = 0; i < length; i++)
		output += callback(children[i], i, children, callback) || '';

	return output
}

/**
 * @param {object} element
 * @param {number} index
 * @param {object[]} children
 * @param {function} callback
 * @return {string}
 */
function stringify$1 (element, index, children, callback) {
	switch (element.type) {
		case LAYER: if (element.children.length) break
		case IMPORT: case DECLARATION: return element.return = element.return || element.value
		case COMMENT: return ''
		case KEYFRAMES: return element.return = element.value + '{' + serialize(element.children, callback) + '}'
		case RULESET: element.value = element.props.join(',');
	}

	return strlen(children = serialize(element.children, callback)) ? element.return = element.value + '{' + children + '}' : ''
}

/**
 * @param {function[]} collection
 * @return {function}
 */
function middleware (collection) {
	var length = sizeof(collection);

	return function (element, index, children, callback) {
		var output = '';

		for (var i = 0; i < length; i++)
			output += collection[i](element, index, children, callback) || '';

		return output
	}
}

/**
 * @param {function} callback
 * @return {function}
 */
function rulesheet (callback) {
	return function (element) {
		if (!element.root)
			if (element = element.return)
				callback(element);
	}
}

var weakMemoize = function weakMemoize(func) {
  var cache = new WeakMap();
  return function (arg) {
    if (cache.has(arg)) {
      // Use non-null assertion because we just checked that the cache `has` it
      // This allows us to remove `undefined` from the return value
      return cache.get(arg);
    }

    var ret = func(arg);
    cache.set(arg, ret);
    return ret;
  };
};

function memoize$2(fn) {
  var cache = Object.create(null);
  return function (arg) {
    if (cache[arg] === undefined) cache[arg] = fn(arg);
    return cache[arg];
  };
}

var identifierWithPointTracking = function identifierWithPointTracking(begin, points, index) {
  var previous = 0;
  var character = 0;

  while (true) {
    previous = character;
    character = peek(); // &\f

    if (previous === 38 && character === 12) {
      points[index] = 1;
    }

    if (token(character)) {
      break;
    }

    next();
  }

  return slice(begin, position$2);
};

var toRules = function toRules(parsed, points) {
  // pretend we've started with a comma
  var index = -1;
  var character = 44;

  do {
    switch (token(character)) {
      case 0:
        // &\f
        if (character === 38 && peek() === 12) {
          // this is not 100% correct, we don't account for literal sequences here - like for example quoted strings
          // stylis inserts \f after & to know when & where it should replace this sequence with the context selector
          // and when it should just concatenate the outer and inner selectors
          // it's very unlikely for this sequence to actually appear in a different context, so we just leverage this fact here
          points[index] = 1;
        }

        parsed[index] += identifierWithPointTracking(position$2 - 1, points, index);
        break;

      case 2:
        parsed[index] += delimit(character);
        break;

      case 4:
        // comma
        if (character === 44) {
          // colon
          parsed[++index] = peek() === 58 ? '&\f' : '';
          points[index] = parsed[index].length;
          break;
        }

      // fallthrough

      default:
        parsed[index] += from(character);
    }
  } while (character = next());

  return parsed;
};

var getRules = function getRules(value, points) {
  return dealloc(toRules(alloc(value), points));
}; // WeakSet would be more appropriate, but only WeakMap is supported in IE11


var fixedElements = /* #__PURE__ */new WeakMap();
var compat = function compat(element) {
  if (element.type !== 'rule' || !element.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  element.length < 1) {
    return;
  }

  var value = element.value;
  var parent = element.parent;
  var isImplicitRule = element.column === parent.column && element.line === parent.line;

  while (parent.type !== 'rule') {
    parent = parent.parent;
    if (!parent) return;
  } // short-circuit for the simplest case


  if (element.props.length === 1 && value.charCodeAt(0) !== 58
  /* colon */
  && !fixedElements.get(parent)) {
    return;
  } // if this is an implicitly inserted rule (the one eagerly inserted at the each new nested level)
  // then the props has already been manipulated beforehand as they that array is shared between it and its "rule parent"


  if (isImplicitRule) {
    return;
  }

  fixedElements.set(element, true);
  var points = [];
  var rules = getRules(value, points);
  var parentRules = parent.props;

  for (var i = 0, k = 0; i < rules.length; i++) {
    for (var j = 0; j < parentRules.length; j++, k++) {
      element.props[k] = points[i] ? rules[i].replace(/&\f/g, parentRules[j]) : parentRules[j] + " " + rules[i];
    }
  }
};
var removeLabel = function removeLabel(element) {
  if (element.type === 'decl') {
    var value = element.value;

    if ( // charcode for l
    value.charCodeAt(0) === 108 && // charcode for b
    value.charCodeAt(2) === 98) {
      // this ignores label
      element["return"] = '';
      element.value = '';
    }
  }
};

/* eslint-disable no-fallthrough */

function prefix(value, length) {
  switch (hash(value, length)) {
    // color-adjust
    case 5103:
      return WEBKIT + 'print-' + value + value;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)

    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921: // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break

    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005: // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,

    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855: // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)

    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return WEBKIT + value + value;
    // appearance, user-select, transform, hyphens, text-size-adjust

    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return WEBKIT + value + MOZ + value + MS + value + value;
    // flex, flex-direction

    case 6828:
    case 4268:
      return WEBKIT + value + MS + value + value;
    // order

    case 6165:
      return WEBKIT + value + MS + 'flex-' + value + value;
    // align-items

    case 5187:
      return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + 'box-$1$2' + MS + 'flex-$1$2') + value;
    // align-self

    case 5443:
      return WEBKIT + value + MS + 'flex-item-' + replace(value, /flex-|-self/, '') + value;
    // align-content

    case 4675:
      return WEBKIT + value + MS + 'flex-line-pack' + replace(value, /align-content|flex-|-self/, '') + value;
    // flex-shrink

    case 5548:
      return WEBKIT + value + MS + replace(value, 'shrink', 'negative') + value;
    // flex-basis

    case 5292:
      return WEBKIT + value + MS + replace(value, 'basis', 'preferred-size') + value;
    // flex-grow

    case 6060:
      return WEBKIT + 'box-' + replace(value, '-grow', '') + WEBKIT + value + MS + replace(value, 'grow', 'positive') + value;
    // transition

    case 4554:
      return WEBKIT + replace(value, /([^-])(transform)/g, '$1' + WEBKIT + '$2') + value;
    // cursor

    case 6187:
      return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + '$1'), /(image-set)/, WEBKIT + '$1'), value, '') + value;
    // background, background-image

    case 5495:
    case 3959:
      return replace(value, /(image-set\([^]*)/, WEBKIT + '$1' + '$`$1');
    // justify-content

    case 4968:
      return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + 'box-pack:$3' + MS + 'flex-pack:$3'), /s.+-b[^;]+/, 'justify') + WEBKIT + value + value;
    // (margin|padding)-inline-(start|end)

    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return replace(value, /(.+)-inline(.+)/, WEBKIT + '$1$2') + value;
    // (min|max)?(width|height|inline-size|block-size)

    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      // stretch, max-content, min-content, fill-available
      if (strlen(value) - 1 - length > 6) switch (charat(value, length + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          // -
          if (charat(value, length + 4) !== 45) break;
        // (f)ill-available, (f)it-content

        case 102:
          return replace(value, /(.+:)(.+)-([^]+)/, '$1' + WEBKIT + '$2-$3' + '$1' + MOZ + (charat(value, length + 3) == 108 ? '$3' : '$2-$3')) + value;
        // (s)tretch

        case 115:
          return ~indexof(value, 'stretch') ? prefix(replace(value, 'stretch', 'fill-available'), length) + value : value;
      }
      break;
    // position: sticky

    case 4949:
      // (s)ticky?
      if (charat(value, length + 1) !== 115) break;
    // display: (flex|inline-flex)

    case 6444:
      switch (charat(value, strlen(value) - 3 - (~indexof(value, '!important') && 10))) {
        // stic(k)y
        case 107:
          return replace(value, ':', ':' + WEBKIT) + value;
        // (inline-)?fl(e)x

        case 101:
          return replace(value, /(.+:)([^;!]+)(;|!.+)?/, '$1' + WEBKIT + (charat(value, 14) === 45 ? 'inline-' : '') + 'box$3' + '$1' + WEBKIT + '$2$3' + '$1' + MS + '$2box$3') + value;
      }

      break;
    // writing-mode

    case 5936:
      switch (charat(value, length + 11)) {
        // vertical-l(r)
        case 114:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, 'tb') + value;
        // vertical-r(l)

        case 108:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, 'tb-rl') + value;
        // horizontal(-)tb

        case 45:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, 'lr') + value;
      }

      return WEBKIT + value + MS + value + value;
  }

  return value;
}

var prefixer = function prefixer(element, index, children, callback) {
  if (element.length > -1) if (!element["return"]) switch (element.type) {
    case DECLARATION:
      element["return"] = prefix(element.value, element.length);
      break;

    case KEYFRAMES:
      return serialize([copy(element, {
        value: replace(element.value, '@', '@' + WEBKIT)
      })], callback);

    case RULESET:
      if (element.length) return combine(element.props, function (value) {
        switch (match(value, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ':read-only':
          case ':read-write':
            return serialize([copy(element, {
              props: [replace(value, /:(read-\w+)/, ':' + MOZ + '$1')]
            })], callback);
          // :placeholder

          case '::placeholder':
            return serialize([copy(element, {
              props: [replace(value, /:(plac\w+)/, ':' + WEBKIT + 'input-$1')]
            }), copy(element, {
              props: [replace(value, /:(plac\w+)/, ':' + MOZ + '$1')]
            }), copy(element, {
              props: [replace(value, /:(plac\w+)/, MS + 'input-$1')]
            })], callback);
        }

        return '';
      });
  }
};

var defaultStylisPlugins = [prefixer];

var createCache = function createCache(options) {
  var key = options.key;

  if (key === 'css') {
    var ssrStyles = document.querySelectorAll("style[data-emotion]:not([data-s])"); // get SSRed styles out of the way of React's hydration
    // document.head is a safe place to move them to(though note document.head is not necessarily the last place they will be)
    // note this very very intentionally targets all style elements regardless of the key to ensure
    // that creating a cache works inside of render of a React component

    Array.prototype.forEach.call(ssrStyles, function (node) {
      // we want to only move elements which have a space in the data-emotion attribute value
      // because that indicates that it is an Emotion 11 server-side rendered style elements
      // while we will already ignore Emotion 11 client-side inserted styles because of the :not([data-s]) part in the selector
      // Emotion 10 client-side inserted styles did not have data-s (but importantly did not have a space in their data-emotion attributes)
      // so checking for the space ensures that loading Emotion 11 after Emotion 10 has inserted some styles
      // will not result in the Emotion 10 styles being destroyed
      var dataEmotionAttribute = node.getAttribute('data-emotion');

      if (dataEmotionAttribute.indexOf(' ') === -1) {
        return;
      }

      document.head.appendChild(node);
      node.setAttribute('data-s', '');
    });
  }

  var stylisPlugins = options.stylisPlugins || defaultStylisPlugins;

  var inserted = {};
  var container;
  var nodesToHydrate = [];

  {
    container = options.container || document.head;
    Array.prototype.forEach.call( // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll("style[data-emotion^=\"" + key + " \"]"), function (node) {
      var attrib = node.getAttribute("data-emotion").split(' ');

      for (var i = 1; i < attrib.length; i++) {
        inserted[attrib[i]] = true;
      }

      nodesToHydrate.push(node);
    });
  }

  var _insert;

  var omnipresentPlugins = [compat, removeLabel];

  {
    var currentSheet;
    var finalizingPlugins = [stringify$1, rulesheet(function (rule) {
      currentSheet.insert(rule);
    })];
    var serializer = middleware(omnipresentPlugins.concat(stylisPlugins, finalizingPlugins));

    var stylis = function stylis(styles) {
      return serialize(compile(styles), serializer);
    };

    _insert = function insert(selector, serialized, sheet, shouldCache) {
      currentSheet = sheet;

      stylis(selector ? selector + "{" + serialized.styles + "}" : serialized.styles);

      if (shouldCache) {
        cache.inserted[serialized.name] = true;
      }
    };
  }

  var cache = {
    key: key,
    sheet: new StyleSheet({
      key: key,
      container: container,
      nonce: options.nonce,
      speedy: options.speedy,
      prepend: options.prepend,
      insertionPoint: options.insertionPoint
    }),
    nonce: options.nonce,
    inserted: inserted,
    registered: {},
    insert: _insert
  };
  cache.sheet.hydrate(nodesToHydrate);
  return cache;
};

var reactIs$1 = {exports: {}};

var reactIs_production_min = {};

/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var b="function"===typeof Symbol&&Symbol.for,c=b?Symbol.for("react.element"):60103,d=b?Symbol.for("react.portal"):60106,e=b?Symbol.for("react.fragment"):60107,f=b?Symbol.for("react.strict_mode"):60108,g=b?Symbol.for("react.profiler"):60114,h=b?Symbol.for("react.provider"):60109,k=b?Symbol.for("react.context"):60110,l=b?Symbol.for("react.async_mode"):60111,m=b?Symbol.for("react.concurrent_mode"):60111,n=b?Symbol.for("react.forward_ref"):60112,p=b?Symbol.for("react.suspense"):60113,q=b?
Symbol.for("react.suspense_list"):60120,r=b?Symbol.for("react.memo"):60115,t=b?Symbol.for("react.lazy"):60116,v=b?Symbol.for("react.block"):60121,w=b?Symbol.for("react.fundamental"):60117,x=b?Symbol.for("react.responder"):60118,y=b?Symbol.for("react.scope"):60119;
function z(a){if("object"===typeof a&&null!==a){var u=a.$$typeof;switch(u){case c:switch(a=a.type,a){case l:case m:case e:case g:case f:case p:return a;default:switch(a=a&&a.$$typeof,a){case k:case n:case t:case r:case h:return a;default:return u}}case d:return u}}}function A(a){return z(a)===m}reactIs_production_min.AsyncMode=l;reactIs_production_min.ConcurrentMode=m;reactIs_production_min.ContextConsumer=k;reactIs_production_min.ContextProvider=h;reactIs_production_min.Element=c;reactIs_production_min.ForwardRef=n;reactIs_production_min.Fragment=e;reactIs_production_min.Lazy=t;reactIs_production_min.Memo=r;reactIs_production_min.Portal=d;
reactIs_production_min.Profiler=g;reactIs_production_min.StrictMode=f;reactIs_production_min.Suspense=p;reactIs_production_min.isAsyncMode=function(a){return A(a)||z(a)===l};reactIs_production_min.isConcurrentMode=A;reactIs_production_min.isContextConsumer=function(a){return z(a)===k};reactIs_production_min.isContextProvider=function(a){return z(a)===h};reactIs_production_min.isElement=function(a){return "object"===typeof a&&null!==a&&a.$$typeof===c};reactIs_production_min.isForwardRef=function(a){return z(a)===n};reactIs_production_min.isFragment=function(a){return z(a)===e};reactIs_production_min.isLazy=function(a){return z(a)===t};
reactIs_production_min.isMemo=function(a){return z(a)===r};reactIs_production_min.isPortal=function(a){return z(a)===d};reactIs_production_min.isProfiler=function(a){return z(a)===g};reactIs_production_min.isStrictMode=function(a){return z(a)===f};reactIs_production_min.isSuspense=function(a){return z(a)===p};
reactIs_production_min.isValidElementType=function(a){return "string"===typeof a||"function"===typeof a||a===e||a===m||a===g||a===f||a===p||a===q||"object"===typeof a&&null!==a&&(a.$$typeof===t||a.$$typeof===r||a.$$typeof===h||a.$$typeof===k||a.$$typeof===n||a.$$typeof===w||a.$$typeof===x||a.$$typeof===y||a.$$typeof===v)};reactIs_production_min.typeOf=z;

{
  reactIs$1.exports = reactIs_production_min;
}

var reactIsExports = reactIs$1.exports;

var reactIs = reactIsExports;
var FORWARD_REF_STATICS = {
  '$$typeof': true,
  render: true,
  defaultProps: true,
  displayName: true,
  propTypes: true
};
var MEMO_STATICS = {
  '$$typeof': true,
  compare: true,
  defaultProps: true,
  displayName: true,
  propTypes: true,
  type: true
};
var TYPE_STATICS = {};
TYPE_STATICS[reactIs.ForwardRef] = FORWARD_REF_STATICS;
TYPE_STATICS[reactIs.Memo] = MEMO_STATICS;

var isBrowser = true;

function getRegisteredStyles(registered, registeredStyles, classNames) {
  var rawClassName = '';
  classNames.split(' ').forEach(function (className) {
    if (registered[className] !== undefined) {
      registeredStyles.push(registered[className] + ";");
    } else if (className) {
      rawClassName += className + " ";
    }
  });
  return rawClassName;
}
var registerStyles = function registerStyles(cache, serialized, isStringTag) {
  var className = cache.key + "-" + serialized.name;

  if ( // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (isStringTag === false || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  isBrowser === false ) && cache.registered[className] === undefined) {
    cache.registered[className] = serialized.styles;
  }
};
var insertStyles = function insertStyles(cache, serialized, isStringTag) {
  registerStyles(cache, serialized, isStringTag);
  var className = cache.key + "-" + serialized.name;

  if (cache.inserted[serialized.name] === undefined) {
    var current = serialized;

    do {
      cache.insert(serialized === current ? "." + className : '', current, cache.sheet, true);

      current = current.next;
    } while (current !== undefined);
  }
};

/* eslint-disable */
// Inspired by https://github.com/garycourt/murmurhash-js
// Ported from https://github.com/aappleby/smhasher/blob/61a0530f28277f2e850bfc39600ce61d02b518de/src/MurmurHash2.cpp#L37-L86
function murmur2(str) {
  // 'm' and 'r' are mixing constants generated offline.
  // They're not really 'magic', they just happen to work well.
  // const m = 0x5bd1e995;
  // const r = 24;
  // Initialize the hash
  var h = 0; // Mix 4 bytes at a time into the hash

  var k,
      i = 0,
      len = str.length;

  for (; len >= 4; ++i, len -= 4) {
    k = str.charCodeAt(i) & 0xff | (str.charCodeAt(++i) & 0xff) << 8 | (str.charCodeAt(++i) & 0xff) << 16 | (str.charCodeAt(++i) & 0xff) << 24;
    k =
    /* Math.imul(k, m): */
    (k & 0xffff) * 0x5bd1e995 + ((k >>> 16) * 0xe995 << 16);
    k ^=
    /* k >>> r: */
    k >>> 24;
    h =
    /* Math.imul(k, m): */
    (k & 0xffff) * 0x5bd1e995 + ((k >>> 16) * 0xe995 << 16) ^
    /* Math.imul(h, m): */
    (h & 0xffff) * 0x5bd1e995 + ((h >>> 16) * 0xe995 << 16);
  } // Handle the last few bytes of the input array


  switch (len) {
    case 3:
      h ^= (str.charCodeAt(i + 2) & 0xff) << 16;

    case 2:
      h ^= (str.charCodeAt(i + 1) & 0xff) << 8;

    case 1:
      h ^= str.charCodeAt(i) & 0xff;
      h =
      /* Math.imul(h, m): */
      (h & 0xffff) * 0x5bd1e995 + ((h >>> 16) * 0xe995 << 16);
  } // Do a few final mixes of the hash to ensure the last few
  // bytes are well-incorporated.


  h ^= h >>> 13;
  h =
  /* Math.imul(h, m): */
  (h & 0xffff) * 0x5bd1e995 + ((h >>> 16) * 0xe995 << 16);
  return ((h ^ h >>> 15) >>> 0).toString(36);
}

var unitlessKeys = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
};

var hyphenateRegex = /[A-Z]|^ms/g;
var animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;

var isCustomProperty = function isCustomProperty(property) {
  return property.charCodeAt(1) === 45;
};

var isProcessableValue = function isProcessableValue(value) {
  return value != null && typeof value !== 'boolean';
};

var processStyleName = /* #__PURE__ */memoize$2(function (styleName) {
  return isCustomProperty(styleName) ? styleName : styleName.replace(hyphenateRegex, '-$&').toLowerCase();
});

var processStyleValue = function processStyleValue(key, value) {
  switch (key) {
    case 'animation':
    case 'animationName':
      {
        if (typeof value === 'string') {
          return value.replace(animationRegex, function (match, p1, p2) {
            cursor = {
              name: p1,
              styles: p2,
              next: cursor
            };
            return p1;
          });
        }
      }
  }

  if (unitlessKeys[key] !== 1 && !isCustomProperty(key) && typeof value === 'number' && value !== 0) {
    return value + 'px';
  }

  return value;
};

function handleInterpolation(mergedProps, registered, interpolation) {
  if (interpolation == null) {
    return '';
  }

  var componentSelector = interpolation;

  if (componentSelector.__emotion_styles !== undefined) {

    return componentSelector;
  }

  switch (typeof interpolation) {
    case 'boolean':
      {
        return '';
      }

    case 'object':
      {
        var keyframes = interpolation;

        if (keyframes.anim === 1) {
          cursor = {
            name: keyframes.name,
            styles: keyframes.styles,
            next: cursor
          };
          return keyframes.name;
        }

        var serializedStyles = interpolation;

        if (serializedStyles.styles !== undefined) {
          var next = serializedStyles.next;

          if (next !== undefined) {
            // not the most efficient thing ever but this is a pretty rare case
            // and there will be very few iterations of this generally
            while (next !== undefined) {
              cursor = {
                name: next.name,
                styles: next.styles,
                next: cursor
              };
              next = next.next;
            }
          }

          var styles = serializedStyles.styles + ";";
          return styles;
        }

        return createStringFromObject(mergedProps, registered, interpolation);
      }

    case 'function':
      {
        if (mergedProps !== undefined) {
          var previousCursor = cursor;
          var result = interpolation(mergedProps);
          cursor = previousCursor;
          return handleInterpolation(mergedProps, registered, result);
        }

        break;
      }
  } // finalize string values (regular strings and functions interpolated into css calls)


  var asString = interpolation;

  if (registered == null) {
    return asString;
  }

  var cached = registered[asString];
  return cached !== undefined ? cached : asString;
}

function createStringFromObject(mergedProps, registered, obj) {
  var string = '';

  if (Array.isArray(obj)) {
    for (var i = 0; i < obj.length; i++) {
      string += handleInterpolation(mergedProps, registered, obj[i]) + ";";
    }
  } else {
    for (var key in obj) {
      var value = obj[key];

      if (typeof value !== 'object') {
        var asString = value;

        if (registered != null && registered[asString] !== undefined) {
          string += key + "{" + registered[asString] + "}";
        } else if (isProcessableValue(asString)) {
          string += processStyleName(key) + ":" + processStyleValue(key, asString) + ";";
        }
      } else {

        if (Array.isArray(value) && typeof value[0] === 'string' && (registered == null || registered[value[0]] === undefined)) {
          for (var _i = 0; _i < value.length; _i++) {
            if (isProcessableValue(value[_i])) {
              string += processStyleName(key) + ":" + processStyleValue(key, value[_i]) + ";";
            }
          }
        } else {
          var interpolated = handleInterpolation(mergedProps, registered, value);

          switch (key) {
            case 'animation':
            case 'animationName':
              {
                string += processStyleName(key) + ":" + interpolated + ";";
                break;
              }

            default:
              {

                string += key + "{" + interpolated + "}";
              }
          }
        }
      }
    }
  }

  return string;
}

var labelPattern = /label:\s*([^\s;{]+)\s*(;|$)/g; // this is the cursor for keyframes
// keyframes are stored on the SerializedStyles object as a linked list

var cursor;
function serializeStyles(args, registered, mergedProps) {
  if (args.length === 1 && typeof args[0] === 'object' && args[0] !== null && args[0].styles !== undefined) {
    return args[0];
  }

  var stringMode = true;
  var styles = '';
  cursor = undefined;
  var strings = args[0];

  if (strings == null || strings.raw === undefined) {
    stringMode = false;
    styles += handleInterpolation(mergedProps, registered, strings);
  } else {
    var asTemplateStringsArr = strings;

    styles += asTemplateStringsArr[0];
  } // we start at 1 since we've already handled the first arg


  for (var i = 1; i < args.length; i++) {
    styles += handleInterpolation(mergedProps, registered, args[i]);

    if (stringMode) {
      var templateStringsArr = strings;

      styles += templateStringsArr[i];
    }
  } // using a global regex with .exec is stateful so lastIndex has to be reset each time


  labelPattern.lastIndex = 0;
  var identifierName = '';
  var match; // https://esbench.com/bench/5b809c2cf2949800a0f61fb5

  while ((match = labelPattern.exec(styles)) !== null) {
    identifierName += '-' + match[1];
  }

  var name = murmur2(styles) + identifierName;

  return {
    name: name,
    styles: styles,
    next: cursor
  };
}

var syncFallback = function syncFallback(create) {
  return create();
};

var useInsertionEffect = React['useInsertion' + 'Effect'] ? React['useInsertion' + 'Effect'] : false;
var useInsertionEffectAlwaysWithSyncFallback = useInsertionEffect || syncFallback;
var useInsertionEffectWithLayoutFallback = useInsertionEffect || __mf_33;

var EmotionCacheContext = /* #__PURE__ */__mf_13( // we're doing this to avoid preconstruct's dead code elimination in this one case
// because this module is primarily intended for the browser and node
// but it's also required in react native and similar environments sometimes
// and we could have a special build just for that
// but this is much easier and the native packages
// might use a different theme context in the future anyway
typeof HTMLElement !== 'undefined' ? /* #__PURE__ */createCache({
  key: 'css'
}) : null);

EmotionCacheContext.Provider;

var withEmotionCache = function withEmotionCache(func) {
  return /*#__PURE__*/__mf_16(function (props, ref) {
    // the cache will never be null in the browser
    var cache = __mf_25(EmotionCacheContext);
    return func(props, cache, ref);
  });
};

var ThemeContext = /* #__PURE__ */__mf_13({});

var useTheme$2 = function useTheme() {
  return __mf_25(ThemeContext);
};

var getTheme = function getTheme(outerTheme, theme) {
  if (typeof theme === 'function') {
    var mergedTheme = theme(outerTheme);

    return mergedTheme;
  }

  return _extends({}, outerTheme, theme);
};

var createCacheWithTheme = /* #__PURE__ */weakMemoize(function (outerTheme) {
  return weakMemoize(function (theme) {
    return getTheme(outerTheme, theme);
  });
});
var ThemeProvider$2 = function ThemeProvider(props) {
  var theme = __mf_25(ThemeContext);

  if (props.theme !== theme) {
    theme = createCacheWithTheme(theme)(props.theme);
  }

  return /*#__PURE__*/__mf_14(ThemeContext.Provider, {
    value: theme
  }, props.children);
};

var hasOwn$1 = {}.hasOwnProperty;

var typePropName = '__EMOTION_TYPE_PLEASE_DO_NOT_USE__';
var createEmotionProps = function createEmotionProps(type, props) {

  var newProps = {};

  for (var _key in props) {
    if (hasOwn$1.call(props, _key)) {
      newProps[_key] = props[_key];
    }
  }

  newProps[typePropName] = type; // Runtime labeling is an opt-in feature because:

  return newProps;
};

var Insertion$1 = function Insertion(_ref) {
  var cache = _ref.cache,
      serialized = _ref.serialized,
      isStringTag = _ref.isStringTag;
  registerStyles(cache, serialized, isStringTag);
  useInsertionEffectAlwaysWithSyncFallback(function () {
    return insertStyles(cache, serialized, isStringTag);
  });

  return null;
};

var Emotion = /* #__PURE__ */withEmotionCache(function (props, cache, ref) {
  var cssProp = props.css; // so that using `css` from `emotion` and passing the result to the css prop works
  // not passing the registered cache to serializeStyles because it would
  // make certain babel optimisations not possible

  if (typeof cssProp === 'string' && cache.registered[cssProp] !== undefined) {
    cssProp = cache.registered[cssProp];
  }

  var WrappedComponent = props[typePropName];
  var registeredStyles = [cssProp];
  var className = '';

  if (typeof props.className === 'string') {
    className = getRegisteredStyles(cache.registered, registeredStyles, props.className);
  } else if (props.className != null) {
    className = props.className + " ";
  }

  var serialized = serializeStyles(registeredStyles, undefined, __mf_25(ThemeContext));

  className += cache.key + "-" + serialized.name;
  var newProps = {};

  for (var _key2 in props) {
    if (hasOwn$1.call(props, _key2) && _key2 !== 'css' && _key2 !== typePropName && (true )) {
      newProps[_key2] = props[_key2];
    }
  }

  newProps.className = className;

  if (ref) {
    newProps.ref = ref;
  }

  return /*#__PURE__*/__mf_14(__mf_3, null, /*#__PURE__*/__mf_14(Insertion$1, {
    cache: cache,
    serialized: serialized,
    isStringTag: typeof WrappedComponent === 'string'
  }), /*#__PURE__*/__mf_14(WrappedComponent, newProps));
});

var Emotion$1 = Emotion;

var jsx$1 = function jsx(type, props, key) {
  if (!hasOwn$1.call(props, 'css')) {
    return __mf_1(type, props, key);
  }

  return __mf_1(Emotion$1, createEmotionProps(type, props), key);
};
var jsxs = function jsxs(type, props, key) {
  if (!hasOwn$1.call(props, 'css')) {
    return __mf_2(type, props, key);
  }

  return __mf_2(Emotion$1, createEmotionProps(type, props), key);
};

function _arrayLikeToArray$2(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles$2(r) {
  if (Array.isArray(r)) return r;
}
function _defineProperty$3(e, r, t) {
  return (r = _toPropertyKey$3(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArrayLimit$2(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest$2() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys$3(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2$3(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys$3(Object(t), true).forEach(function (r) {
      _defineProperty$3(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$3(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray$2(r, e) {
  return _arrayWithHoles$2(r) || _iterableToArrayLimit$2(r, e) || _unsupportedIterableToArray$2(r, e) || _nonIterableRest$2();
}
function _toPrimitive$3(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$3(t) {
  var i = _toPrimitive$3(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray$2(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray$2(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$2(r, a) : void 0;
  }
}

var jsx = function jsx(type, props) {
  // eslint-disable-next-line prefer-rest-params
  var args = arguments;

  if (props == null || !hasOwn$1.call(props, 'css')) {
    return __mf_14.apply(undefined, args);
  }

  var argsLength = args.length;
  var createElementArgArray = new Array(argsLength);
  createElementArgArray[0] = Emotion$1;
  createElementArgArray[1] = createEmotionProps(type, props);

  for (var i = 2; i < argsLength; i++) {
    createElementArgArray[i] = args[i];
  }

  return __mf_14.apply(null, createElementArgArray);
};

(function (_jsx) {
  var JSX;

  (function (_JSX) {})(JSX || (JSX = _jsx.JSX || (_jsx.JSX = {})));
})(jsx || (jsx = {}));

// initial render from browser, insertBefore context.sheet.tags[0] or if a style hasn't been inserted there yet, appendChild
// initial client-side render from SSR, use place of hydrating tag

var Global = /* #__PURE__ */withEmotionCache(function (props, cache) {

  var styles = props.styles;
  var serialized = serializeStyles([styles], undefined, __mf_25(ThemeContext));
  // but it is based on a constant that will never change at runtime
  // it's effectively like having two implementations and switching them out
  // so it's not actually breaking anything


  var sheetRef = __mf_37();
  useInsertionEffectWithLayoutFallback(function () {
    var key = cache.key + "-global"; // use case of https://github.com/emotion-js/emotion/issues/2675

    var sheet = new cache.sheet.constructor({
      key: key,
      nonce: cache.sheet.nonce,
      container: cache.sheet.container,
      speedy: cache.sheet.isSpeedy
    });
    var rehydrating = false;
    var node = document.querySelector("style[data-emotion=\"" + key + " " + serialized.name + "\"]");

    if (cache.sheet.tags.length) {
      sheet.before = cache.sheet.tags[0];
    }

    if (node !== null) {
      rehydrating = true; // clear the hash so this node won't be recognizable as rehydratable by other <Global/>s

      node.setAttribute('data-emotion', key);
      sheet.hydrate([node]);
    }

    sheetRef.current = [sheet, rehydrating];
    return function () {
      sheet.flush();
    };
  }, [cache]);
  useInsertionEffectWithLayoutFallback(function () {
    var sheetRefCurrent = sheetRef.current;
    var sheet = sheetRefCurrent[0],
        rehydrating = sheetRefCurrent[1];

    if (rehydrating) {
      sheetRefCurrent[1] = false;
      return;
    }

    if (serialized.next !== undefined) {
      // insert keyframes
      insertStyles(cache, serialized.next, true);
    }

    if (sheet.tags.length) {
      // if this doesn't exist then it will be null so the style element will be appended
      var element = sheet.tags[sheet.tags.length - 1].nextElementSibling;
      sheet.before = element;
      sheet.flush();
    }

    cache.insert("", serialized, sheet, false);
  }, [cache, serialized.name]);
  return null;
});

function css() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }

  return serializeStyles(args);
}

function keyframes() {
  var insertable = css.apply(void 0, arguments);
  var name = "animation-" + insertable.name;
  return {
    name: name,
    styles: "@keyframes " + name + "{" + insertable.styles + "}",
    anim: 1,
    toString: function toString() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}

// eslint-disable-next-line no-undef
var reactPropsRegex$1 = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/; // https://esbench.com/bench/5bfee68a4cd7e6009ef61d23

var isPropValid$1 = /* #__PURE__ */memoize$2(function (prop) {
  return reactPropsRegex$1.test(prop) || prop.charCodeAt(0) === 111
  /* o */
  && prop.charCodeAt(1) === 110
  /* n */
  && prop.charCodeAt(2) < 91;
}
/* Z+1 */
);

var testOmitPropsOnStringTag = isPropValid$1;

var testOmitPropsOnComponent = function testOmitPropsOnComponent(key) {
  return key !== 'theme';
};

var getDefaultShouldForwardProp = function getDefaultShouldForwardProp(tag) {
  return typeof tag === 'string' && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  tag.charCodeAt(0) > 96 ? testOmitPropsOnStringTag : testOmitPropsOnComponent;
};
var composeShouldForwardProps = function composeShouldForwardProps(tag, options, isReal) {
  var shouldForwardProp;

  if (options) {
    var optionsShouldForwardProp = options.shouldForwardProp;
    shouldForwardProp = tag.__emotion_forwardProp && optionsShouldForwardProp ? function (propName) {
      return tag.__emotion_forwardProp(propName) && optionsShouldForwardProp(propName);
    } : optionsShouldForwardProp;
  }

  if (typeof shouldForwardProp !== 'function' && isReal) {
    shouldForwardProp = tag.__emotion_forwardProp;
  }

  return shouldForwardProp;
};

var Insertion = function Insertion(_ref) {
  var cache = _ref.cache,
      serialized = _ref.serialized,
      isStringTag = _ref.isStringTag;
  registerStyles(cache, serialized, isStringTag);
  useInsertionEffectAlwaysWithSyncFallback(function () {
    return insertStyles(cache, serialized, isStringTag);
  });

  return null;
};

var createStyled = function createStyled(tag, options) {

  var isReal = tag.__emotion_real === tag;
  var baseTag = isReal && tag.__emotion_base || tag;
  var identifierName;
  var targetClassName;

  if (options !== undefined) {
    identifierName = options.label;
    targetClassName = options.target;
  }

  var shouldForwardProp = composeShouldForwardProps(tag, options, isReal);
  var defaultShouldForwardProp = shouldForwardProp || getDefaultShouldForwardProp(baseTag);
  var shouldUseAs = !defaultShouldForwardProp('as');
  return function () {
    // eslint-disable-next-line prefer-rest-params
    var args = arguments;
    var styles = isReal && tag.__emotion_styles !== undefined ? tag.__emotion_styles.slice(0) : [];

    if (identifierName !== undefined) {
      styles.push("label:" + identifierName + ";");
    }

    if (args[0] == null || args[0].raw === undefined) {
      // eslint-disable-next-line prefer-spread
      styles.push.apply(styles, args);
    } else {
      var templateStringsArr = args[0];

      styles.push(templateStringsArr[0]);
      var len = args.length;
      var i = 1;

      for (; i < len; i++) {

        styles.push(args[i], templateStringsArr[i]);
      }
    }

    var Styled = withEmotionCache(function (props, cache, ref) {
      var FinalTag = shouldUseAs && props.as || baseTag;
      var className = '';
      var classInterpolations = [];
      var mergedProps = props;

      if (props.theme == null) {
        mergedProps = {};

        for (var key in props) {
          mergedProps[key] = props[key];
        }

        mergedProps.theme = __mf_25(ThemeContext);
      }

      if (typeof props.className === 'string') {
        className = getRegisteredStyles(cache.registered, classInterpolations, props.className);
      } else if (props.className != null) {
        className = props.className + " ";
      }

      var serialized = serializeStyles(styles.concat(classInterpolations), cache.registered, mergedProps);
      className += cache.key + "-" + serialized.name;

      if (targetClassName !== undefined) {
        className += " " + targetClassName;
      }

      var finalShouldForwardProp = shouldUseAs && shouldForwardProp === undefined ? getDefaultShouldForwardProp(FinalTag) : defaultShouldForwardProp;
      var newProps = {};

      for (var _key in props) {
        if (shouldUseAs && _key === 'as') continue;

        if (finalShouldForwardProp(_key)) {
          newProps[_key] = props[_key];
        }
      }

      newProps.className = className;

      if (ref) {
        newProps.ref = ref;
      }

      return /*#__PURE__*/__mf_14(__mf_3, null, /*#__PURE__*/__mf_14(Insertion, {
        cache: cache,
        serialized: serialized,
        isStringTag: typeof FinalTag === 'string'
      }), /*#__PURE__*/__mf_14(FinalTag, newProps));
    });
    Styled.displayName = identifierName !== undefined ? identifierName : "Styled(" + (typeof baseTag === 'string' ? baseTag : baseTag.displayName || baseTag.name || 'Component') + ")";
    Styled.defaultProps = tag.defaultProps;
    Styled.__emotion_real = Styled;
    Styled.__emotion_base = baseTag;
    Styled.__emotion_styles = styles;
    Styled.__emotion_forwardProp = shouldForwardProp;
    Object.defineProperty(Styled, 'toString', {
      value: function value() {

        return "." + targetClassName;
      }
    });

    Styled.withComponent = function (nextTag, nextOptions) {
      var newStyled = createStyled(nextTag, _extends({}, options, nextOptions, {
        shouldForwardProp: composeShouldForwardProps(Styled, nextOptions, true)
      }));
      return newStyled.apply(void 0, styles);
    };

    return Styled;
  };
};

function memoize$1(fn) {
  var cache = Object.create(null);
  return function (arg) {
    if (cache[arg] === undefined) cache[arg] = fn(arg);
    return cache[arg];
  };
}

var reactPropsRegex = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/; // https://esbench.com/bench/5bfee68a4cd7e6009ef61d23

var isPropValid = /* #__PURE__ */memoize$1(function (prop) {
  return reactPropsRegex.test(prop) || prop.charCodeAt(0) === 111
  /* o */
  && prop.charCodeAt(1) === 110
  /* n */
  && prop.charCodeAt(2) < 91;
}
/* Z+1 */
);

function _arrayLikeToArray$1(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles$1(r) {
  if (Array.isArray(r)) return r;
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r)) return _arrayLikeToArray$1(r);
}
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray$1(r)) || e) {
      t && (r = t);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    u = false;
  return {
    s: function () {
      t = t.call(r);
    },
    n: function () {
      var r = t.next();
      return a = r.done, r;
    },
    e: function (r) {
      u = true, o = r;
    },
    f: function () {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _defineProperty$2(e, r, t) {
  return (r = _toPropertyKey$2(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _iterableToArrayLimit$1(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest$1() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys$2(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2$2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys$2(Object(t), true).forEach(function (r) {
      _defineProperty$2(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray$1(r, e) {
  return _arrayWithHoles$1(r) || _iterableToArrayLimit$1(r, e) || _unsupportedIterableToArray$1(r, e) || _nonIterableRest$1();
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray$1(r) || _nonIterableSpread();
}
function _toPrimitive$2(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$2(t) {
  var i = _toPrimitive$2(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _unsupportedIterableToArray$1(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray$1(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$1(r, a) : void 0;
  }
}

var createSelectorFunction = function createSelectorFunction2(name) {
  if (Array.isArray(name)) {
    name = name.join(",");
  }
  if (!name || typeof name !== "string") {
    return noop;
  }
  return function(props) {
    var result = {};
    if (props && _typeof(props) === "object") {
      result[name] = props;
    }
    return Object.entries(result);
  };
};
var createFunctionalSelectorFunction = function createFunctionalSelectorFunction2(name) {
  if (Array.isArray(name)) {
    name = name.join(",");
  }
  if (!name || typeof name !== "string") {
    return noop;
  }
  return function(props) {
    var result = {};
    if (props && _typeof(props) === "object") {
      for (var _i = 0, _Object$entries = Object.entries(props); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray$1(_Object$entries[_i], 2), key = _Object$entries$_i[0], value = _Object$entries$_i[1];
        result["".concat(name, "(").concat(key, ")")] = value;
      }
    }
    return Object.entries(result);
  };
};
var pseudoClassSelector = {
  _active: createSelectorFunction(["&:active", "&[data-active]"]),
  _checked: createSelectorFunction(["&:checked", "&[aria-checked=true]", "&[data-checked]"]),
  _disabled: createSelectorFunction(["&:disabled", "&:disabled:focus", "&:disabled:hover", "&[aria-disabled=true]", "&[aria-disabled=true]:focus", "&[aria-disabled=true]:hover", "&[data-disabled]"]),
  _empty: createSelectorFunction("&:empty"),
  _enabled: createSelectorFunction(["&:enabled", "&:enabled:focus", "&:enabled:hover"]),
  _firstChild: createSelectorFunction("&:first-child"),
  _firstOfType: createSelectorFunction("&:first-of-type"),
  _fullscreen: createSelectorFunction("&:fullscreen"),
  _focus: createSelectorFunction(["&:focus", "&[data-focus]"]),
  _focusActive: (function() {
    var selectorFunction = createSelectorFunction("&:focus:active");
    return function(props) {
      return selectorFunction(props);
    };
  })(),
  _focusHover: (function() {
    var selectorFunction = createSelectorFunction("&:focus:hover");
    return function(props) {
      return selectorFunction(props);
    };
  })(),
  _focusVisible: createSelectorFunction("&:focus-visible"),
  _focusWithin: createSelectorFunction("&:focus-within"),
  _has: createFunctionalSelectorFunction("&:has"),
  _hover: createSelectorFunction(["&:hover", "&[data-hover]"]),
  _indeterminate: createSelectorFunction(["&:indeterminate"]),
  _invalid: createSelectorFunction(["&:invalid", "&[aria-invalid=true]"]),
  _is: createFunctionalSelectorFunction("&:is"),
  _lastChild: createSelectorFunction("&:last-child"),
  _lastOfType: createSelectorFunction("&:last-of-type"),
  _not: createFunctionalSelectorFunction("&:not"),
  _nthOfType: createFunctionalSelectorFunction("&:nth-of-type"),
  _optional: createSelectorFunction("&:optional"),
  _placeholderShown: createSelectorFunction("&:placeholder-shown"),
  _readOnly: createSelectorFunction(["&:read-only", "&[aria-readonly=true]", "&[data-readonly]"]),
  _required: createSelectorFunction("&:required"),
  _selected: createSelectorFunction(["&[aria-selected=true]", "&[data-selected]"]),
  _valid: createSelectorFunction(["&[aria-invalid=false]", "&:valid"]),
  _visited: createSelectorFunction("&:visited")
};
var pseudoElementSelector = {
  __after: createSelectorFunction("&::after"),
  __backdrop: createSelectorFunction("&::backdrop"),
  __before: createSelectorFunction("&::before"),
  __cue: createSelectorFunction("&::cue"),
  __firstLetter: createSelectorFunction("&::first-letter"),
  __firstLine: createSelectorFunction("&::first-line"),
  __marker: createSelectorFunction("&::marker"),
  __placeholder: createSelectorFunction("&::placeholder"),
  __selection: createSelectorFunction("&::selection")
};

var deprecatedThemeKeys = (
  /** @type {const} */
  {
    colors: "color",
    fonts: "fontFamily",
    fontSizes: "fontSize",
    fontWeights: "fontWeight",
    lineHeights: "lineHeight",
    sizes: "size",
    borders: "border",
    outlines: "outline",
    shadows: "shadow",
    radii: "radius",
    zIndices: "zIndex",
    letterSpacings: "letterSpacing"
  }
);
var aliasMarker = Symbol("themeAliases");
var hasThemeAliases = function hasThemeAliases2(theme) {
  return Object.prototype.hasOwnProperty.call(theme, aliasMarker);
};
var entries = Object.entries(deprecatedThemeKeys);
var warnDeprecatedThemeKey = function warnDeprecatedThemeKey2(key, canonical) {
};
function normalizeThemeKeys(scales) {
  var normalized = scales;
  var _iterator = _createForOfIteratorHelper$1(entries), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray$3(_step.value, 2), key = _step$value[0], canonical = _step$value[1];
      if (!Object.prototype.propertyIsEnumerable.call(scales, key)) {
        continue;
      }
      warnDeprecatedThemeKey(key, canonical);
      if (normalized === scales) {
        normalized = _objectSpread2$4({}, scales);
      }
      var legacy = normalized[key];
      delete normalized[key];
      if (!Object.prototype.hasOwnProperty.call(normalized, canonical)) {
        normalized[canonical] = legacy;
      } else {
        var current = normalized[canonical];
        if (current !== legacy && isPlainObject$1(legacy) && isPlainObject$1(current)) {
          normalized[canonical] = merge(legacy, current);
        }
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return normalized;
}
var aliases = entries.map(function(_ref) {
  var _ref2 = _slicedToArray$3(_ref, 2), key = _ref2[0], canonical = _ref2[1];
  return [key, canonical, {
    configurable: true,
    enumerable: false,
    get: function get() {
      return this[canonical];
    }
  }];
});
function attachDeprecatedThemeKeys(theme) {
  Object.defineProperty(theme, aliasMarker, {
    value: true
  });
  var _iterator2 = _createForOfIteratorHelper$1(aliases), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var _step2$value = _slicedToArray$3(_step2.value, 3), key = _step2$value[0], canonical = _step2$value[1], descriptor = _step2$value[2];
      if (Object.prototype.hasOwnProperty.call(theme, canonical)) {
        Object.defineProperty(theme, key, descriptor);
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return theme;
}

/** @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'} DefaultBreakpoint */
/** @typedef {`${number}${'px' | 'rem' | 'em'}`} QueryLength */
/** @template {string} Name @typedef {Name | QueryLength | 0} QueryBoundary */
/** @template {string} Name @typedef {{ values?: Partial<Record<Name, number>>, unit?: string }} BreakpointOptions */
/**
 * @template {string} [Name=DefaultBreakpoint]
 * @typedef {Readonly<{
 *   keys: readonly Name[],
 *   values: Readonly<Partial<Record<Name, number>>>,
 *   unit: string,
 *   gte: (start: QueryBoundary<Name>) => string,
 *   lt: (end: QueryBoundary<Name>) => string,
 *   between: (start: QueryBoundary<Name>, end: QueryBoundary<Name>) => string,
 *   only: (key: Name) => string,
 * }>} Breakpoints
 */

var queryLengthPattern = /^([0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:px|rem|em)$/;
var breakpointNamePattern = /^(?:2xl|[A-Za-z][A-Za-z0-9-]*)$/;

/** @template {string} [Name=DefaultBreakpoint] @param {BreakpointOptions<Name>} [options] @returns {Breakpoints<Name>} */
function createBreakpoints() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  if (options === null || _typeof$2(options) !== 'object' || Array.isArray(options)) {
    throw new TypeError('[Tonic UI] breakpoints must be an options object.');
  }
  var _options$values = options.values,
    input = _options$values === void 0 ? {} : _options$values,
    _options$unit = options.unit,
    unit = _options$unit === void 0 ? 'px' : _options$unit;
  var entries = Object.entries(input);
  var keys = /** @type {Name[]} */[];
  var values = /** @type {Partial<Record<Name, number>>} */{};
  entries.sort(function (_ref, _ref2) {
    var _ref3 = _slicedToArray$3(_ref, 2),
      a = _ref3[1];
    var _ref4 = _slicedToArray$3(_ref2, 2),
      b = _ref4[1];
    return (a !== null && a !== void 0 ? a : Infinity) - (b !== null && b !== void 0 ? b : Infinity);
  });
  for (var _i = 0, _entries = entries; _i < _entries.length; _i++) {
    var _entries$_i = _slicedToArray$3(_entries[_i], 2),
      key = _entries$_i[0],
      value = _entries$_i[1];
    if (!breakpointNamePattern.test(key)) {
      throw new TypeError("[Tonic UI] Unsupported breakpoint name: ".concat(key, "."));
    }
    if (value === undefined) {
      continue;
    }
    var name = /** @type {Name} */key;
    keys.push(name);
    values[name] = value;
  }
  var sortedKeys = Object.freeze(keys);
  var sortedValues = Object.freeze(values);

  /** @param {QueryBoundary<Name>} boundary */
  function resolveBoundary(boundary) {
    if (boundary === 0) {
      return '0';
    }
    if (typeof boundary === 'string') {
      if (Object.prototype.hasOwnProperty.call(values, boundary)) {
        return "".concat(values[( /** @type {Name} */boundary)]).concat(unit);
      }
      var length = queryLengthPattern.exec(boundary);
      if (length && Number.isFinite(Number(length[1]))) {
        return boundary;
      }
      if (breakpointNamePattern.test(boundary)) {
        throw new RangeError("[Tonic UI] Unknown breakpoint: ".concat(boundary, "."));
      }
    }
    throw new TypeError('[Tonic UI] Expected a breakpoint name, the number 0, or a length with a px, rem, or em unit.');
  }

  /** @param {Name} key */
  function indexOf(key) {
    var index = keys.indexOf(key);
    if (index < 0) {
      throw new RangeError("[Tonic UI] Unknown breakpoint: ".concat(key, "."));
    }
    return index;
  }

  /** @param {QueryBoundary<Name>} start */
  var gte = function gte(start) {
    return "@media (width >= ".concat(resolveBoundary(start), ")");
  };
  /** @param {QueryBoundary<Name>} end */
  var lt = function lt(end) {
    return "@media (width < ".concat(resolveBoundary(end), ")");
  };
  /** @param {QueryBoundary<Name>} start @param {QueryBoundary<Name>} end */
  var between = function between(start, end) {
    return "@media (".concat(resolveBoundary(start), " <= width < ").concat(resolveBoundary(end), ")");
  };

  /** @param {Name} key */
  function only(key) {
    if (typeof key !== 'string' || !breakpointNamePattern.test(key)) {
      throw new TypeError('[Tonic UI] Expected a breakpoint name.');
    }
    var next = keys[indexOf(key) + 1];
    return next ? between(key, next) : gte(key);
  }
  return Object.freeze({
    keys: sortedKeys,
    values: sortedValues,
    unit: unit,
    gte: gte,
    lt: lt,
    between: between,
    only: only
  });
}

/** @template {string} Name @typedef {import('./createBreakpoints').Breakpoints<Name>} Breakpoints */
/** @template {string} Name @typedef {Pick<Breakpoints<Name>, 'gte' | 'lt' | 'between' | 'only'>} ContainerQueryMethods */
/** @template {string} Name @typedef {((name: string) => ContainerQueryMethods<Name>) & ContainerQueryMethods<Name>} ContainerQueries */

/** @template {string} Name @param {Breakpoints<Name>} breakpoints @returns {ContainerQueries<Name>} */
function createContainerQueries(breakpoints) {
  /** @param {string} [name] @returns {ContainerQueryMethods<Name>} */
  function forContainer(name) {
    var prefix = name ? "@container ".concat(name) : '@container';
    return {
      gte: function gte(key) {
        return prefix + breakpoints.gte(key).slice('@media'.length);
      },
      lt: function lt(key) {
        return prefix + breakpoints.lt(key).slice('@media'.length);
      },
      between: function between(start, end) {
        return prefix + breakpoints.between(start, end).slice('@media'.length);
      },
      only: function only(key) {
        return prefix + breakpoints.only(key).slice('@media'.length);
      }
    };
  }
  return Object.assign(forContainer, forContainer());
}

var cssLength = /^\s*(?:[+-]?(?:\d+|\d*\.\d+)(?:e[+-]?\d+)?(?:px|r?em|r?ex|r?ch|r?cap|r?ic|r?lh|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|cm|mm|q|in|pc|pt)\s*$|(?:var|env|calc|min|max|clamp)\(.+\)\s*$)/i;
var isCSSLength = function isCSSLength(value) {
  return typeof value === 'string' && cssLength.test(value);
};

var resolveColorPath = function resolveColorPath2(color, path) {
  var fullPath = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
  if (!color || typeof path !== "string" || !path.includes("_") && !path.includes("actions") && !path.includes("border")) {
    return path;
  }
  var keys = parsePath(path);
  var start = fullPath ? 1 : 0;
  if (fullPath && keys[0] !== "color" && keys[0] !== "colors") {
    return path;
  }
  if (!fullPath && Object.prototype.hasOwnProperty.call(color, path)) {
    return path;
  }
  var current = color;
  var changed = false;
  for (var i = start; i < keys.length && current !== void 0 && current !== null; i++) {
    var key = keys[i];
    var exact = Object.prototype.hasOwnProperty.call(current, key);
    if (i === start + 1 && keys[start] === "border") {
      var _current$interactive, _current$key;
      if (!exact && key === "decorative" && i + 1 < keys.length) {
        keys.splice(i, 1);
        i--;
        changed = true;
        continue;
      }
      var family = key.startsWith("_") ? key.slice(1) : key;
      var state = keys[i + 1];
      var states = ["primary", "negative", "promotion"].includes(family) ? (_current$interactive = current.interactive) === null || _current$interactive === void 0 ? void 0 : _current$interactive[family] : void 0;
      if (states && (!exact || key === "primary" && state && !Object.prototype.hasOwnProperty.call((_current$key = current[key]) !== null && _current$key !== void 0 ? _current$key : {}, state)) && (!state || Object.prototype.hasOwnProperty.call(states, state))) {
        keys.splice(i, 1, "interactive", family);
        current = current.interactive;
        changed = true;
        continue;
      }
    }
    if (!exact) {
      var next = void 0;
      if (i === start && key === "actions") {
        next = "action";
      } else if (key.startsWith("_") && key !== "_" && key !== "_light" && key !== "_dark") {
        next = key.slice(1);
      }
      if (!next || !Object.prototype.hasOwnProperty.call(current, next)) {
        return path;
      }
      keys[i] = next;
      changed = true;
    }
    current = current[keys[i]];
  }
  return changed ? keys : path;
};

// Match scale-relative lookups before interpreting brackets as nested keys.
var themePath = function themePath(theme, path) {
  if (typeof path !== 'string' || Object.prototype.hasOwnProperty.call(theme, path)) {
    return path;
  }
  if (path.includes('[')) {
    var dot = path.indexOf('.');
    if (dot > 0 && dot < path.indexOf('[')) {
      var _deprecatedThemeKeys$;
      var scale = path.slice(0, dot);
      var key = path.slice(dot + 1);
      var tokens = theme[(_deprecatedThemeKeys$ = deprecatedThemeKeys[scale]) !== null && _deprecatedThemeKeys$ !== void 0 ? _deprecatedThemeKeys$ : scale];
      if (!isNullish(tokens) && Object.prototype.hasOwnProperty.call(tokens, key)) {
        return [scale, key];
      }
    }
  }
  return resolveColorPath(theme.color, path, true);
};
var isModePair = function isModePair(value) {
  return isPlainObject$1(value) && (value._dark !== undefined || value._light !== undefined);
};
var modeValue = function modeValue(pair, key) {
  return pair[key] !== undefined ? pair[key] : pair[key === '_dark' ? '_light' : '_dark'];
};

/**
 * Resolve token references in any value.
 *
 * Handles single references (`{red.600}`), cross-domain references
 * (`{color.red.600}`), inline references in strings
 * (`color-mix(in srgb, {color.red.600} 24%, transparent)`), and
 * `_dark`/`_light` mode pairs — preserving the pair structure while
 * resolving the references inside.
 *
 * When a reference resolves to a plain object with a `main` property
 * (e.g. a primitive color like `{ main: '#dd1128', lighten: { ... } }`),
 * the `main` value is extracted automatically so that string references
 * always resolve to a scalar.
 *
 * @param {any} value - Value that may contain token references like {red.600}
 * @param {Object} allTokens - Complete token object for reference resolution
 * @param {string} [currentDomain=''] - Current domain being processed (e.g., 'color', 'space')
 * @param {WeakMap<object, string>} [mainReferences] - Direct main targets keyed by resolved parent.
 * @returns {any} - Value with resolved references
 */
function resolveTokenReferences(value, allTokens) {
  var currentDomain = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  var mainReferences = arguments.length > 3 ? arguments[3] : undefined;
  var globalTheme = allTokens;

  // Recursive resolution function
  var resolveValue = function resolveValue(value) {
    var visited = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Set();
    var domain = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : currentDomain;
    var mainOwner = arguments.length > 3 ? arguments[3] : undefined;
    if (typeof value === 'string' && /^\{[^{}]+\}$/.test(value)) {
      var tokenPath = value.slice(1, -1);
      var domainTheme = allTokens[domain];
      var visitKey = domain + ':' + tokenPath;
      if (visited.has(visitKey)) {
        return value;
      }
      visited.add(visitKey);
      // Nested shorthand references belong to the target scale, not the caller.
      var targetDomain = domain;

      // Local keys take precedence over global namespaces, including literal dotted keys.
      var localPath = domain === 'color' ? resolveColorPath(domainTheme, tokenPath) : tokenPath;
      var resolvedValue = get(domainTheme, localPath);
      var local = resolvedValue !== undefined;
      var path = tokenPath;
      if (!local && Object.prototype.hasOwnProperty.call(globalTheme, tokenPath)) {
        resolvedValue = globalTheme[tokenPath];
        targetDomain = tokenPath;
      } else if (!local) {
        var globalPath = themePath(globalTheme, tokenPath);
        var parts = Array.isArray(globalPath) ? globalPath : parsePath(tokenPath);
        if (Object.prototype.hasOwnProperty.call(deprecatedThemeKeys, parts[0])) {
          parts[0] = deprecatedThemeKeys[parts[0]];
        }
        resolvedValue = get(globalTheme, parts);
        targetDomain = parts[0];
        if (mainOwner && mainReferences) {
          path = cssTokenPath(globalTheme, parts);
        }
      }
      if (resolvedValue !== undefined) {
        var finalValue = resolveValue(resolvedValue, visited, targetDomain);

        // If the reference resolved to a primitive color object with a `main` default value
        // (e.g. {red.600} → { main: '#dd1128', L80: '#e02439', ... }), extract the main
        // value so that string references always resolve to a scalar color string.
        if (isPlainObject$1(finalValue) && finalValue.main !== undefined) {
          finalValue = finalValue.main;
        }
        if (mainOwner && mainReferences && finalValue !== undefined && finalValue !== value) {
          mainReferences.set(mainOwner, local ? "".concat(domain, ".").concat(cssTokenPath(domainTheme, localPath)) : path);
        }

        // Remove from visited only after complete resolution
        visited["delete"](visitKey);
        return finalValue;
      }

      // Remove from visited if resolution failed
      visited["delete"](visitKey);
      return value;
    }

    // Replace only the matched occurrence, leaving double braces such as {{foo}} intact.
    if (typeof value === 'string' && value.includes('{')) {
      var dark;
      var light = '';
      var offset = 0;
      var _iterator = _createForOfIteratorHelper$1(value.matchAll(/(?<!\{)\{[^{}]+\}(?!\})/g)),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var match = _step.value;
          var token = resolveValue(match[0], visited, domain);
          var literal = value.slice(offset, match.index);
          if (isModePair(token)) {
            var _dark;
            dark = ((_dark = dark) !== null && _dark !== void 0 ? _dark : light) + literal + modeValue(token, '_dark');
            light += literal + modeValue(token, '_light');
          } else {
            var part = literal + token;
            light += part;
            if (dark !== undefined) {
              dark += part;
            }
          }
          offset = match.index + match[0].length;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var tail = value.slice(offset);
      return dark === undefined ? light + tail : {
        _light: light + tail,
        _dark: dark + tail
      };
    }
    if (isPlainObject$1(value)) {
      // Handle _dark/_light objects: resolve the token references inside them but preserve the structure
      if (value._dark !== undefined || value._light !== undefined) {
        var _resolved = {};
        for (var _i = 0, _Object$entries = Object.entries(value); _i < _Object$entries.length; _i++) {
          var _Object$entries$_i = _slicedToArray$3(_Object$entries[_i], 2),
            key = _Object$entries$_i[0],
            val = _Object$entries$_i[1];
          // Resolve token references inside _dark/_light values
          var resolvedVal = resolveValue(val, visited, domain);

          // Special handling: if we're resolving a reference that returns another _dark/_light object,
          // extract the appropriate value for the current key instead of creating nested structure
          _resolved[key] = isModePair(resolvedVal) ? modeValue(resolvedVal, key) : resolvedVal;
        }
        return _resolved;
      }

      // Process other objects recursively
      var resolved = {};
      for (var _i2 = 0, _Object$entries2 = Object.entries(value); _i2 < _Object$entries2.length; _i2++) {
        var _Object$entries2$_i = _slicedToArray$3(_Object$entries2[_i2], 2),
          _key = _Object$entries2$_i[0],
          _val = _Object$entries2$_i[1];
        resolved[_key] = resolveValue(_val, visited, domain, _key === 'main' ? resolved : undefined);
      }
      return resolved;
    }
    return value;
  };
  return resolveValue(value);
}

/**
 * Resolves `_dark`/`_light` tokens in a theme based on the current color mode,
 * then attaches a `get(path, defaultValue)` helper for convenient token access.
 */
function applyColorMode(theme, colorMode) {
  function resolveTokenValue(value) {
    // Only descend into plain objects. Non-plain objects (DOM nodes, React refs,
    // class instances) may be present in the theme (e.g. `containerRef` in a
    // component's `defaultProps`) and can hold circular references, which would
    // otherwise cause infinite recursion. They are leaves and returned as-is.
    if (isPlainObject$1(value)) {
      if (value._dark !== undefined || value._light !== undefined) {
        return resolveTokenValue(modeValue(value, colorMode === 'dark' ? '_dark' : '_light'));
      }
      var resolved = {};
      for (var _i3 = 0, _Object$entries3 = Object.entries(value); _i3 < _Object$entries3.length; _i3++) {
        var _Object$entries3$_i = _slicedToArray$3(_Object$entries3[_i3], 2),
          key = _Object$entries3$_i[0],
          val = _Object$entries3$_i[1];
        resolved[key] = resolveTokenValue(val);
      }
      return resolved;
    }
    return value;
  }
  var colorModeTheme = resolveTokenValue(theme);
  Object.defineProperty(colorModeTheme, 'get', {
    /**
     * Retrieves a value from the theme by path, automatically extracting `main`
     * from nested primitive color objects (e.g. `red.600` → `{ main: '#dd1128', ... }` → `'#dd1128'`).
     *
     * @param {string} path - Dot-separated path to the theme value (e.g. 'color.red.600', 'size.4x').
     * @param {any} [defaultValue] - Fallback value if the path is not found.
     * @returns {any} The resolved theme value.
     */
    value: function value(path, defaultValue) {
      var value = get(colorModeTheme, themePath(colorModeTheme, path), defaultValue);
      if (isPlainObject$1(value) && value.main !== undefined) {
        value = value.main;
      }
      return value;
    },
    enumerable: false
  });
  return attachDeprecatedThemeKeys(colorModeTheme);
}

/**
 * @typedef {Object} ColorModeTheme
 * @property {function(string, any=): any} get - Retrieves a value by path, extracting `main` from primitive color objects.
 */

/**
 * @typedef {Object} ResolvedTheme
 * @property {function('light'|'dark'=): ColorModeTheme} toColorMode - Returns the theme resolved for the given color mode.
 */

/**
 * Resolves all `{...}` token references in a theme object and attaches a
 * `toColorMode(colorMode)` method for resolving `_dark`/`_light` tokens on demand.
 *
 * @param {Record<string, unknown>} theme - The theme object to resolve.
 * @param {WeakMap<object, string>} [mainReferences] - Preserve direct main references for CSS generation.
 * @returns {ResolvedTheme} - A new theme object with all token references resolved.
 */
function resolveTheme(theme, mainReferences) {
  theme = normalizeThemeKeys(theme);
  var resolved = {};
  for (var _i4 = 0, _Object$keys = Object.keys(theme); _i4 < _Object$keys.length; _i4++) {
    var domain = _Object$keys[_i4];
    resolved[domain] = resolveTokenReferences(theme[domain], theme, domain, mainReferences);
  }

  // Pre-build both color-mode variants so toColorMode() is only a cache lookup.
  // Each variant uses a Proxy to delegate missing properties back to the base theme,
  // including properties added later by createTheme(), such as `cssVariables`,
  // `cssVariablePrefix`, and `rootSelector`.
  // A Proxy is used instead of a prototype link so the variant remains a plain object,
  // preserving the `isPlainObject` checks used by `get()` and styled-system.
  var proxyVariant = function proxyVariant(variant) {
    return new Proxy(variant, {
      get: function get(target, key, receiver) {
        return Reflect.has(target, key) ? Reflect.get(target, key, receiver) : resolved[key];
      }
    });
  };
  var colorModeCache = {
    light: proxyVariant(applyColorMode(resolved, 'light')),
    dark: proxyVariant(applyColorMode(resolved, 'dark'))
  };
  Object.defineProperty(resolved, 'toColorMode', {
    value: function value() {
      var colorMode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'light';
      return colorModeCache[colorMode];
    },
    enumerable: true // Must be enumerable to remain accessible in `useTheme()` after theme propagation.
  });
  return attachDeprecatedThemeKeys(resolved);
}

/**
 * Returns a CSS variable name formatted from the given name and options.
 *
 * Semantic separator strategy:
 * - Hyphens (-): Object hierarchy (color.white → color-white)
 * - Underscores (_): Within-token separators (colons, spaces, special chars)
 *
 * Examples:
 *   color: { white: { primary: '#fff' } }           → color-white-primary
 *   color: { 'white:primary': '#fff' }              → color-white_primary
 *   color: { 'light gray': '#eee' }                 → color-light_gray
 *   color: { 'blue-50': '#abc' }                    → color-blue-50 (preserved)
 *
 * @param {string} name - The name of the variable.
 * @param {object} [options] - The options object.
 * @param {string} [options.prefix=''] - The prefix to use for the variable name.
 * @param {string} [options.delimiter='-'] - The delimiter to use between the prefix and name.
 * @return {string} The CSS variable name.
 */
var toCSSVariable = function toCSSVariable(name, options) {
  var _options = _objectSpread2$4({}, options),
    _options$prefix = _options.prefix,
    prefix = _options$prefix === void 0 ? '' : _options$prefix,
    _options$delimiter = _options.delimiter,
    delimiter = _options$delimiter === void 0 ? '-' : _options$delimiter;
  var variableName = [prefix, name].filter(Boolean).join(delimiter).replace(/\\\.|\.|\s+|[^a-zA-Z0-9_-]/g, function (match) {
    if (match === '\\.') {
      return match;
    }
    return match === '.' ? delimiter : '_';
  });
  return "--".concat(variableName);
};

var normalizeStyleTheme = function normalizeStyleTheme(theme) {
  var withAliases = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  if (!theme || hasThemeAliases(theme)) {
    return theme;
  }
  var normalized = normalizeThemeKeys(theme);
  if (!withAliases) {
    return normalized;
  }
  // Only attach callback aliases to an object we own.
  return attachDeprecatedThemeKeys(normalized === theme ? _objectSpread2$2({}, theme) : normalized);
};
var normalizeStyleTheme$1 = normalizeStyleTheme;

var defaultBreakpoints = createBreakpoints();
var parseResponsiveObject = function parseResponsiveObject(breakpoints, sx, scale, raw, props, propName, current) {
  var styles = {};
  for (var key in raw) {
    if (!Object.prototype.hasOwnProperty.call(raw, key)) {
      continue;
    }
    var value = raw[key];
    if (value === null || value === undefined) {
      continue;
    }
    if ((key === '_' || Object.prototype.hasOwnProperty.call(breakpoints.values, key)) && Array.isArray(value)) {
      throw new TypeError("Responsive array values are not supported for style prop \"".concat(propName, "\". Use a breakpoint object with scalar values instead."));
    }
    if (key === '_') {
      Object.assign(styles, sx(scale, value, props, current));
    } else if (Object.prototype.hasOwnProperty.call(breakpoints.values, key)) {
      var media = breakpoints.gte(key);
      Object.assign(styles, _defineProperty$2({}, media, Object.assign({}, styles[media], sx(scale, value, props, current[media]))));
    }
  }
  return styles;
};
var parser = function parser(config) {
  var cache = {};
  var parse = function parse(props) {
    var styles = {};
    var breakpoints;
    var mediaQueries;
    var theme = normalizeStyleTheme$1(props.theme);
    var styleProps = theme === props.theme ? props : _objectSpread2$2(_objectSpread2$2({}, props), {}, {
      theme: theme
    });
    var isCacheDisabled = theme && theme.disableStyledSystemCache;
    for (var key in props) {
      if (!config[key]) {
        continue;
      }
      var sx = config[key];
      var raw = props[key];
      var scale = get(theme, sx.scale, sx.defaultScale);
      if (Array.isArray(raw)) {
        throw new TypeError("Responsive array values are not supported for style prop \"".concat(key, "\". Use a breakpoint object with scalar values instead."));
      }
      if (_typeof(raw) === 'object' && raw !== null) {
        if (!mediaQueries) {
          breakpoints = get(theme, 'breakpoints', defaultBreakpoints);
          if (!isCacheDisabled && cache.breakpoints === breakpoints && cache.media) {
            mediaQueries = cache.media;
          } else {
            mediaQueries = breakpoints.keys.map(function (name) {
              return breakpoints.gte(name);
            });
            if (!isCacheDisabled) {
              cache.breakpoints = breakpoints;
              cache.media = mediaQueries;
            }
          }
        }
        var responsiveStyles = parseResponsiveObject(breakpoints, sx, scale, raw, styleProps, key, styles);
        styles = merge(styles, responsiveStyles);
        continue;
      }
      if (raw === null) {
        continue;
      }
      Object.assign(styles, sx(scale, raw, styleProps, styles));
    }
    if (mediaQueries) {
      var mediaSet = new Set(mediaQueries);
      var orderedStyles = {};
      for (var _i = 0, _Object$keys = Object.keys(styles); _i < _Object$keys.length; _i++) {
        var _key = _Object$keys[_i];
        if (!mediaSet.has(_key)) {
          orderedStyles[_key] = styles[_key];
        }
      }
      var _iterator = _createForOfIteratorHelper(mediaSet),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var media = _step.value;
          if (Object.prototype.hasOwnProperty.call(styles, media)) {
            orderedStyles[media] = styles[media];
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      styles = orderedStyles;
    }
    return styles;
  };
  parse.config = config;
  parse.propNames = Object.keys(config);
  parse.cache = cache;
  var keys = Object.keys(config).filter(function (k) {
    return k !== 'config';
  });
  if (keys.length > 1) {
    keys.forEach(function (key) {
      parse[key] = parser(_defineProperty$2({}, key, config[key]));
    });
  }
  return parse;
};
var parser$1 = parser;

var compose = function compose() {
  var config = {};
  for (var _len = arguments.length, parsers = new Array(_len), _key = 0; _key < _len; _key++) {
    parsers[_key] = arguments[_key];
  }
  parsers.forEach(function (p) {
    if (!p || !p.config) {
      return;
    }
    Object.assign(config, p.config);
  });
  return parser$1(config);
};
var compose$1 = compose;

var getter = function getter(scale, value, options) {
  var _options$context, _options$props;
  var path = (options === null || options === void 0 ? void 0 : (_options$context = options.context) === null || _options$context === void 0 ? void 0 : _options$context.scale) === 'color' ? resolveColorPath(scale, value) : value;
  var result = get(scale, path);
  if (result === undefined) {
    return value; // fallback to value if result is undefined
  }
  if (result === null) {
    return null;
  }
  var isToken = isPlainObject$1(result);
  // Keep the original CSS value for paths that identify a group, not a token.
  if (_typeof(result) === 'object' && (!isToken || result._dark === undefined && result._light === undefined && result.main === undefined && result.value === undefined)) {
    return value;
  }
  var theme = options === null || options === void 0 ? void 0 : (_options$props = options.props) === null || _options$props === void 0 ? void 0 : _options$props.theme;

  // Priority 1: Check if `useCSSVariables` is enabled
  if (theme !== null && theme !== void 0 && theme.useCSSVariables) {
    var _options$context2;
    var cssVariablePrefix = theme === null || theme === void 0 ? void 0 : theme.cssVariablePrefix;
    var cssVariables = theme === null || theme === void 0 ? void 0 : theme.cssVariables;
    var contextScale = options === null || options === void 0 ? void 0 : (_options$context2 = options.context) === null || _options$context2 === void 0 ? void 0 : _options$context2.scale;
    var cssVariable = toCSSVariable(
    // | contextScale | value                   |
    // | ------------ | ----------------------- |
    // | color        | 'text.normal.primary'   |
    // | space        | 0                       |
    [contextScale, cssTokenPath(scale, path)].filter(Boolean).join('.'), {
      prefix: cssVariablePrefix,
      delimiter: '-'
    }); // => '--tonic-color-text-normal-primary'

    var cssVariableValue = cssVariables === null || cssVariables === void 0 ? void 0 : cssVariables[cssVariable]; // => '#578aef' or 'var(--tonic-color-gray-60-light)'

    if (cssVariableValue !== undefined) {
      var _actualValue;
      // If cssVariableValue is already a CSS variable reference, return the CSS variable directly
      if (typeof cssVariableValue === 'string' && cssVariableValue.startsWith('var(--')) {
        return "var(".concat(cssVariable, ")");
      }
      // Otherwise, replace the value with the CSS variable reference
      // For _dark/_light objects, we need to extract the actual value first
      var actualValue = result;
      if (isToken && (result._dark !== undefined || result._light !== undefined)) {
        var _result$_light;
        // In CSS Variables mode, we use the light value as reference for replacement
        actualValue = (_result$_light = result._light) !== null && _result$_light !== void 0 ? _result$_light : result._dark;
      } else if (isToken) {
        actualValue = result.value;
      }
      return String((_actualValue = actualValue) !== null && _actualValue !== void 0 ? _actualValue : '').replaceAll(cssVariableValue, "var(".concat(cssVariable, ")"));
    }
    // fallback to processing below
  }

  // Priority 2: Extract the `value` property or handle _dark/_light tokens
  //
  // Handle token objects (for non-CSS Variables mode):
  // - If either _dark or _light is defined, resolves using props.__colorMode (injected from ColorModeContext
  //   via Box wrapper), falling back to 'light' if not available.
  // - Otherwise, resolve `main` (which can reference a mode pair) or fall back to `value`.
  //
  // Example usage:
  // ```
  // <Box color="text.normal.primary" />
  // ```
  //
  // The `color` scale in the theme with color mode tokens:
  // ```js
  // {
  //   color: {
  //     text: {
  //       normal: {
  //         primary: {
  //           _dark: 'rgba(255, 255, 255, .92)',
  //           _light: 'rgba(0, 0, 0, .92)',
  //         },
  //       },
  //     },
  //   },
  // }
  // ```
  //
  // Or with the `main` property as the color-mode-neutral default and `_dark`/`_light` as overrides:
  // ```js
  // {
  //   color: {
  //     red: {
  //       600: {
  //         main: '#dd1128',  // default value — color mode is not a factor
  //         'L80': '#e02439',
  //         'D80': '#cf1025',
  //       },
  //     },
  //   },
  // }
  // ```
  //
  // Or with the `value` property as a fallback if `main` is not provided:
  // ```js
  // {
  //   color: {
  //     white: {
  //       primary: {
  //         value: 'rgba(255, 255, 255, .92)',
  //       },
  //     },
  //   },
  // }
  // ```
  // Resolver: extract the scalar value from a compatible object.
  // By this point the gate-keeper above has already confirmed at least one
  // recognized property is present, so this block will always produce a value.
  if (isToken) {
    if (result._dark === undefined && result._light === undefined) {
      if (result.main === undefined) {
        return result.value;
      }
      result = result.main;
      if (!isPlainObject$1(result)) {
        return result;
      }
    }
    if (result._dark !== undefined || result._light !== undefined) {
      var _options$props$__colo, _options$props2;
      // Resolve color mode: props.__colorMode (from ColorModeContext) or default to 'light'
      var colorMode = (_options$props$__colo = options === null || options === void 0 ? void 0 : (_options$props2 = options.props) === null || _options$props2 === void 0 ? void 0 : _options$props2.__colorMode) !== null && _options$props$__colo !== void 0 ? _options$props$__colo : 'light';
      var preferred = colorMode === 'dark' ? result._dark : result._light;
      result = preferred === undefined ? colorMode === 'dark' ? result._light : result._dark : preferred;
    }
  }
  return result;
};
var getter$1 = getter;

var borderFields = ['Style', 'Width', 'Color'];
var outlineFields = [].concat(borderFields, ['Offset']);

// Resolve only the supported longhands, through their normal scale and transform.
var compositeStyle = function compositeStyle(fallback, config) {
  var group = fallback.group,
    properties = fallback.properties;
  var fields = group === 'outline' ? outlineFields : borderFields;
  var resolve = function resolve(scale, value, props, current) {
    var _result;
    var token = get(scale, value);
    if (!isPlainObject$1(token)) {
      return fallback(scale, value, props);
    }
    var result;
    var _iterator = _createForOfIteratorHelper(fields),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var field = _step.value;
        var raw = token[group + field];
        if (isNullish(raw)) {
          continue;
        }
        var _iterator2 = _createForOfIteratorHelper(properties),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var _result2;
            var property = _step2.value;
            // Only defaults for this rule: never overwrite an earlier explicit longhand.
            (_result2 = result) !== null && _result2 !== void 0 ? _result2 : result = {};
            if ((current === null || current === void 0 ? void 0 : current[property + field]) !== undefined) {
              continue;
            }
            var style = config[property + field];
            var fieldScale = get(props.theme, style.scale, style.defaultScale);
            Object.assign(result, style(fieldScale, raw, props));
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return (_result = result) !== null && _result !== void 0 ? _result : fallback(scale, value, props);
  };
  return Object.assign(resolve, fallback);
};

var system$2 = function system(config, options) {
  var group = options === null || options === void 0 ? void 0 : options.group;
  var styleConfig = Object.keys(_objectSpread2$2({}, config)).reduce(function (acc, key) {
    var value = config[key];
    if (typeof value === 'function') {
      acc[key] = value;
      return acc;
    }
    if (value === true) {
      // shortcut definition
      acc[key] = createStyleFunction({
        group: group,
        property: key
      });
      return acc;
    }
    acc[key] = createStyleFunction(_objectSpread2$2({
      group: group
    }, value));
    if (value.composite) {
      acc[key] = compositeStyle(acc[key], acc);
    }
    return acc;
  }, {});
  return parser$1(styleConfig);
};
var createStyleFunction = function createStyleFunction(_ref) {
  var groupProp = _ref.group,
    propertiesProp = _ref.properties,
    propertyProp = _ref.property,
    aliasProp = _ref.alias,
    scaleProp = _ref.scale,
    defaultScaleProp = _ref.defaultScale,
    _ref$transform = _ref.transform,
    transform = _ref$transform === void 0 ? getter$1 : _ref$transform;
  var properties = [].concat(_toConsumableArray(ensureArray(propertiesProp)), _toConsumableArray(ensureArray(propertyProp)));
  var context = {
    group: groupProp,
    properties: properties,
    alias: aliasProp,
    scale: scaleProp,
    defaultScale: defaultScaleProp !== null && defaultScaleProp !== void 0 ? defaultScaleProp : {}
  };

  /**
   * A utility function to transform style values based on a scale and apply them to a set of properties.
   *
   * @param {object} scale - The scale used to transform the value.
   * @param {string|number} value - The style value to be transformed.
   * @param {object} props - Additional props that may affect the transformation.
   *
   * @return {object} An object containing the transformed style properties.
   */
  var sx = function sx(scale, value, props) {
    var transformOptions = {
      context: context,
      props: props
    };
    var transformedValue = transform(scale, value, transformOptions);
    if (isNullish(transformedValue)) {
      return {};
    }
    var result = properties.reduce(function (acc, property) {
      if (_typeof(transformedValue) === 'object') {
        var _transformedValue$pro;
        // If the transformed value is an object, it may contain multiple style properties that need to be applied individually.
        // For example, `{ outline: 0 }` will be transformed into `{ outline: '2px solid transparent', outlineOffset: '2px' }`.
        acc[property] = (_transformedValue$pro = transformedValue === null || transformedValue === void 0 ? void 0 : transformedValue[property]) !== null && _transformedValue$pro !== void 0 ? _transformedValue$pro : acc[property];
      } else {
        acc[property] = transformedValue;
      }
      return acc;
    }, {});
    return result;
  };
  Object.assign(sx, _objectSpread2$2({}, context));
  return sx;
};
var system$1$1 = system$2;

var group$n = 'animation';
var config$n = {
  animation: true,
  animationDelay: true,
  animationDirection: true,
  animationDuration: true,
  animationFillMode: true,
  animationIterationCount: true,
  animationName: true,
  animationPlayState: true,
  animationTimingFunction: true
};
var animation = system$1$1(config$n, {
  group: group$n
});
var animation$1 = animation;

var hasOwnSafe = function hasOwnSafe(obj, key) {
  if (isNullish(obj)) {
    return false;
  }
  return Object.hasOwn ? Object.hasOwn(obj, key) : Object.prototype.hasOwnProperty.call(obj, key);
};

// Check if a value is a simple CSS variable
// e.g. var(--tonic-spacing-1)
var isSimpleCSSVariable = function isSimpleCSSVariable(value) {
  var re = /^var\(\s*([a-zA-Z0-9\-_]+)\s*\)$/;
  return re.test(String(value !== null && value !== void 0 ? value : '').trim());
};

// Negate the value, handling CSS variables and numeric values
var toNegativeValue = function toNegativeValue(scale, absoluteValue, options) {
  var _options$props;
  var theme = options === null || options === void 0 ? void 0 : (_options$props = options.props) === null || _options$props === void 0 ? void 0 : _options$props.theme;
  var n = getter$1(scale, absoluteValue, options);

  // Handle CSS variables for negative values
  if (theme !== null && theme !== void 0 && theme.useCSSVariables && isPlainObject$1(theme === null || theme === void 0 ? void 0 : theme.cssVariables) && isSimpleCSSVariable(n)) {
    // https://stackoverflow.com/questions/49469344/using-negative-css-custom-properties
    return "calc(0px - ".concat(n, ")");
  }

  // Handle numeric value
  if (typeof n === 'number' && Number.isFinite(n)) {
    return n * -1;
  }
  return "-".concat(n);
};
var positiveOrNegative = function positiveOrNegative(scale, value, options) {
  /**
   * Scale object
   *
   * ```js
   * {
   *   '1x': '0.25rem',
   *   '2x': 8,
   * }
   * ```
   *
   * Example
   *
   * ```jsx
   * <Box margin="1x" />
   * // => margin: 0.25rem
   * <Box margin="2x" />
   * // => margin: 8px
   * <Box margin="-1x" />
   * // => margin: -0.25rem
   * <Box margin="-2x" />
   * // => margin: -8px
   * ```
   */
  if (typeof value === 'string') {
    var absoluteValue = value.startsWith('+') || value.startsWith('-') ? value.slice(1) : value;
    var isNonNegative = !value.startsWith('-');

    // Return the result if the scale object does not contain the absolute value
    if (!hasOwnSafe(scale, absoluteValue)) {
      return getter$1(scale, value, options);
    }

    // Return the result if the value is non-negative
    if (isNonNegative) {
      return getter$1(scale, value, options);
    }
    return toNegativeValue(scale, absoluteValue, options);
  }

  /**
   * Scale object
   *
   * ```js
   * {
   *   4: '0.25rem',
   *   8: 8,
   * }
   * ```
   *
   * Example
   *
   * ```jsx
   * <Box margin={4} />
   * // => margin: 0.25rem
   * <Box margin={8} />
   * // => margin: 8px
   * <Box margin={-4} />
   * // => margin: -0.25rem
   * <Box margin={-8} />
   * // => margin: -8px
   * ```
   */
  if (typeof value === 'number' && Number.isFinite(value)) {
    var _absoluteValue = Math.abs(value);
    var _isNonNegative = !(value < 0);

    // Return the result if the scale object does not contain the absolute value
    if (!hasOwnSafe(scale, _absoluteValue)) {
      return getter$1(scale, value, options);
    }

    // Return the result if the value is non-negative
    if (_isNonNegative) {
      return getter$1(scale, value, options);
    }
    return toNegativeValue(scale, _absoluteValue, options);
  }
  return getter$1(scale, value, options);
};
var positiveOrNegativeTransform = positiveOrNegative;

var group$m = 'background';
var config$m = {
  background: {
    property: 'background',
    scale: 'color'
  },
  backgroundAttachment: {
    property: 'backgroundAttachment'
  },
  backgroundClip: {
    property: 'backgroundClip'
  },
  backgroundColor: {
    property: 'backgroundColor',
    scale: 'color'
  },
  backgroundImage: {
    property: 'backgroundImage'
  },
  backgroundPosition: {
    property: 'backgroundPosition',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  backgroundPositionX: {
    property: 'backgroundPositionX',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  backgroundPositionY: {
    property: 'backgroundPositionY',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  backgroundRepeat: {
    property: 'backgroundRepeat'
  },
  backgroundSize: {
    property: 'backgroundSize',
    scale: 'size'
  }
};
config$m.bg = _objectSpread2$2(_objectSpread2$2({}, config$m.background), {}, {
  alias: 'background'
});
config$m.bgAttachment = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundAttachment), {}, {
  alias: 'backgroundAttachment'
});
config$m.bgClip = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundClip), {}, {
  alias: 'backgroundClip'
});
config$m.bgColor = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundColor), {}, {
  alias: 'backgroundColor'
});
config$m.bgImage = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundImage), {}, {
  alias: 'backgroundImage'
});
config$m.bgPosition = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundPosition), {}, {
  alias: 'backgroundPosition'
});
config$m.bgPositionX = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundPositionX), {}, {
  alias: 'backgroundPositionX'
});
config$m.bgPositionY = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundPositionY), {}, {
  alias: 'backgroundPositionY'
});
config$m.bgRepeat = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundRepeat), {}, {
  alias: 'backgroundRepeat'
});
config$m.bgSize = _objectSpread2$2(_objectSpread2$2({}, config$m.backgroundSize), {}, {
  alias: 'backgroundSize'
});
var background$1 = system$1$1(config$m, {
  group: group$m
});
var background$1$1 = background$1;

var resolveWidth = function resolveWidth(scale, value, options) {
  // Only q lengths double as token keys. Other CSS lengths bypass both scales.
  if (value === 0 || value === '0' || isCSSLength(value) && !/q\s*$/i.test(value)) {
    return value;
  }
  var token = get(scale, value);
  if (token === undefined) {
    var _options$props$theme;
    if (value === 'none') {
      return undefined;
    }
    scale = (_options$props$theme = options.props.theme) === null || _options$props$theme === void 0 ? void 0 : _options$props$theme.size;
    token = get(scale, value);
    if (token === undefined) {
      return value;
    }
    // The CSS variable belongs to the scale that supplied the value.
    options = _objectSpread2$2(_objectSpread2$2({}, options), {}, {
      context: _objectSpread2$2(_objectSpread2$2({}, options.context), {}, {
        scale: 'size'
      })
    });
  }

  // A numeric custom property has no length unit. Resolve mode-specific numbers first.
  var width = token && _typeof(token) === 'object' ? getter$1(scale, value, {
    props: {
      __colorMode: options.props.__colorMode
    }
  }) : token;
  return Number.isFinite(width) ? "".concat(width, "px") : getter$1(scale, value, options);
};
var resolveWidth$1 = resolveWidth;

var _border = {
  /**
   * The border shorthand CSS property sets an element's border.
   * It sets the values of border-width, border-style, and border-color.
   */
  border: {
    property: 'border',
    scale: 'border',
    composite: true
  },
  borderColor: {
    property: 'borderColor',
    scale: 'color'
  },
  borderStyle: true,
  borderWidth: {
    property: 'borderWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderTop = {
  /**
   * The border-top shorthand CSS property sets all the properties of an element's top border.
   * It sets the values of border-top-width, border-top-style and border-top-color.
   */
  borderTop: {
    property: 'borderTop',
    scale: 'border',
    composite: true
  },
  borderTopColor: {
    property: 'borderTopColor',
    scale: 'color'
  },
  borderTopStyle: true,
  borderTopWidth: {
    property: 'borderTopWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderRight = {
  /**
   * The border-right shorthand CSS property sets all the properties of an element's right border.
   * It sets the values of border-right-width, border-right-style and border-right-color.
   */
  borderRight: {
    property: 'borderRight',
    scale: 'border',
    composite: true
  },
  borderRightColor: {
    property: 'borderRightColor',
    scale: 'color'
  },
  borderRightStyle: true,
  borderRightWidth: {
    property: 'borderRightWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderBottom = {
  /**
   * The border-bottom shorthand CSS property sets an element's bottom border.
   * It sets the values of border-bottom-width, border-bottom-style and border-bottom-color.
   */
  borderBottom: {
    property: 'borderBottom',
    scale: 'border',
    composite: true
  },
  borderBottomColor: {
    property: 'borderBottomColor',
    scale: 'color'
  },
  borderBottomStyle: true,
  borderBottomWidth: {
    property: 'borderBottomWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderLeft = {
  /**
   * The border-left shorthand CSS property sets all the properties of an element's left border.
   * It sets the values of border-left-width, border-left-style and border-left-color.
   */
  borderLeft: {
    property: 'borderLeft',
    scale: 'border',
    composite: true
  },
  borderLeftColor: {
    property: 'borderLeftColor',
    scale: 'color'
  },
  borderLeftStyle: true,
  borderLeftWidth: {
    property: 'borderLeftWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderRadius = {
  /**
   * The border-radius shorthand CSS property sets the rounding of an element's corners.
   * It sets the values of border-top-left-radius, border-top-right-radius, border-bottom-right-radius, and border-bottom-left-radius.
   */
  borderRadius: {
    property: 'borderRadius',
    scale: 'radius'
  },
  borderTopLeftRadius: {
    property: 'borderTopLeftRadius',
    scale: 'radius'
  },
  borderTopRightRadius: {
    property: 'borderTopRightRadius',
    scale: 'radius'
  },
  borderBottomLeftRadius: {
    property: 'borderBottomLeftRadius',
    scale: 'radius'
  },
  borderBottomRightRadius: {
    property: 'borderBottomRightRadius',
    scale: 'radius'
  },
  borderEndEndRadius: {
    property: 'borderEndEndRadius',
    scale: 'radius'
  },
  borderEndStartRadius: {
    property: 'borderEndStartRadius',
    scale: 'radius'
  },
  borderStartEndRadius: {
    property: 'borderStartEndRadius',
    scale: 'radius'
  },
  borderStartStartRadius: {
    property: 'borderStartStartRadius',
    scale: 'radius'
  }
};
var _borderBlock = {
  /**
   * The border-block CSS property is a shorthand property for setting the individual logical block border property values in a single place in the style sheet.
   */
  borderBlock: {
    property: 'borderBlock',
    scale: 'border',
    composite: true
  },
  borderBlockColor: {
    property: 'borderBlockColor',
    scale: 'color'
  },
  borderBlockStyle: true,
  borderBlockWidth: {
    property: 'borderBlockWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  },
  borderBlockEnd: {
    property: 'borderBlockEnd',
    scale: 'border',
    composite: true
  },
  borderBlockEndColor: {
    property: 'borderBlockEndColor',
    scale: 'color'
  },
  borderBlockEndStyle: true,
  borderBlockEndWidth: {
    property: 'borderBlockEndWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  },
  borderBlockStart: {
    property: 'borderBlockStart',
    scale: 'border',
    composite: true
  },
  borderBlockStartColor: {
    property: 'borderBlockStartColor',
    scale: 'color'
  },
  borderBlockStartStyle: true,
  borderBlockStartWidth: {
    property: 'borderBlockStartWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var _borderImage = {
  /**
   * The border-image shorthand CSS property draws an image around a given element. It replaces the element's regular border.
   */
  borderImage: true,
  borderImageOutset: {
    property: 'borderImageOutset',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  borderImageRepeat: true,
  borderImageSlice: {
    property: 'borderImageSlice',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  borderImageSource: true,
  borderImageWidth: {
    property: 'borderImageWidth',
    scale: 'size'
  }
};
var _borderInline = {
  /**
   * The border-inline CSS property is a shorthand property for setting the individual logical inline border property values in a single place in the style sheet.
   */
  borderInline: {
    property: 'borderInline',
    scale: 'border',
    composite: true
  },
  borderInlineColor: {
    property: 'borderInlineColor',
    scale: 'color'
  },
  borderInlineStyle: true,
  borderInlineWidth: {
    property: 'borderInlineWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  },
  borderInlineEnd: {
    property: 'borderInlineEnd',
    scale: 'border',
    composite: true
  },
  borderInlineEndColor: {
    property: 'borderInlineEndColor',
    scale: 'color'
  },
  borderInlineEndStyle: true,
  borderInlineEndWidth: {
    property: 'borderInlineEndWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  },
  borderInlineStart: {
    property: 'borderInlineStart',
    scale: 'border',
    composite: true
  },
  borderInlineStartColor: {
    property: 'borderInlineStartColor',
    scale: 'color'
  },
  borderInlineStartStyle: true,
  borderInlineStartWidth: {
    property: 'borderInlineStartWidth',
    scale: 'borderWidth',
    transform: resolveWidth$1
  }
};
var group$l = 'border';
var config$l = _objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2(_objectSpread2$2({}, _border), _borderTop), _borderRight), _borderBottom), _borderLeft), _borderRadius), _borderBlock), _borderImage), _borderInline), {}, {
  borderCollapse: true,
  borderSpacing: {
    property: 'borderSpacing',
    scale: 'size'
  },
  borderX: {
    properties: ['borderLeft', 'borderRight'],
    scale: 'border',
    composite: true
  },
  borderY: {
    properties: ['borderTop', 'borderBottom'],
    scale: 'border',
    composite: true
  }
});
var border$2 = system$1$1(config$l, {
  group: group$l
});
var border$1$1 = border$2;

var group$k = 'color';
var config$k = {
  color: {
    property: 'color',
    scale: 'color'
  },
  colorScheme: true
};
var color$2 = system$1$1(config$k, {
  group: group$k
});
var color$1$1 = color$2;

var group$j = 'containment';
var config$j = {
  contain: true,
  containIntrinsicSize: {
    property: 'containIntrinsicSize',
    scale: 'size'
  },
  contentVisibility: true
};
var containment = system$1$1(config$j, {
  group: group$j
});
var containment$1 = containment;

var group$i = 'effect';
var config$i = {
  backdropFilter: true,
  backgroundBlendMode: true,
  boxShadow: {
    property: 'boxShadow',
    scale: 'shadow'
  },
  filter: true,
  mixBlendMode: true,
  opacity: true
};
var effect = system$1$1(config$i, {
  group: group$i
});
var effect$1 = effect;

var group$h = 'flexbox';
var config$h = {
  alignItems: true,
  alignContent: true,
  justifyItems: true,
  justifyContent: true,
  flexWrap: true,
  flexDirection: true,
  flex: true,
  flexGrow: true,
  flexShrink: true,
  flexBasis: {
    property: 'flexBasis',
    scale: 'size'
  },
  justifySelf: true,
  alignSelf: true,
  order: true
};
var flexbox = system$1$1(config$h, {
  group: group$h
});
var flexbox$1 = flexbox;

var group$g = 'gap';
var config$g = {
  gap: {
    property: 'gap',
    scale: 'size'
  },
  columnGap: {
    property: 'columnGap',
    scale: 'size'
  },
  rowGap: {
    property: 'rowGap',
    scale: 'size'
  }
};
var gap = system$1$1(config$g, {
  group: group$g
});
var gap$1 = gap;

var group$f = 'grid';
var config$f = {
  gridArea: true,
  gridAutoColumns: true,
  gridAutoFlow: true,
  gridAutoRows: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnStart: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowStart: true,
  gridTemplate: true,
  gridTemplateAreas: true,
  gridTemplateColumns: true,
  gridTemplateRows: true,
  // Legacy CSS aliases. Keep them in the same cascade group as the modern gap props.
  gridGap: {
    group: 'gap',
    property: 'gridGap',
    scale: 'size'
  },
  gridColumnGap: {
    group: 'gap',
    property: 'gridColumnGap',
    scale: 'size'
  },
  gridRowGap: {
    group: 'gap',
    property: 'gridRowGap',
    scale: 'size'
  }
};
var grid = system$1$1(config$f, {
  group: group$f
});
var grid$1 = grid;

var group$e = 'image';
var config$e = {
  imageOrientation: true,
  imageRendering: true
};
var image = system$1$1(config$e, {
  group: group$e
});
var image$1 = image;

var group$d = 'interactivity';
var config$d = {
  appearance: true,
  caretColor: {
    property: 'caretColor',
    scale: 'color'
  },
  cursor: true,
  pointerEvents: true,
  resize: true,
  userSelect: true
};
var interactivity = system$1$1(config$d, {
  group: group$d
});
var interactivity$1 = interactivity;

var group$c = 'layout';
var config$c = {
  width: {
    property: 'width',
    scale: 'size'
  },
  height: {
    property: 'height',
    scale: 'size'
  },
  minWidth: {
    property: 'minWidth',
    scale: 'size'
  },
  minHeight: {
    property: 'minHeight',
    scale: 'size'
  },
  maxWidth: {
    property: 'maxWidth',
    scale: 'size'
  },
  maxHeight: {
    property: 'maxHeight',
    scale: 'size'
  },
  blockSize: {
    property: 'blockSize',
    scale: 'size'
  },
  inlineSize: {
    property: 'inlineSize',
    scale: 'size'
  },
  minBlockSize: {
    property: 'minBlockSize',
    scale: 'size'
  },
  minInlineSize: {
    property: 'minInlineSize',
    scale: 'size'
  },
  maxBlockSize: {
    property: 'maxBlockSize',
    scale: 'size'
  },
  maxInlineSize: {
    property: 'maxInlineSize',
    scale: 'size'
  },
  overflow: true,
  overflowX: true,
  overflowY: true,
  display: true,
  verticalAlign: true,
  aspectRatio: true,
  boxSizing: true,
  "float": true,
  objectFit: true,
  objectPosition: true,
  visibility: true
};
config$c.w = _objectSpread2$2(_objectSpread2$2({}, config$c.width), {}, {
  alias: 'width'
});
config$c.h = _objectSpread2$2(_objectSpread2$2({}, config$c.height), {}, {
  alias: 'height'
});
var layout = system$1$1(config$c, {
  group: group$c
});
var layout$1 = layout;

var group$b = 'list-style';
var config$b = {
  listStyleImage: true,
  listStylePosition: true,
  listStyleType: true
};
var listStyle = system$1$1(config$b, {
  group: group$b
});
var listStyle$1 = listStyle;

var group$a = 'margin';
var config$a = {
  margin: {
    property: 'margin',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  marginTop: {
    property: 'marginTop',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginRight: {
    property: 'marginRight',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginBottom: {
    property: 'marginBottom',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginLeft: {
    property: 'marginLeft',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginBlock: {
    property: 'marginBlock',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginBlockStart: {
    property: 'marginBlockStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginBlockEnd: {
    property: 'marginBlockEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginInline: {
    property: 'marginInline',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginInlineStart: {
    property: 'marginInlineStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  marginInlineEnd: {
    property: 'marginInlineEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  }
};
config$a.marginX = {
  properties: ['marginLeft', 'marginRight'],
  scale: 'space',
  transform: positiveOrNegativeTransform
};
config$a.marginY = {
  properties: ['marginTop', 'marginBottom'],
  scale: 'space',
  transform: positiveOrNegativeTransform
};
config$a.m = _objectSpread2$2(_objectSpread2$2({}, config$a.margin), {}, {
  alias: 'margin'
});
config$a.mt = _objectSpread2$2(_objectSpread2$2({}, config$a.marginTop), {}, {
  alias: 'marginTop'
});
config$a.mr = _objectSpread2$2(_objectSpread2$2({}, config$a.marginRight), {}, {
  alias: 'marginRight'
});
config$a.mb = _objectSpread2$2(_objectSpread2$2({}, config$a.marginBottom), {}, {
  alias: 'marginBottom'
});
config$a.ml = _objectSpread2$2(_objectSpread2$2({}, config$a.marginLeft), {}, {
  alias: 'marginLeft'
});
config$a.mx = _objectSpread2$2(_objectSpread2$2({}, config$a.marginX), {}, {
  alias: 'marginX'
});
config$a.my = _objectSpread2$2(_objectSpread2$2({}, config$a.marginY), {}, {
  alias: 'marginY'
});
var margin = system$1$1(config$a, {
  group: group$a
});
var margin$1 = margin;

/**
 * https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Masking
 */
var group$9 = 'masking';
var config$9 = {
  clip: true,
  // deprecated: This feature is no longer recommended
  clipPath: true,
  mask: true,
  maskBorder: true,
  maskType: true,
  // The mask property is a shorthand for the following CSS properties:
  maskClip: true,
  maskComposite: true,
  maskImage: true,
  maskMode: true,
  maskOrigin: true,
  maskPosition: true,
  maskRepeat: true,
  maskSize: true,
  // The `mask-border` property is a shorthand for the following CSS properties:
  maskBorderMode: true,
  maskBorderOutset: true,
  maskBorderRepeat: true,
  maskBorderSlice: true,
  maskBorderSource: true,
  maskBorderWidth: true
};
var masking = system$1$1(config$9, {
  group: group$9
});
var masking$1 = masking;

var group$8 = 'outline';
var config$8 = {
  outline: {
    property: 'outline',
    scale: 'outline',
    composite: true
  },
  outlineColor: {
    property: 'outlineColor',
    scale: 'color'
  },
  outlineOffset: {
    property: 'outlineOffset',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  outlineWidth: {
    property: 'outlineWidth',
    scale: 'outlineWidth',
    transform: resolveWidth$1
  },
  outlineStyle: true
};
var outline$1 = system$1$1(config$8, {
  group: group$8
});
var outline$1$1 = outline$1;

var group$7 = 'padding';
var config$7 = {
  padding: {
    property: 'padding',
    scale: 'space'
  },
  paddingBlock: {
    property: 'paddingBlock',
    scale: 'space'
  },
  paddingBlockStart: {
    property: 'paddingBlockStart',
    scale: 'space'
  },
  paddingBlockEnd: {
    property: 'paddingBlockEnd',
    scale: 'space'
  },
  paddingInline: {
    property: 'paddingInline',
    scale: 'space'
  },
  paddingInlineStart: {
    property: 'paddingInlineStart',
    scale: 'space'
  },
  paddingInlineEnd: {
    property: 'paddingInlineEnd',
    scale: 'space'
  },
  paddingTop: {
    property: 'paddingTop',
    scale: 'space'
  },
  paddingRight: {
    property: 'paddingRight',
    scale: 'space'
  },
  paddingBottom: {
    property: 'paddingBottom',
    scale: 'space'
  },
  paddingLeft: {
    property: 'paddingLeft',
    scale: 'space'
  }
};
config$7.paddingX = {
  properties: ['paddingLeft', 'paddingRight'],
  scale: 'space'
};
config$7.paddingY = {
  properties: ['paddingTop', 'paddingBottom'],
  scale: 'space'
};
config$7.p = _objectSpread2$2(_objectSpread2$2({}, config$7.padding), {}, {
  alias: 'padding'
});
config$7.pt = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingTop), {}, {
  alias: 'paddingTop'
});
config$7.pr = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingRight), {}, {
  alias: 'paddingRight'
});
config$7.pb = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingBottom), {}, {
  alias: 'paddingBottom'
});
config$7.pl = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingLeft), {}, {
  alias: 'paddingLeft'
});
config$7.px = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingX), {}, {
  alias: 'paddingX'
});
config$7.py = _objectSpread2$2(_objectSpread2$2({}, config$7.paddingY), {}, {
  alias: 'paddingY'
});
var padding = system$1$1(config$7, {
  group: group$7
});
var padding$1 = padding;

var group$6 = 'position';
var config$6 = {
  inset: {
    property: 'inset',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  insetBlock: {
    property: 'insetBlock',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  insetBlockEnd: {
    property: 'insetBlockEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  insetBlockStart: {
    property: 'insetBlockStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  insetInline: {
    property: 'insetInline',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  insetInlineEnd: {
    property: 'insetInlineEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  insetInlineStart: {
    property: 'insetInlineStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  position: true,
  top: {
    property: 'top',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  right: {
    property: 'right',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  bottom: {
    property: 'bottom',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  left: {
    property: 'left',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  zIndex: {
    property: 'zIndex',
    scale: 'zIndex'
  }
};
var position = system$1$1(config$6, {
  group: group$6
});
var position$1 = position;

var group$5 = 'scroll';
var config$5 = {
  scrollBehavior: true,
  scrollMargin: {
    property: 'scrollMargin',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  scrollMarginBlock: {
    property: 'scrollMarginBlock',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  scrollMarginBlockEnd: {
    property: 'scrollMarginBlockEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginBlockStart: {
    property: 'scrollMarginBlockStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginInline: {
    property: 'scrollMarginInline',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  scrollMarginInlineEnd: {
    property: 'scrollMarginInlineEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginInlineStart: {
    property: 'scrollMarginInlineStart',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginTop: {
    property: 'scrollMarginTop',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginRight: {
    property: 'scrollMarginRight',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginBottom: {
    property: 'scrollMarginBottom',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollMarginLeft: {
    property: 'scrollMarginLeft',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  scrollPadding: {
    property: 'scrollPadding',
    scale: 'space'
  },
  scrollPaddingBlock: {
    property: 'scrollPaddingBlock',
    scale: 'space'
  },
  scrollPaddingBlockStart: {
    property: 'scrollPaddingBlockStart',
    scale: 'space'
  },
  scrollPaddingBlockEnd: {
    property: 'scrollPaddingBlockEnd',
    scale: 'space'
  },
  scrollPaddingInline: {
    property: 'scrollPaddingInline',
    scale: 'space'
  },
  scrollPaddingInlineStart: {
    property: 'scrollPaddingInlineStart',
    scale: 'space'
  },
  scrollPaddingInlineEnd: {
    property: 'scrollPaddingInlineEnd',
    scale: 'space'
  },
  scrollPaddingTop: {
    property: 'scrollPaddingTop',
    scale: 'space'
  },
  scrollPaddingRight: {
    property: 'scrollPaddingRight',
    scale: 'space'
  },
  scrollPaddingBottom: {
    property: 'scrollPaddingBottom',
    scale: 'space'
  },
  scrollPaddingLeft: {
    property: 'scrollPaddingLeft',
    scale: 'space'
  },
  scrollSnapAlign: true,
  scrollSnapStop: true,
  scrollSnapType: true
};
config$5.scrollMarginX = {
  properties: ['scrollMarginLeft', 'scrollMarginRight'],
  scale: 'space',
  transform: positiveOrNegativeTransform
};
config$5.scrollMarginY = {
  properties: ['scrollMarginTop', 'scrollMarginBottom'],
  scale: 'space',
  transform: positiveOrNegativeTransform
};
config$5.scrollPaddingX = {
  properties: ['scrollPaddingLeft', 'scrollPaddingRight'],
  scale: 'space'
};
config$5.scrollPaddingY = {
  properties: ['scrollPaddingTop', 'scrollPaddingBottom'],
  scale: 'space'
};
var scroll = system$1$1(config$5, {
  group: group$5
});
var scroll$1 = scroll;

/**
 * https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Shapes
 */
var group$4 = 'shape';
var config$4 = {
  shapeImageThreshold: true,
  shapeMargin: {
    property: 'shapeMargin',
    scale: 'space',
    transform: positiveOrNegativeTransform // multi-value
  },
  shapeOutside: true
};
var shape = system$1$1(config$4, {
  group: group$4
});
var shape$1 = shape;

var group$3 = 'text';
var config$3 = {
  textCombineUpright: true,
  textDecoration: true,
  textDecorationColor: {
    property: 'textDecorationColor',
    scale: 'color'
  },
  textDecorationLine: true,
  textDecorationStyle: true,
  textDecorationThickness: {
    property: 'textDecorationThickness',
    scale: 'size'
  },
  textOrientation: true,
  textShadow: {
    property: 'textShadow',
    scale: 'shadow'
  },
  textUnderlineOffset: {
    property: 'textUnderlineOffset',
    scale: 'space',
    transform: positiveOrNegativeTransform
  },
  writingMode: true
};
var textDecoration = system$1$1(config$3, {
  group: group$3
});
var text$1 = textDecoration;

var group$2 = 'transform';
var config$2 = {
  backfaceVisibility: true,
  perspective: true,
  perspectiveOrigin: true,
  transform: true,
  transformBox: true,
  transformOrigin: true,
  transformStyle: true
};
var transform = system$1$1(config$2, {
  group: group$2
});
var transform$1 = transform;

var group$1 = 'transition';
var config$1 = {
  transition: true,
  transitionDelay: true,
  transitionDuration: true,
  transitionProperty: true,
  transitionTimingFunction: true,
  willChange: true
};
var transition = system$1$1(config$1, {
  group: group$1
});
var transition$1 = transition;

var group = 'typography';
var config = {
  fontFamily: {
    property: 'fontFamily',
    scale: 'fontFamily'
  },
  fontSize: {
    property: 'fontSize',
    scale: 'fontSize'
  },
  fontStyle: true,
  fontWeight: {
    property: 'fontWeight',
    scale: 'fontWeight'
  },
  letterSpacing: {
    property: 'letterSpacing',
    scale: 'letterSpacing'
  },
  lineBreak: true,
  lineHeight: {
    property: 'lineHeight',
    scale: 'lineHeight'
  },
  overflowWrap: true,
  textAlign: true,
  textEmphasis: true,
  textIndent: true,
  textJustify: true,
  textOverflow: true,
  textTransform: true,
  whiteSpace: true,
  wordBreak: true,
  wordSpacing: true
};
var typography = system$1$1(config, {
  group: group
});
var typography$1 = typography;

var system = compose$1(animation$1, background$1$1, border$1$1, color$1$1, containment$1, effect$1, flexbox$1, gap$1, grid$1, image$1, interactivity$1, layout$1, listStyle$1, margin$1, masking$1, outline$1$1, padding$1, position$1, scroll$1, shape$1, text$1, transform$1, transition$1, typography$1);
var system$1 = system;

var createPseudoResolver = function createPseudoResolver(theme) {
  return function (styleProps) {
    if (isNullish(styleProps)) {
      return [];
    }

    /**
     * Pseudo-classes must be declared in a specific order, as shown below:
     *
     * ```
     * :link
     * :visited
     * :hover
     * :active
     * ```
     *
     * Each pseudo-class corresponds to an event which can only happen later in the timeline than the one before.
     * 1. A link is unvisited before it is visited.
     * 2. A link is visited before it is hovered over.
     * 3. A link is hovered over before it is in active use.
     */
    var orderList = ['_focus', '_visited', '_hover', '_focusHover', '_active', '_focusActive', '_focusSelected', '_focusWithin', '_disabled',
    // `_disabled` must be placed after above pseudo-classes
    '_enabled'];
    var orderedEntries = Object.entries(styleProps).sort(function (a, b) {
      var aIndex = orderList.indexOf(a[0]);
      var bIndex = orderList.indexOf(b[0]);
      return aIndex - bIndex;
    });
    var entries = [];
    var _iterator = _createForOfIteratorHelper(orderedEntries),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _pseudoClassSelector$;
        var _step$value = _slicedToArray$1(_step.value, 2),
          name = _step$value[0],
          valueOrFn = _step$value[1];
        var value = typeof valueOrFn === 'function' ? valueOrFn(theme) : valueOrFn;
        if (Array.isArray(value)) {
          throw new TypeError("Array values are not supported for sx property \"".concat(name, "\". Use named breakpoint maps or explicit queries instead."));
        }
        var selectorFunction = (_pseudoClassSelector$ = pseudoClassSelector[name]) !== null && _pseudoClassSelector$ !== void 0 ? _pseudoClassSelector$ : pseudoElementSelector[name];
        if (typeof selectorFunction === 'function') {
          entries = entries.concat(selectorFunction(value));
        } else {
          entries.push([name, value]);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return entries;
  };
};
var RESPONSIVE_OBJECT_BASE_KEYS = new Set(['_', 'base']);

// Rule bodies must never be mistaken for declaration-value breakpoint maps.
var isRuleKey = function isRuleKey(key) {
  return /^[@&:.[#>+~*]/.test(key);
};
var isResponsiveObjectValue = function isResponsiveObjectValue(key, value, breakpoints) {
  if (!isPlainObject$1(value) || isRuleKey(key)) {
    return false;
  }
  if (typeof system$1.config[key] === 'function') {
    // Recognized declarations containing only obsolete names still disappear,
    // rather than being emitted as invalid nested CSS.
    return true;
  }
  return Object.keys(value).some(function (name) {
    var _breakpoints$values;
    return RESPONSIVE_OBJECT_BASE_KEYS.has(name) || Object.prototype.hasOwnProperty.call((_breakpoints$values = breakpoints === null || breakpoints === void 0 ? void 0 : breakpoints.values) !== null && _breakpoints$values !== void 0 ? _breakpoints$values : {}, name);
  });
};
var createResolvedState = function createResolvedState() {
  return {
    styles: {}
  };
};
var getRule = function getRule(state, key, kind) {
  var _state$children;
  if (kind === 'explicit' && /^@(?:media|container)\b/.test(key)) {
    var _state$explicit;
    if (!((_state$explicit = state.explicit) !== null && _state$explicit !== void 0 && _state$explicit.has(key))) {
      var _state$generated, _state$explicit2;
      // An implicit rule may have appeared before other explicit rules. Its
      // first explicit occurrence belongs after those rules in author order.
      if ((_state$generated = state.generated) !== null && _state$generated !== void 0 && _state$generated.has(key) && Object.prototype.hasOwnProperty.call(state.styles, key)) {
        var previous = state.styles[key];
        delete state.styles[key];
        state.styles[key] = previous;
      }
      ((_state$explicit2 = state.explicit) !== null && _state$explicit2 !== void 0 ? _state$explicit2 : state.explicit = new Set()).add(key);
    }
  } else if (kind === 'generated') {
    var _state$generated2;
    ((_state$generated2 = state.generated) !== null && _state$generated2 !== void 0 ? _state$generated2 : state.generated = new Set()).add(key);
  }
  var child = (_state$children = state.children) === null || _state$children === void 0 ? void 0 : _state$children.get(key);
  if (!child) {
    var _state$children2;
    child = createResolvedState();
    ((_state$children2 = state.children) !== null && _state$children2 !== void 0 ? _state$children2 : state.children = new Map()).set(key, child);
    state.styles[key] = child.styles;
  }
  return child;
};
var assignDeclarations = function assignDeclarations(state, declarations) {
  for (var _i = 0, _Object$keys = Object.keys(declarations); _i < _Object$keys.length; _i++) {
    var _state$children3, _state$generated3, _state$explicit3;
    var key = _Object$keys[_i];
    state.styles[key] = declarations[key];
    (_state$children3 = state.children) === null || _state$children3 === void 0 ? void 0 : _state$children3["delete"](key);
    (_state$generated3 = state.generated) === null || _state$generated3 === void 0 ? void 0 : _state$generated3["delete"](key);
    (_state$explicit3 = state.explicit) === null || _state$explicit3 === void 0 ? void 0 : _state$explicit3["delete"](key);
  }
};

// Whole-style composition merges recursively, per declaration, into objects
// owned by the resolver rather than mutating any authored input.
var mergeResolvedSx = function mergeResolvedSx(acc, resolved) {
  for (var _i2 = 0, _Object$keys2 = Object.keys(resolved.styles); _i2 < _Object$keys2.length; _i2++) {
    var _resolved$children, _resolved$explicit, _resolved$generated;
    var key = _Object$keys2[_i2];
    var child = (_resolved$children = resolved.children) === null || _resolved$children === void 0 ? void 0 : _resolved$children.get(key);
    if (!child) {
      assignDeclarations(acc, _defineProperty$2({}, key, resolved.styles[key]));
      continue;
    }
    var isExplicit = (_resolved$explicit = resolved.explicit) === null || _resolved$explicit === void 0 ? void 0 : _resolved$explicit.has(key);
    var isGenerated = (_resolved$generated = resolved.generated) === null || _resolved$generated === void 0 ? void 0 : _resolved$generated.has(key);
    var target = getRule(acc, key, isExplicit ? 'explicit' : isGenerated ? 'generated' : 'nested');
    if (isExplicit && isGenerated) {
      var _acc$generated;
      ((_acc$generated = acc.generated) !== null && _acc$generated !== void 0 ? _acc$generated : acc.generated = new Set()).add(key);
    }
    mergeResolvedSx(target, child);
  }
  return acc;
};
var finalizeResolvedSx = function finalizeResolvedSx(state, context) {
  if (state.children) {
    var _iterator2 = _createForOfIteratorHelper(state.children),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _step2$value = _slicedToArray$1(_step2.value, 2),
          key = _step2$value[0],
          child = _step2$value[1];
        state.styles[key] = finalizeResolvedSx(child, context);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  if (!state.generated || state.generated.size < 2) {
    return state.styles;
  }
  var generated = context.mediaOrder.filter(function (key) {
    return state.generated.has(key);
  });
  var movable = new Set(generated.filter(function (key) {
    var _state$explicit4;
    return !((_state$explicit4 = state.explicit) !== null && _state$explicit4 !== void 0 && _state$explicit4.has(key));
  }));
  if (!movable.size) {
    return state.styles;
  }
  var keys = Object.keys(state.styles);
  var anchors = generated.filter(function (key) {
    var _state$explicit5;
    return (_state$explicit5 = state.explicit) === null || _state$explicit5 === void 0 ? void 0 : _state$explicit5.has(key);
  });
  if (!anchors.length) {
    // With no explicit collision, only swap generated slots.
    var ordered = generated.filter(function (key) {
      return movable.has(key);
    });
    var index = 0;
    keys = keys.map(function (key) {
      return movable.has(key) ? ordered[index++] : key;
    });
  } else {
    // Keep explicit queries fixed relative to one another while placing each
    // movable generated rule around compatible explicit breakpoint anchors.
    keys = keys.filter(function (key) {
      return !movable.has(key);
    });
    for (var _index = 0; _index < generated.length; _index++) {
      var _key = generated[_index];
      if (!movable.has(_key)) {
        continue;
      }
      var previous = generated.slice(0, _index).reverse().find(function (item) {
        return keys.includes(item);
      });
      var next = generated.slice(_index + 1).find(function (item) {
        var _state$explicit6;
        return (_state$explicit6 = state.explicit) === null || _state$explicit6 === void 0 ? void 0 : _state$explicit6.has(item);
      });
      var after = previous ? keys.indexOf(previous) + 1 : 0;
      var before = next ? keys.indexOf(next) : keys.length;
      keys.splice(after <= before && next ? before : after, 0, _key);
    }
  }
  var result = {};
  var _iterator3 = _createForOfIteratorHelper(keys),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var _key2 = _step3.value;
      result[_key2] = state.styles[_key2];
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return result;
};
var resolveDeclaration = function resolveDeclaration(key, value, styleProps, props, theme, current) {
  // Use the same aliases and token transforms as `system` (e.g. `bg` uses the color scale).
  // Pass through CSS properties with no registered transform.
  var style = system$1.config[key];
  if (typeof style !== 'function') {
    return _defineProperty$2({}, key, value);
  }
  var scale = get(theme, style.scale, style.defaultScale);
  return style(scale, value, _objectSpread2$2(_objectSpread2$2({}, styleProps), {}, {
    theme: theme,
    __colorMode: props.__colorMode
  }), current);
};
var resolveSx = function resolveSx(valueOrFn, props, theme, context) {
  var result = createResolvedState();
  if (isNullish(valueOrFn)) {
    return result;
  }
  if (typeof valueOrFn === 'function') {
    valueOrFn = valueOrFn(theme);
  }
  if (isNullish(valueOrFn)) {
    return result;
  }
  // Arrays of whole styles compose in order; arrays used as declaration values do not.
  if (Array.isArray(valueOrFn)) {
    var _iterator4 = _createForOfIteratorHelper(valueOrFn),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var item = _step4.value;
        mergeResolvedSx(result, resolveSx(item, props, theme, context));
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    return result;
  }
  var entries = createPseudoResolver(theme)(valueOrFn);
  var styleProps = Object.fromEntries(entries);
  var breakpoints = theme.breakpoints;
  var _iterator5 = _createForOfIteratorHelper(entries),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var _step5$value = _slicedToArray$1(_step5.value, 2),
        key = _step5$value[0],
        _valueOrFn = _step5$value[1];
      // Functional pseudo selectors may expand into entries whose own values
      // are callbacks, so resolve and validate those just like other props.
      var value = typeof _valueOrFn === 'function' ? _valueOrFn(theme) : _valueOrFn;
      if (Array.isArray(value)) {
        throw new TypeError("Array values are not supported for sx property \"".concat(key, "\". Use named breakpoint maps or explicit queries instead."));
      }
      if (isNullish(value)) {
        continue;
      }
      if (isResponsiveObjectValue(key, value, breakpoints)) {
        var names = Object.keys(value);
        // Resolve both base spellings before any generated query, irrespective
        // of their position within the author's map.
        var orderedNames = [].concat(_toConsumableArray(names.filter(function (name) {
          return RESPONSIVE_OBJECT_BASE_KEYS.has(name);
        })), _toConsumableArray(names.filter(function (name) {
          return !RESPONSIVE_OBJECT_BASE_KEYS.has(name);
        })));
        var _iterator6 = _createForOfIteratorHelper(orderedNames),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var _breakpoints$values2;
            var name = _step6.value;
            var isBase = RESPONSIVE_OBJECT_BASE_KEYS.has(name);
            if (!isBase && !Object.prototype.hasOwnProperty.call((_breakpoints$values2 = breakpoints === null || breakpoints === void 0 ? void 0 : breakpoints.values) !== null && _breakpoints$values2 !== void 0 ? _breakpoints$values2 : {}, name)) {
              continue;
            }
            var _item = typeof value[name] === 'function' ? value[name](theme) : value[name];
            if (isNullish(_item)) {
              continue;
            }
            if (Array.isArray(_item)) {
              throw new TypeError("Array values are not supported for sx property \"".concat(key, "\". Use named breakpoint maps or explicit queries instead."));
            }
            if (isBase) {
              assignDeclarations(result, resolveDeclaration(key, _item, styleProps, props, theme, result.styles));
              continue;
            }
            if (!context.mediaOrder) {
              context.mediaOrder = _toConsumableArray(new Set(breakpoints.keys.map(function (breakpoint) {
                return breakpoints.gte(breakpoint);
              })));
            }
            var media = breakpoints.gte(name);
            var rule = getRule(result, media, 'generated');
            assignDeclarations(rule, resolveDeclaration(key, _item, styleProps, props, theme, rule.styles));
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
        continue;
      }
      if (isPlainObject$1(value)) {
        // After breakpoint maps are handled, a plain object is a rule body
        // (e.g. `&:hover` or `@container`). Recurse with the same theme and
        // `__colorMode` so nested declarations resolve tokens in the active mode.
        //
        // This example uses the default theme with CSS variables enabled and
        // passes the current color mode as `__colorMode`.
        //
        // Given the following `sx` input:
        //
        // ```js
        // sx({
        //   '&:hover': { color: 'text.primary' },
        //   width: { _: '100%', md: '50%' },
        // })({ theme, __colorMode: colorMode });
        // ```
        //
        // The resolver produces:
        //
        // ```js
        // {
        //   '&:hover': { color: 'var(--tonic-color-text-primary)' },
        //   width: '100%',
        //   '@media (width >= 48rem)': { width: '50%' },
        // }
        // ```
        var _rule = getRule(result, key, 'explicit');
        mergeResolvedSx(_rule, resolveSx(value, props, theme, context));
        continue;
      }
      assignDeclarations(result, resolveDeclaration(key, value, styleProps, props, theme, result.styles));
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return result;
};
var sx = function sx(valueOrFn) {
  return function () {
    var props = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var theme = normalizeStyleTheme$1(props.theme || props, true);
    var context = {};
    return finalizeResolvedSx(resolveSx(valueOrFn, props, theme, context), context);
  };
};
var sx$1 = sx;

var shouldForwardProp = (function() {
  var stylePropMap = ensureArray(system$1.propNames).reduce(function(acc, val) {
    acc[val] = true;
    return acc;
  }, {});
  var omittedStylePropMap = _objectSpread2$3(_objectSpread2$3({}, stylePropMap), {}, {
    // The `as` prop is supported by Emotion
    "as": true,
    // Internal prop for color mode injection, should not be forwarded to DOM
    "__colorMode": true,
    // Internal prop for base styles at the lowest priority, should not be forwarded to DOM
    "__sx": true
  });
  return function(prop) {
    return isPropValid(prop) && !omittedStylePropMap[prop];
  };
})();
var transformCSSPseudoSelectors = function transformCSSPseudoSelectors2(props) {
  var entries = Object.entries(ensurePlainObject(props)).filter(function(_ref) {
    var _ref2 = _slicedToArray$2(_ref, 2), name = _ref2[0];
    _ref2[1];
    return Object.prototype.hasOwnProperty.call(pseudoClassSelector, name) || Object.prototype.hasOwnProperty.call(pseudoElementSelector, name);
  });
  return sx$1(Object.fromEntries(entries));
};
var transformBaseSxProp = function transformBaseSxProp2(props) {
  return sx$1(props === null || props === void 0 ? void 0 : props.__sx);
};
var transformSxProp = function transformSxProp2(props) {
  return sx$1(props === null || props === void 0 ? void 0 : props.sx);
};
var Box$1 = /* @__PURE__ */ createStyled("div", {
  shouldForwardProp,
  target: "eecupy40"
} )(
  transformBaseSxProp,
  // `__sx` — base styles, LOWEST priority
  system$1,
  // style props
  transformCSSPseudoSelectors,
  // pseudo props (unchanged)
  transformSxProp,
  "" 
);
Box$1.displayName = "Box";
var BaseBox = Box$1;

var ColorModeContext = /*#__PURE__*/__mf_13();

var Box = /*#__PURE__*/__mf_16(function (props, ref) {
  var context = __mf_25(ColorModeContext);

  // Inject __colorMode from ColorModeContext if available
  if (context !== null && context !== void 0 && context.colorMode) {
    return jsx$1(BaseBox, _objectSpread2$3(_objectSpread2$3({
      ref: ref
    }, props), {}, {
      __colorMode: context.colorMode
    }));
  }
  return jsx$1(BaseBox, _objectSpread2$3({
    ref: ref
  }, props));
});
Box.displayName = 'Box';

var EnvironmentContext = /*#__PURE__*/__mf_13();

var defaultContext = {
  getRootNode: function getRootNode() {
    return document;
  },
  getDocument: function getDocument() {
    return document;
  },
  getWindow: function getWindow() {
    return window;
  }
};
var useEnvironment = function useEnvironment() {
  var context = __mf_25(EnvironmentContext);
  // Return default context if not within EnvironmentProvider
  // This makes the hook non-strict, allowing usage outside the provider
  return context !== null && context !== void 0 ? context : defaultContext;
};
var useEnvironment$1 = useEnvironment;

const { getOwnPropertyNames, getOwnPropertySymbols } = Object;
// eslint-disable-next-line @typescript-eslint/unbound-method
const { hasOwnProperty } = Object.prototype;
/**
 * Combine two comparators into a single comparators.
 */
function combineComparators(comparatorA, comparatorB) {
    return function isEqual(a, b, state) {
        return comparatorA(a, b, state) && comparatorB(a, b, state);
    };
}
/**
 * Wrap the provided `areItemsEqual` method to manage the circular state, allowing
 * for circular references to be safely included in the comparison without creating
 * stack overflows.
 */
function createIsCircular(areItemsEqual) {
    return function isCircular(a, b, state) {
        if (!a || !b || typeof a !== 'object' || typeof b !== 'object') {
            return areItemsEqual(a, b, state);
        }
        const { cache } = state;
        const cachedA = cache.get(a);
        const cachedB = cache.get(b);
        if (cachedA && cachedB) {
            return cachedA === b && cachedB === a;
        }
        cache.set(a, b);
        cache.set(b, a);
        const result = areItemsEqual(a, b, state);
        cache.delete(a);
        cache.delete(b);
        return result;
    };
}
/**
 * Get the `@@toStringTag` of the value, if it exists.
 */
function getShortTag(value) {
    return value != null ? value[Symbol.toStringTag] : undefined;
}
/**
 * Get the properties to strictly examine, which include both own properties that are
 * not enumerable and symbol properties.
 */
function getStrictProperties(object) {
    return getOwnPropertyNames(object).concat(getOwnPropertySymbols(object));
}
/**
 * Whether the object contains the property passed as an own property.
 */
const hasOwn = 
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
Object.hasOwn || ((object, property) => hasOwnProperty.call(object, property));
/**
 * Whether the values passed are strictly equal or both NaN.
 */
function sameValueZeroEqual(a, b) {
    return a === b || (!a && !b && a !== a && b !== b);
}

const PREACT_VNODE = '__v';
const PREACT_OWNER = '__o';
const REACT_OWNER = '_owner';
const { getOwnPropertyDescriptor, keys } = Object;
/**
 * Whether the array buffers are equal in value.
 */
function areArrayBuffersEqual(a, b) {
    return a.byteLength === b.byteLength && areTypedArraysEqual(new Uint8Array(a), new Uint8Array(b));
}
/**
 * Whether the arrays are equal in value.
 */
function areArraysEqual(a, b, state) {
    let index = a.length;
    if (b.length !== index) {
        return false;
    }
    while (index-- > 0) {
        if (!state.equals(a[index], b[index], index, index, a, b, state)) {
            return false;
        }
    }
    return true;
}
/**
 * Whether the dataviews are equal in value.
 */
function areDataViewsEqual(a, b) {
    return (a.byteLength === b.byteLength
        && areTypedArraysEqual(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), new Uint8Array(b.buffer, b.byteOffset, b.byteLength)));
}
/**
 * Whether the dates passed are equal in value.
 */
function areDatesEqual(a, b) {
    return sameValueZeroEqual(a.getTime(), b.getTime());
}
/**
 * Whether the errors passed are equal in value.
 */
function areErrorsEqual(a, b) {
    return a.name === b.name && a.message === b.message && a.cause === b.cause && a.stack === b.stack;
}
/**
 * Whether the functions passed are equal in value.
 */
function areFunctionsEqual(a, b) {
    return a === b;
}
/**
 * Whether the `Map`s are equal in value.
 */
function areMapsEqual(a, b, state) {
    const size = a.size;
    if (size !== b.size) {
        return false;
    }
    if (!size) {
        return true;
    }
    const matchedIndices = new Array(size);
    const aIterable = a.entries();
    let aResult;
    let bResult;
    let index = 0;
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    while ((aResult = aIterable.next())) {
        if (aResult.done) {
            break;
        }
        const bIterable = b.entries();
        let hasMatch = false;
        let matchIndex = 0;
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        while ((bResult = bIterable.next())) {
            if (bResult.done) {
                break;
            }
            if (matchedIndices[matchIndex]) {
                matchIndex++;
                continue;
            }
            const aEntry = aResult.value;
            const bEntry = bResult.value;
            if (state.equals(aEntry[0], bEntry[0], index, matchIndex, a, b, state)
                && state.equals(aEntry[1], bEntry[1], aEntry[0], bEntry[0], a, b, state)) {
                hasMatch = matchedIndices[matchIndex] = true;
                break;
            }
            matchIndex++;
        }
        if (!hasMatch) {
            return false;
        }
        index++;
    }
    return true;
}
/**
 * Whether the numbers are equal in value.
 */
const areNumbersEqual = sameValueZeroEqual;
/**
 * Whether the objects are equal in value.
 */
function areObjectsEqual(a, b, state) {
    const properties = keys(a);
    let index = properties.length;
    if (keys(b).length !== index) {
        return false;
    }
    // Decrementing `while` showed faster results than either incrementing or
    // decrementing `for` loop and than an incrementing `while` loop. Declarative
    // methods like `some` / `every` were not used to avoid incurring the garbage
    // cost of anonymous callbacks.
    while (index-- > 0) {
        if (!isPropertyEqual(a, b, state, properties[index])) {
            return false;
        }
    }
    return true;
}
/**
 * Whether the objects are equal in value with strict property checking.
 */
function areObjectsEqualStrict(a, b, state) {
    const properties = getStrictProperties(a);
    let index = properties.length;
    if (getStrictProperties(b).length !== index) {
        return false;
    }
    let property;
    let descriptorA;
    let descriptorB;
    // Decrementing `while` showed faster results than either incrementing or
    // decrementing `for` loop and than an incrementing `while` loop. Declarative
    // methods like `some` / `every` were not used to avoid incurring the garbage
    // cost of anonymous callbacks.
    while (index-- > 0) {
        property = properties[index];
        if (!isPropertyEqual(a, b, state, property)) {
            return false;
        }
        descriptorA = getOwnPropertyDescriptor(a, property);
        descriptorB = getOwnPropertyDescriptor(b, property);
        if ((descriptorA || descriptorB)
            && (!descriptorA
                || !descriptorB
                || descriptorA.configurable !== descriptorB.configurable
                || descriptorA.enumerable !== descriptorB.enumerable
                || descriptorA.writable !== descriptorB.writable)) {
            return false;
        }
    }
    return true;
}
/**
 * Whether the primitive wrappers passed are equal in value.
 */
function arePrimitiveWrappersEqual(a, b) {
    return sameValueZeroEqual(a.valueOf(), b.valueOf());
}
/**
 * Whether the regexps passed are equal in value.
 */
function areRegExpsEqual(a, b) {
    return a.source === b.source && a.flags === b.flags;
}
/**
 * Whether the `Set`s are equal in value.
 */
function areSetsEqual(a, b, state) {
    const size = a.size;
    if (size !== b.size) {
        return false;
    }
    if (!size) {
        return true;
    }
    const matchedIndices = new Array(size);
    const aIterable = a.values();
    let aResult;
    let bResult;
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    while ((aResult = aIterable.next())) {
        if (aResult.done) {
            break;
        }
        const bIterable = b.values();
        let hasMatch = false;
        let matchIndex = 0;
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        while ((bResult = bIterable.next())) {
            if (bResult.done) {
                break;
            }
            if (!matchedIndices[matchIndex]
                && state.equals(aResult.value, bResult.value, aResult.value, bResult.value, a, b, state)) {
                hasMatch = matchedIndices[matchIndex] = true;
                break;
            }
            matchIndex++;
        }
        if (!hasMatch) {
            return false;
        }
    }
    return true;
}
/**
 * Whether the TypedArray instances are equal in value.
 */
function areTypedArraysEqual(a, b) {
    let index = a.byteLength;
    if (b.byteLength !== index || a.byteOffset !== b.byteOffset) {
        return false;
    }
    while (index-- > 0) {
        if (a[index] !== b[index]) {
            return false;
        }
    }
    return true;
}
/**
 * Whether the URL instances are equal in value.
 */
function areUrlsEqual(a, b) {
    return (a.hostname === b.hostname
        && a.pathname === b.pathname
        && a.protocol === b.protocol
        && a.port === b.port
        && a.hash === b.hash
        && a.username === b.username
        && a.password === b.password);
}
function isPropertyEqual(a, b, state, property) {
    if ((property === REACT_OWNER || property === PREACT_OWNER || property === PREACT_VNODE)
        && (a.$$typeof || b.$$typeof)) {
        return true;
    }
    return hasOwn(b, property) && state.equals(a[property], b[property], property, property, a, b, state);
}

const ARRAY_BUFFER_TAG = '[object ArrayBuffer]';
const ARGUMENTS_TAG = '[object Arguments]';
const BOOLEAN_TAG = '[object Boolean]';
const DATA_VIEW_TAG = '[object DataView]';
const DATE_TAG = '[object Date]';
const ERROR_TAG = '[object Error]';
const MAP_TAG = '[object Map]';
const NUMBER_TAG = '[object Number]';
const OBJECT_TAG = '[object Object]';
const REG_EXP_TAG = '[object RegExp]';
const SET_TAG = '[object Set]';
const STRING_TAG = '[object String]';
const TYPED_ARRAY_TAGS = {
    '[object Int8Array]': true,
    '[object Uint8Array]': true,
    '[object Uint8ClampedArray]': true,
    '[object Int16Array]': true,
    '[object Uint16Array]': true,
    '[object Int32Array]': true,
    '[object Uint32Array]': true,
    '[object Float16Array]': true,
    '[object Float32Array]': true,
    '[object Float64Array]': true,
    '[object BigInt64Array]': true,
    '[object BigUint64Array]': true,
};
const URL_TAG = '[object URL]';
// eslint-disable-next-line @typescript-eslint/unbound-method
const toString = Object.prototype.toString;
/**
 * Create a comparator method based on the type-specific equality comparators passed.
 */
function createEqualityComparator({ areArrayBuffersEqual, areArraysEqual, areDataViewsEqual, areDatesEqual, areErrorsEqual, areFunctionsEqual, areMapsEqual, areNumbersEqual, areObjectsEqual, arePrimitiveWrappersEqual, areRegExpsEqual, areSetsEqual, areTypedArraysEqual, areUrlsEqual, unknownTagComparators, }) {
    /**
     * compare the value of the two objects and return true if they are equivalent in values
     */
    return function comparator(a, b, state) {
        // If the items are strictly equal, no need to do a value comparison.
        if (a === b) {
            return true;
        }
        // If either of the items are nullish and fail the strictly equal check
        // above, then they must be unequal.
        if (a == null || b == null) {
            return false;
        }
        const type = typeof a;
        if (type !== typeof b) {
            return false;
        }
        if (type !== 'object') {
            if (type === 'number') {
                return areNumbersEqual(a, b, state);
            }
            if (type === 'function') {
                return areFunctionsEqual(a, b, state);
            }
            // If a primitive value that is not strictly equal, it must be unequal.
            return false;
        }
        const constructor = a.constructor;
        // Checks are listed in order of commonality of use-case:
        //   1. Common complex object types (plain object, array)
        //   2. Common data values (date, regexp)
        //   3. Less-common complex object types (map, set)
        //   4. Less-common data values (promise, primitive wrappers)
        // Inherently this is both subjective and assumptive, however
        // when reviewing comparable libraries in the wild this order
        // appears to be generally consistent.
        // Constructors should match, otherwise there is potential for false positives
        // between class and subclass or custom object and POJO.
        if (constructor !== b.constructor) {
            return false;
        }
        // `isPlainObject` only checks against the object's own realm. Cross-realm
        // comparisons are rare, and will be handled in the ultimate fallback, so
        // we can avoid capturing the string tag.
        if (constructor === Object) {
            return areObjectsEqual(a, b, state);
        }
        // `isArray()` works on subclasses and is cross-realm, so we can avoid capturing
        // the string tag or doing an `instanceof` check.
        if (Array.isArray(a)) {
            return areArraysEqual(a, b, state);
        }
        // Try to fast-path equality checks for other complex object types in the
        // same realm to avoid capturing the string tag. Strict equality is used
        // instead of `instanceof` because it is more performant for the common
        // use-case. If someone is subclassing a native class, it will be handled
        // with the string tag comparison.
        if (constructor === Date) {
            return areDatesEqual(a, b, state);
        }
        if (constructor === RegExp) {
            return areRegExpsEqual(a, b, state);
        }
        if (constructor === Map) {
            return areMapsEqual(a, b, state);
        }
        if (constructor === Set) {
            return areSetsEqual(a, b, state);
        }
        // Since this is a custom object, capture the string tag to determing its type.
        // This is reasonably performant in modern environments like v8 and SpiderMonkey.
        const tag = toString.call(a);
        if (tag === DATE_TAG) {
            return areDatesEqual(a, b, state);
        }
        // For RegExp, the properties are not enumerable, and therefore will give false positives if
        // tested like a standard object.
        if (tag === REG_EXP_TAG) {
            return areRegExpsEqual(a, b, state);
        }
        if (tag === MAP_TAG) {
            return areMapsEqual(a, b, state);
        }
        if (tag === SET_TAG) {
            return areSetsEqual(a, b, state);
        }
        if (tag === OBJECT_TAG) {
            // The exception for value comparison is custom `Promise`-like class instances. These should
            // be treated the same as standard `Promise` objects, which means strict equality, and if
            // it reaches this point then that strict equality comparison has already failed.
            return typeof a.then !== 'function' && typeof b.then !== 'function' && areObjectsEqual(a, b, state);
        }
        // If a URL tag, it should be tested explicitly. Like RegExp, the properties are not
        // enumerable, and therefore will give false positives if tested like a standard object.
        if (tag === URL_TAG) {
            return areUrlsEqual(a, b, state);
        }
        // If an error tag, it should be tested explicitly. Like RegExp, the properties are not
        // enumerable, and therefore will give false positives if tested like a standard object.
        if (tag === ERROR_TAG) {
            return areErrorsEqual(a, b, state);
        }
        // If an arguments tag, it should be treated as a standard object.
        if (tag === ARGUMENTS_TAG) {
            return areObjectsEqual(a, b, state);
        }
        if (TYPED_ARRAY_TAGS[tag]) {
            return areTypedArraysEqual(a, b, state);
        }
        if (tag === ARRAY_BUFFER_TAG) {
            return areArrayBuffersEqual(a, b, state);
        }
        if (tag === DATA_VIEW_TAG) {
            return areDataViewsEqual(a, b, state);
        }
        // As the penultimate fallback, check if the values passed are primitive wrappers. This
        // is very rare in modern JS, which is why it is deprioritized compared to all other object
        // types.
        if (tag === BOOLEAN_TAG || tag === NUMBER_TAG || tag === STRING_TAG) {
            return arePrimitiveWrappersEqual(a, b, state);
        }
        if (unknownTagComparators) {
            let unknownTagComparator = unknownTagComparators[tag];
            if (!unknownTagComparator) {
                const shortTag = getShortTag(a);
                if (shortTag) {
                    unknownTagComparator = unknownTagComparators[shortTag];
                }
            }
            // If the custom config has an unknown tag comparator that matches the captured tag or the
            // @@toStringTag, it is the source of truth for whether the values are equal.
            if (unknownTagComparator) {
                return unknownTagComparator(a, b, state);
            }
        }
        // If not matching any tags that require a specific type of comparison, then we hard-code false because
        // the only thing remaining is strict equality, which has already been compared. This is for a few reasons:
        //   - Certain types that cannot be introspected (e.g., `WeakMap`). For these types, this is the only
        //     comparison that can be made.
        //   - For types that can be introspected, but rarely have requirements to be compared
        //     (`ArrayBuffer`, `DataView`, etc.), the cost is avoided to prioritize the common
        //     use-cases (may be included in a future release, if requested enough).
        //   - For types that can be introspected but do not have an objective definition of what
        //     equality is (`Error`, etc.), the subjective decision is to be conservative and strictly compare.
        // In all cases, these decisions should be reevaluated based on changes to the language and
        // common development practices.
        return false;
    };
}
/**
 * Create the configuration object used for building comparators.
 */
function createEqualityComparatorConfig({ circular, createCustomConfig, strict, }) {
    let config = {
        areArrayBuffersEqual,
        areArraysEqual: strict ? areObjectsEqualStrict : areArraysEqual,
        areDataViewsEqual,
        areDatesEqual: areDatesEqual,
        areErrorsEqual: areErrorsEqual,
        areFunctionsEqual: areFunctionsEqual,
        areMapsEqual: strict ? combineComparators(areMapsEqual, areObjectsEqualStrict) : areMapsEqual,
        areNumbersEqual: areNumbersEqual,
        areObjectsEqual: strict ? areObjectsEqualStrict : areObjectsEqual,
        arePrimitiveWrappersEqual: arePrimitiveWrappersEqual,
        areRegExpsEqual: areRegExpsEqual,
        areSetsEqual: strict ? combineComparators(areSetsEqual, areObjectsEqualStrict) : areSetsEqual,
        areTypedArraysEqual: strict
            ? combineComparators(areTypedArraysEqual, areObjectsEqualStrict)
            : areTypedArraysEqual,
        areUrlsEqual: areUrlsEqual,
        unknownTagComparators: undefined,
    };
    if (createCustomConfig) {
        config = Object.assign({}, config, createCustomConfig(config));
    }
    if (circular) {
        const areArraysEqual = createIsCircular(config.areArraysEqual);
        const areMapsEqual = createIsCircular(config.areMapsEqual);
        const areObjectsEqual = createIsCircular(config.areObjectsEqual);
        const areSetsEqual = createIsCircular(config.areSetsEqual);
        config = Object.assign({}, config, {
            areArraysEqual,
            areMapsEqual,
            areObjectsEqual,
            areSetsEqual,
        });
    }
    return config;
}
/**
 * Default equality comparator pass-through, used as the standard `isEqual` creator for
 * use inside the built comparator.
 */
function createInternalEqualityComparator(compare) {
    return function (a, b, _indexOrKeyA, _indexOrKeyB, _parentA, _parentB, state) {
        return compare(a, b, state);
    };
}
/**
 * Create the `isEqual` function used by the consuming application.
 */
function createIsEqual({ circular, comparator, createState, equals, strict }) {
    if (createState) {
        return function isEqual(a, b) {
            const { cache = circular ? new WeakMap() : undefined, meta } = createState();
            return comparator(a, b, {
                cache,
                equals,
                meta,
                strict,
            });
        };
    }
    if (circular) {
        return function isEqual(a, b) {
            return comparator(a, b, {
                cache: new WeakMap(),
                equals,
                meta: undefined,
                strict,
            });
        };
    }
    const state = {
        cache: undefined,
        equals,
        meta: undefined,
        strict,
    };
    return function isEqual(a, b) {
        return comparator(a, b, state);
    };
}

/**
 * Whether the items passed are deeply-equal in value.
 */
const deepEqual = createCustomEqual();
/**
 * Whether the items passed are deeply-equal in value based on strict comparison.
 */
createCustomEqual({ strict: true });
/**
 * Whether the items passed are deeply-equal in value, including circular references.
 */
createCustomEqual({ circular: true });
/**
 * Whether the items passed are deeply-equal in value, including circular references,
 * based on strict comparison.
 */
createCustomEqual({
    circular: true,
    strict: true,
});
/**
 * Whether the items passed are shallowly-equal in value.
 */
const shallowEqual = createCustomEqual({
    createInternalComparator: () => sameValueZeroEqual,
});
/**
 * Whether the items passed are shallowly-equal in value based on strict comparison
 */
createCustomEqual({
    strict: true,
    createInternalComparator: () => sameValueZeroEqual,
});
/**
 * Whether the items passed are shallowly-equal in value, including circular references.
 */
createCustomEqual({
    circular: true,
    createInternalComparator: () => sameValueZeroEqual,
});
/**
 * Whether the items passed are shallowly-equal in value, including circular references,
 * based on strict comparison.
 */
createCustomEqual({
    circular: true,
    createInternalComparator: () => sameValueZeroEqual,
    strict: true,
});
/**
 * Create a custom equality comparison method.
 *
 * This can be done to create very targeted comparisons in extreme hot-path scenarios
 * where the standard methods are not performant enough, but can also be used to provide
 * support for legacy environments that do not support expected features like
 * `RegExp.prototype.flags` out of the box.
 */
function createCustomEqual(options = {}) {
    const { circular = false, createInternalComparator: createCustomInternalComparator, createState, strict = false, } = options;
    const config = createEqualityComparatorConfig(options);
    const comparator = createEqualityComparator(config);
    const equals = createCustomInternalComparator
        ? createCustomInternalComparator(comparator)
        : createInternalEqualityComparator(comparator);
    return createIsEqual({ circular, comparator, createState, equals, strict });
}

/**
 * Consistent reference for no options passed, to avoid garbage.
 */
var DEFAULT_OPTIONS = {};
/**
 * Stringifier that handles circular values.
 */
function stringify(value, _a) {
    var _b = _a === void 0 ? DEFAULT_OPTIONS : _a, indent = _b.indent, replacer = _b.replacer, circularReplacer = _b.circularReplacer, stable = _b.stable, stabilizer = _b.stabilizer;
    var cache = [];
    var keys = [];
    var getStableSorter = stable && stabilizer
        ? function (object) {
            var options = {
                get: function (key) { return object[key]; },
            };
            return function (a, b) {
                return stabilizer({ key: a, value: object[a] }, { key: b, value: object[b] }, options);
            };
        }
        : undefined;
    return JSON.stringify(value, function replace(key, rawValue) {
        var value = rawValue;
        if (typeof value === 'object' && value !== null) {
            if (cache.length) {
                var thisCutoff = cache.indexOf(this) + 1;
                if (thisCutoff === 0) {
                    cache[cache.length] = this;
                }
                else {
                    cache.splice(thisCutoff);
                    keys.splice(thisCutoff);
                }
                keys[keys.length] = key;
                var valueCutoff = cache.indexOf(value) + 1;
                if (valueCutoff > 0) {
                    var referenceKey = keys.slice(0, valueCutoff).join('.') || '.';
                    return circularReplacer
                        ? circularReplacer.call(this, key, value, referenceKey)
                        : '[ref=' + referenceKey + ']';
                }
            }
            else {
                cache[0] = value;
                keys[0] = key;
            }
            if (stable && !Array.isArray(value)) {
                value = Object.keys(value)
                    .sort(getStableSorter === null || getStableSorter === void 0 ? void 0 : getStableSorter(value))
                    .reduce(function (sorted, key) {
                    sorted[key] = value[key];
                    return sorted;
                }, {});
            }
        }
        return replacer ? replacer.call(this, key, value) : value;
    }, indent);
}

class CacheEventEmitter {
    constructor(cache) {
        /**
         * The list of [l]isteners for the given [t]ype.
         */
        this.l = {};
        this.c = cache;
    }
    /**
     * Method to [a]dd a listener for the given cache change event.
     */
    a(type, listener) {
        const listeners = this.l[type];
        if (!listeners) {
            this.l[type] = new Set([listener]);
        }
        else if (!listeners.has(listener)) {
            listeners.add(listener);
        }
    }
    /**
     * Method to [n]otify all listeners for the given cache change event.
     */
    n(type, node, reason) {
        const listeners = this.l[type];
        if (!listeners) {
            return;
        }
        listeners.forEach((listener) => {
            listener({
                cache: this.c,
                key: node.k,
                reason,
                value: node.v,
                type,
            });
        });
    }
    /**
     * Method to [r]emove a listener for the given cache change event.
     */
    r(type, listener) {
        const listeners = this.l[type];
        if (!listeners) {
            return;
        }
        listeners.delete(listener);
        if (!listeners.size) {
            this.l[type] = undefined;
        }
    }
}

/**
 * Create a method that takes the first N number of items from the array (faster than slice).
 */
function getMaxArgsTransformKey(maxArgs) {
    if (maxArgs === 1) {
        return (args) => (maxArgs >= args.length ? args : [args[0]]);
    }
    if (maxArgs === 2) {
        return (args) => (maxArgs >= args.length ? args : [args[0], args[1]]);
    }
    return (args) => {
        if (maxArgs >= args.length) {
            return args;
        }
        const clone = new Array(maxArgs);
        for (let index = 0; index < maxArgs; ++index) {
            clone[index] = args[index];
        }
        return clone;
    };
}

/**
 * Default replacer used when stringifying to ensure values that would normally be
 * ignored are respected.
 */
function replacer(_key, value) {
    const type = typeof value;
    return type === 'function' || type === 'symbol' ? value.toString() : value;
}
/**
 * Default serializer used when `serialize` option set to `true`.
 */
function transformKeySerialized(args) {
    return [stringify(args, { replacer })];
}
/**
 * Determines whether the serialized keys are equal to one another.
 */
function isSerializedKeyEqual(prevKey, nextKey) {
    return prevKey[0] === nextKey[0];
}

/**
 * Whether the value passed is a memoized function via `micro-memoize`.
 */
function isMemoized(fn) {
    return typeof fn === 'function' && fn.isMemoized;
}
/**
 * Determine whether the value passed is a numeric value for usage in common contexts.
 * This is a positive, finite integer.
 */
function isNumericValueValid(value) {
    return typeof value === 'number' && value >= 0 && Number.isFinite(value);
}

class Cache {
    constructor(options) {
        /**
         * The current [c]ount of entries in the cache.
         */
        this.c = 0;
        const { async, maxSize } = options;
        this.e = getIsKeyEqual(options);
        this.k = getTransformKey(options);
        this.p = typeof async === 'boolean' && async;
        this.s = isNumericValueValid(maxSize) ? maxSize : 1;
    }
    /**
     * The size of the populated cache.
     */
    get size() {
        return this.c;
    }
    /**
     * The [key, value] pairs for the existing entries in cache.
     */
    get snapshot() {
        const entries = [];
        const keys = [];
        const values = [];
        let node = this.h;
        let size = 0;
        while (node != null) {
            keys.push(node.k);
            values.push(node.v);
            entries.push([node.k, node.v]);
            ++size;
            node = node.n;
        }
        return { entries, keys, size, values };
    }
    /**
     * Clear the cache.
     */
    clear(reason = 'explicit clear') {
        if (!this.h) {
            return;
        }
        const emitter = this.o;
        let nodes;
        if (emitter) {
            nodes = [];
            let node = this.h;
            while (node != null) {
                nodes.push(node);
                node = node.n;
            }
        }
        this.h = this.t = undefined;
        this.c = 0;
        if (emitter && nodes) {
            for (let index = 0; index < nodes.length; ++index) {
                emitter.n('delete', nodes[index], reason);
            }
        }
    }
    /**
     * Delete the entry for the key based on the given `args` in cache.
     */
    delete(args, reason = 'explicit delete') {
        const node = this.g(this.k ? this.k(args) : args);
        if (node) {
            this.d(node, reason);
            return true;
        }
        return false;
    }
    /**
     * Get the value in cache based on the given `args`.
     */
    get(args, reason = 'explicit get') {
        const node = this.g(this.k ? this.k(args) : args);
        if (node) {
            if (node !== this.h) {
                this.u(node, reason, true);
            }
            else if (this.o) {
                this.o.n('hit', node, reason);
            }
            return node.v;
        }
    }
    /**
     * Determine whether the given `args` have a related entry in the cache.
     */
    has(args) {
        return !!this.g(this.k ? this.k(args) : args);
    }
    /**
     * Remove the given `listener` for the given `type` of cache event.
     */
    off(type, listener) {
        this.o && this.o.r(type, listener);
    }
    /**
     * Add the given `listener` for the given `type` of cache event.
     */
    on(type, listener) {
        if (!this.o) {
            this.o = new CacheEventEmitter(this);
        }
        this.o.a(type, listener);
    }
    /**
     * Add or update the cache entry for the given `key`.
     */
    set(key, value, reason = 'explicit set') {
        const normalizedKey = this.k ? this.k(key) : key;
        let node = this.g(normalizedKey);
        if (node) {
            const prevValue = node.v;
            node.v = value;
            if (this.p && value !== prevValue) {
                node.v = this.w(node);
            }
            node !== this.h && this.u(node, reason, false);
        }
        else {
            node = this.n(normalizedKey, value);
        }
    }
    /**
     * Method to [d]elete the given `node` from the cache.
     */
    d(node, reason) {
        const next = node.n;
        const prev = node.p;
        if (next) {
            next.p = prev;
        }
        else {
            this.t = prev;
        }
        if (prev) {
            prev.n = next;
        }
        else {
            this.h = next;
        }
        --this.c;
        node.r = true;
        this.o && this.o.n('delete', node, reason);
    }
    /**
     * Method to [g]et an existing node from cache based on the given `key`.
     */
    g(key) {
        let node = this.h;
        if (!node || node.r) {
            return;
        }
        if (this.e(node.k, key)) {
            return node;
        }
        if (this.h === this.t) {
            return;
        }
        node = node.n;
        while (node) {
            if (node.r) {
                return;
            }
            if (this.e(node.k, key)) {
                return node;
            }
            node = node.n;
        }
    }
    /**
     * Method to create a new [n]ode and set it at the head of the linked list.
     */
    n(key, value, reason) {
        const prevHead = this.h;
        const prevTail = this.t;
        const node = { k: key, n: prevHead, p: undefined, v: value };
        if (this.p) {
            node.v = this.w(node);
        }
        this.h = node;
        if (prevHead) {
            prevHead.p = node;
        }
        else {
            this.t = node;
        }
        if (++this.c > this.s && prevTail) {
            this.d(prevTail, 'evicted');
        }
        this.o && this.o.n('add', node, reason);
        return node;
    }
    /**
     * Method to [u]date the location of the given `node` in cache.
     */
    u(node, reason, hit) {
        const next = node.n;
        const prev = node.p;
        if (next) {
            next.p = prev;
        }
        if (prev) {
            prev.n = next;
        }
        if (this.h) {
            this.h.p = node;
        }
        node.n = this.h;
        node.p = undefined;
        this.h = node;
        if (node === this.t) {
            this.t = prev;
        }
        if (this.o) {
            hit && this.o.n('hit', node, reason);
            this.o.n('update', node, reason);
        }
    }
    /**
     * Method to [w]rap the promise in a handler to automatically delete the
     * entry if it rejects.
     */
    w(node) {
        const { v: value } = node;
        // If the method does not return a promise for some reason, just keep the
        // original value.
        if (value == null || typeof value.then !== 'function') {
            return value;
        }
        return value.then((value) => {
            !node.r && this.o && this.o.n('update', node, 'resolved');
            return value;
        }, (error) => {
            !node.r && this.d(node, 'rejected');
            throw error;
        });
    }
}
function getIsKeyEqual({ isKeyEqual, isKeyItemEqual, serialize, }) {
    if (typeof isKeyEqual === 'function') {
        return isKeyEqual;
    }
    if (serialize) {
        return isSerializedKeyEqual;
    }
    const isItemEqual = typeof isKeyItemEqual === 'function'
        ? isKeyItemEqual
        : isKeyItemEqual === 'deep'
            ? deepEqual
            : isKeyItemEqual === 'shallow'
                ? shallowEqual
                : Object.is;
    return function isKeyEqual(prevKey, nextKey) {
        const length = nextKey.length;
        if (prevKey.length !== length) {
            return false;
        }
        if (length === 1) {
            return isItemEqual(prevKey[0], nextKey[0], 0);
        }
        for (let index = 0; index < length; ++index) {
            if (!isItemEqual(prevKey[index], nextKey[index], index)) {
                return false;
            }
        }
        return true;
    };
}
/**
 * Get the `transformKey` option based on the options provided.
 */
function getTransformKey(options) {
    const { maxArgs, serialize, transformKey } = options;
    const transformers = [
        serialize ? (typeof serialize === 'function' ? serialize : transformKeySerialized) : undefined,
        isNumericValueValid(maxArgs) ? getMaxArgsTransformKey(maxArgs) : undefined,
        typeof transformKey === 'function' ? transformKey : undefined,
    ].filter(Boolean);
    return transformers.length
        ? transformers.reduce((f, g) => (...args) => 
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        f(g(...args)))
        : undefined;
}

class ExpirationManager {
    constructor(cache, expires) {
        /**
         * Map of [e]xpiration timeouts.
         */
        this.e = new Map();
        this.c = cache;
        if (typeof expires === 'object') {
            this.t = expires.after;
            this.p = expires.shouldPersist;
            this.r = expires.shouldRemove;
            this.u = !!expires.update;
        }
        else {
            this.t = expires;
            this.u = false;
        }
        this.c.on('add', ({ key, value }) => {
            this.a(key, value) && this.s(key, value);
        });
        if (this.u) {
            // Set up a `hit` listener if we care about updating the expiration.
            this.c.on('hit', ({ key, value }) => {
                this.a(key, value) && this.s(key, value);
            });
            if (this.c.p) {
                const onResolved = ({ key, reason, value }) => {
                    if (reason === 'resolved' && this.a(key, value)) {
                        this.s(key, value);
                        // Automatically remove the listener to avoid unnecessary work on updates after
                        // the item is resolved, as that can only ever happen once.
                        this.c.off('update', onResolved);
                    }
                };
                // If the method is also async, then when the value resolved update the expiration cache.
                this.c.on('update', onResolved);
            }
        }
        this.c.on('delete', ({ key }) => {
            this.e.has(key) && this.d(key);
        });
    }
    get size() {
        return this.e.size;
    }
    /**
     * Whether the cache expiration should be set [a]gain, generally after some cache change.
     */
    a(key, value) {
        var _a;
        return !!(this.c.g(key) && !((_a = this.p) === null || _a === void 0 ? void 0 : _a.call(this, key, value, this.c)));
    }
    /**
     * Method to [d]elete the expiration.
     */
    d(key) {
        const expiration = this.e.get(key);
        if (expiration) {
            clearTimeout(expiration);
            this.e.delete(key);
        }
    }
    /**
     * Method to [s]et the new expiration. If one is present for the given `key`, it will delete
     * the existing expiration before creating the new one.
     */
    s(key, value) {
        if (this.e.has(key)) {
            this.d(key);
        }
        const cache = this.c;
        const time = typeof this.t === 'function' ? this.t(key, value, cache) : this.t;
        if (!isNumericValueValid(time)) {
            throw new TypeError(`The expiration time must be a finite, non-negative number; received ${time}`);
        }
        const timeout = setTimeout(() => {
            this.d(key);
            const node = cache.g(key);
            if (!node) {
                return;
            }
            if (typeof this.r === 'function' && !this.r(key, node.v, time, cache)) {
                if (node !== cache.h) {
                    cache.u(node, 'expiration reset', false);
                }
                else if (cache.o) {
                    // Always notify, even if at the top of the cache.
                    cache.o.n('update', node, 'expiration reset');
                }
                this.s(key, node.v);
            }
            else {
                cache.d(node, 'expired');
            }
        }, time);
        if (typeof timeout.unref === 'function') {
            // If done in NodeJS, the timeout should have its reference removed to avoid
            // hanging timers if collected while running.
            timeout.unref();
        }
        this.e.set(key, timeout);
    }
}

const nameToProfile = new Map();
class StatsManager {
    constructor(cache, statsName) {
        /**
         * The counts for the stats [p]rofile.
         */
        this.p = { c: 0, h: 0 };
        this.c = cache;
        this.n = statsName;
        nameToProfile.set(statsName, this);
    }
    /**
     * Method to compute the [m]etrics for the profile stats.
     */
    m() {
        const { c: calls, h: hits } = this.p;
        const usage = calls ? `${((hits / calls) * 100).toFixed(4)}%` : '0.0000%';
        return { calls, hits, name: this.n, usage };
    }
    /**
     * Method to [r]eset the counts.
     */
    r() {
        this.p = { c: 0, h: 0 };
    }
    /**
     * Method to [s]tart the collection of stats for the given profile.
     */
    s() {
        const onAdd = () => {
            ++this.p.c;
        };
        const onHit = () => {
            ++this.p.c;
            ++this.p.h;
        };
        this.d = () => {
            this.c.off('add', onAdd);
            this.c.off('hit', onHit);
            this.d = undefined;
            this.p.c = this.p.h = 0;
        };
        this.c.on('add', onAdd);
        this.c.on('hit', onHit);
    }
}

const memoize = function memoize(fn, options = {}) {
    if (isMemoized(fn)) {
        return memoize(fn.fn, Object.assign({}, fn.options, options));
    }
    if (typeof fn !== 'function') {
        throw new TypeError(`Expected first parameter to be function; received ${typeof fn}`);
    }
    const cache = new Cache(options);
    const memoized = createMemoizedMethod(fn, cache, options.forceUpdate);
    const { expires, statsName } = options;
    memoized.cache = cache;
    memoized.expirationManager = expires != null ? new ExpirationManager(cache, expires) : null;
    memoized.fn = fn;
    memoized.isMemoized = true;
    memoized.options = options;
    memoized.statsManager = statsName != null ? new StatsManager(cache, statsName) : null;
    return memoized;
};
function createMemoizedMethod(fn, cache, forceUpdate) {
    const memoized = function memoized(...args) {
        const key = cache.k ? cache.k(args) : args;
        let node = cache.g(key);
        if (!node) {
            node = cache.n(key, fn.apply(this, args));
        }
        else if (node !== cache.h) {
            cache.u(node, undefined, true);
        }
        else if (cache.o) {
            cache.o.n('hit', node);
        }
        return node.v;
    };
    if (!forceUpdate) {
        return memoized;
    }
    return function wrappedMemoized(...args) {
        if (!forceUpdate(args) || !cache.has(args)) {
            return memoized.apply(this, args);
        }
        const value = fn.apply(this, args);
        cache.set(args, value, 'forced');
        return value;
    };
}

var useShallowMemo = function useShallowMemo() {
  return __mf_37(memoize(function (v) {
    return v;
  }, {
    isKeyItemEqual: 'shallow'
  })).current;
};
var useShallowMemo$1 = useShallowMemo;

function _defineProperty$1(e, r, t) {
  return (r = _toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function ownKeys$1(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2$1(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys$1(Object(t), true).forEach(function (r) {
      _defineProperty$1(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _toPrimitive$1(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$1(t) {
  var i = _toPrimitive$1(t, "string");
  return "symbol" == typeof i ? i : i + "";
}

var _excluded$6 = ["as", "children", "focusable", "size", "viewBox"];
var defaultViewBox = '0 0 16 16';

/**
 * @typedef {Object} SVGIconProps
 * @property {React.ElementType} [as='svg'] - The element type to render as.
 * @property {React.ReactNode} [children] - The icon content, typically SVG path elements.
 * @property {boolean} [focusable=false] - Whether the icon is focusable.
 * @property {string | number} [size='4x'] - The size of the icon.
 * @property {string} [viewBox='0 0 16 16'] - The SVG viewBox attribute.
 */

/**
 * @type {React.ForwardRefExoticComponent<StyleProps & React.SVGProps<SVGSVGElement> & SVGIconProps & React.RefAttributes<SVGSVGElement>>}
 */
var SVGIcon = /*#__PURE__*/__mf_16(function (_ref, ref) {
  var _ref$as = _ref.as,
    asProp = _ref$as === void 0 ? 'svg' : _ref$as,
    children = _ref.children,
    _ref$focusable = _ref.focusable,
    focusable = _ref$focusable === void 0 ? false : _ref$focusable,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? '4x' : _ref$size,
    _ref$viewBox = _ref.viewBox,
    viewBox = _ref$viewBox === void 0 ? defaultViewBox : _ref$viewBox,
    rest = _objectWithoutProperties(_ref, _excluded$6);
  var hasSVGElementAsChild = /*#__PURE__*/__mfDefaultExport.isValidElement(children) && children.type === 'svg';
  var styleProps = {
    display: 'inline-flex',
    flexShrink: 0,
    width: size,
    height: size,
    verticalAlign: 'middle'
  };
  var more = {};

  // If the root element is the default 'svg', it will set the `viewBox` attribute.
  // If a custom SVG component is passed via the `as` prop, it will inherit its `viewBox` attribute.
  if (typeof asProp === 'string' && asProp.toLowerCase() === 'svg') {
    more.viewBox = viewBox;
  }
  return jsx$1(Box, _objectSpread2$1(_objectSpread2$1(_objectSpread2$1(_objectSpread2$1(_objectSpread2$1({
    "aria-hidden": ariaAttr(true),
    as: asProp,
    fill: "currentColor",
    focusable: focusable,
    ref: ref
  }, styleProps), more), rest), hasSVGElementAsChild && children.props), {}, {
    children: hasSVGElementAsChild ? children.props.children : children
  }));
});
SVGIcon.displayName = 'SVGIcon';
var SVGIcon$1 = SVGIcon;

var createSVGIcon = function createSVGIcon(svgIcon, options) {
  var displayName = typeof options === 'string' ? options : options === null || options === void 0 ? void 0 : options.displayName;
  var Component = /*#__PURE__*/__mf_16(function (props, ref) {
    return jsx$1(SVGIcon$1, _objectSpread2$1(_objectSpread2$1({
      "data-icon": displayName,
      ref: ref
    }, props), {}, {
      children: svgIcon
    }));
  });
  Component.displayName = displayName;
  return /*#__PURE__*/__mf_19(Component);
};
var createSVGIcon$1 = createSVGIcon;

// AUTO-GENERATED FILE. DO NOT EDIT.
var TaskListOIcon = createSVGIcon$1(jsx$1("path", {
  d: "M4 8h8v1h-8v-1zM4 7h8v-1h-8v1zM4 11h8v-1h-8v1zM15 2v13c0 0.552-0.448 1-1 1v0h-12c-0.552 0-1-0.448-1-1v0-13c0-0.552 0.448-1 1-1v0h2v-1h8v1h2c0.552 0 1 0.448 1 1v0zM5 2h6v-1h-6v1zM14 2h-2v1h-8v-1h-2v13h12v-13z"
}), 'TaskListOIcon');

// AUTO-GENERATED FILE. DO NOT EDIT.
var WindowListIcon = createSVGIcon$1(jsx$1("path", {
  d: "M15 1h-14c-0.552 0.002-0.998 0.448-1 1v12c0.002 0.552 0.448 0.998 1 1h14c0.552-0.002 0.998-0.448 1-1v-12c-0.002-0.552-0.448-0.998-1-1h-0zM15 14h-14v-11h14zM13 7h-7v-1h7zM13 9h-7v-1h7zM5 7h-2v-1h2zM5 9h-2v-1h2zM13 11h-7v-1h7zM5 11h-2v-1h2z"
}), 'WindowListIcon');

/**
 * @typedef {Object} useThemeOptions
 * @property {'light' | 'dark'} [colorMode] - The color mode to use for resolving theme tokens. If not specified, uses the current color mode from ColorModeContext.
 */

/**
 * Returns the theme object with color mode tokens (_dark/_light) resolved based on the current or specified color mode.
 *
 * This hook wraps Emotion's useTheme and automatically resolves color mode-specific tokens.
 * Components using this hook will receive a theme where all _dark and _light properties are
 * resolved to their appropriate values based on the active color mode.
 *
 * Pass the provider theme type as `useTheme<typeof theme>()` for custom tokens and breakpoint names.
 *
 * @type {import('./breakpoint-types').UseTheme}
 *
 * @example
 * // Using current color mode from context
 * const theme = useTheme();
 * console.log(theme.get('color.text.primary')); // Resolved color token for current mode
 *
 * @example
 * // Specifying a color mode
 * const theme = useTheme({ colorMode: 'dark' });
 * console.log(theme.get('color.text.primary')); // Always uses _dark value
 */
var useTheme = function useTheme(options) {
  var theme = useTheme$2();
  var _ensurePlainObject = ensurePlainObject(options),
    specifiedColorMode = _ensurePlainObject.colorMode;
  var _ensurePlainObject2 = ensurePlainObject(__mf_25(ColorModeContext)),
    currentColorMode = _ensurePlainObject2.colorMode;
  return specifiedColorMode ? theme.withColorMode(specifiedColorMode) : theme.toColorMode(currentColorMode);
};
var useTheme$1 = useTheme;

var useTextStyle = function useTextStyle(_ref) {
  var size = _ref.size;
  var _useTheme = useTheme$1(),
    fontSize = _useTheme.fontSize,
    lineHeight = _useTheme.lineHeight;
  return {
    display: 'block',
    // Apply 'display: block' to ensure Text-based components behave as block-level elements
    fontSize: fontSize === null || fontSize === void 0 ? void 0 : fontSize[size],
    lineHeight: lineHeight === null || lineHeight === void 0 ? void 0 : lineHeight[size]
  };
};

var _excluded$5 = ["size"];
var Text = /*#__PURE__*/__mf_16(function (inProps, ref) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'Text'
    }),
    size = _useDefaultProps.size,
    rest = _objectWithoutProperties$1(_useDefaultProps, _excluded$5);
  var styleProps = useTextStyle({
    size: size
  });
  return jsx$1(Box, _objectSpread2$5(_objectSpread2$5({
    ref: ref
  }, styleProps), rest));
});
Text.displayName = 'Text';
var Text$1 = Text;

var _templateObject, _templateObject2, _templateObject3;
var baseAnimationDuration = 2; // in seconds
var maxArcRatio = 0.6;
keyframes(_templateObject || (_templateObject = _taggedTemplateLiteral(["\n  0% {\n    left: -40%;\n    right: 100%;\n  }\n  60% {\n    left: 100%;\n    right: -40%;\n  }\n  100% {\n    left: 100%;\n    right: -40%;\n  }\n"])));
var circularProgressRootKeyframe = keyframes(_templateObject2 || (_templateObject2 = _taggedTemplateLiteral(["\n  0% {\n    transform: rotate(0deg);\n  }\n\n  100% {\n    transform: rotate(360deg);\n  }\n"])));
var useCircularProgressRootStyle = function useCircularProgressRootStyle(_ref2) {
  var color = _ref2.color,
    size = _ref2.size,
    variant = _ref2.variant;
  var baseStyle = {
    color: color,
    display: 'inline-block',
    width: size,
    height: size
  };
  if (variant === 'determinate') {
    return _objectSpread2$5(_objectSpread2$5({}, baseStyle), {}, {
      transform: 'rotate(-90deg)',
      transition: createTransitionStyle('transform')
    });
  }
  if (variant === 'indeterminate') {
    return _objectSpread2$5(_objectSpread2$5({}, baseStyle), {}, {
      animation: "".concat(circularProgressRootKeyframe, " ").concat(baseAnimationDuration, "s linear infinite")
    });
  }
  return baseStyle;
};
var useCircularProgressSVGStyle = function useCircularProgressSVGStyle(_ref3) {
  var size = _ref3.size;
  var viewBox = "0 0 ".concat(size, " ").concat(size);
  return {
    display: 'block',
    // The following are SVG element attributes
    viewBox: viewBox
  };
};
var useCircularProgressTrackStyle = function useCircularProgressTrackStyle(_ref4) {
  var size = _ref4.size,
    thickness = _ref4.thickness,
    deprecatedTrackColor = _ref4.trackColor;
  var color = deprecatedTrackColor !== null && deprecatedTrackColor !== void 0 ? deprecatedTrackColor : 'overlay.thin';
  var radius = (size - thickness) / 2;
  var baseStyle = {
    color: color,
    // The following are SVG element attributes
    fill: 'none',
    cx: size / 2,
    cy: size / 2,
    r: radius,
    stroke: 'currentColor',
    strokeWidth: thickness
  };
  return baseStyle;
};
var useCircularProgressIndicatorStyle = function useCircularProgressIndicatorStyle(_ref5) {
  var color = _ref5.color,
    scale = _ref5.scale,
    size = _ref5.size,
    thickness = _ref5.thickness,
    variant = _ref5.variant;
  var radius = (size - thickness) / 2;
  var circumference = radius * 2 * Math.PI;
  var animationKeyframe = __mf_34(function () {
    // For size=16 and thickness=4, the calculated distance is negative at 50%.
    // If the distance is negative, use zero to prevent reverse motion.
    // Negate the value before interpolation to avoid two minus signs in the CSS.
    return keyframes(_templateObject3 || (_templateObject3 = _taggedTemplateLiteral(["\n      0% {\n        stroke-dasharray: 0, ", ";\n        stroke-dashoffset: 0;\n      }\n      50% {\n        stroke-dasharray: ", ", ", ";\n        stroke-dashoffset: ", ";\n      }\n      100% {\n        stroke-dasharray: ", ", ", ";\n        stroke-dashoffset: ", ";\n      }\n    "])), circumference, circumference * maxArcRatio, circumference, -Math.max(0, circumference * (1 - maxArcRatio) - thickness * 4), circumference * maxArcRatio, circumference, -Math.max(0, circumference - thickness * 4));
  }, [circumference, thickness]);
  var baseStyle = {
    color: color,
    // The following are SVG element attributes
    fill: 'none',
    cx: size / 2,
    cy: size / 2,
    r: radius,
    stroke: 'currentColor',
    strokeWidth: thickness
  };
  if (variant === 'determinate') {
    var percentage = 100 - scale * 100;
    var strokeDasharray = circumference.toFixed(3);
    var strokeDashoffset = (percentage / 100 * circumference).toFixed(3) + 'px';
    return _objectSpread2$5(_objectSpread2$5({}, baseStyle), {}, {
      transition: createTransitionStyle('stroke-dashoffset'),
      // The following are SVG element attributes
      strokeDasharray: strokeDasharray,
      strokeDashoffset: strokeDashoffset
    });
  }
  if (variant === 'indeterminate') {
    var animationDuration = Math.floor(baseAnimationDuration * 0.75 * 100) / 100; // in seconds

    return _objectSpread2$5(_objectSpread2$5({}, baseStyle), {}, {
      animation: "".concat(animationKeyframe, " ").concat(animationDuration, "s ease-in-out infinite"),
      // The following are SVG element attributes
      strokeLinecap: 'round'
    });
  }
  return baseStyle;
};

var _excluded$4 = ["trackColor", "aria-label", "aria-labelledby", "color", "min", "max", "size", "thickness", "value", "variant"];
var defaultSize$1 = 48;
var defaultThickness = 4;
var defaultVariant = 'indeterminate';
var CircularProgressRoot = function CircularProgressRoot(props) {
  return jsx$1(Box, _objectSpread2$5({}, props));
};
var CircularProgressSVG = function CircularProgressSVG(props) {
  return jsx$1(Box, _objectSpread2$5({
    as: "svg"
  }, props));
};
var CircularProgressTrack = function CircularProgressTrack(props) {
  return jsx$1(Box, _objectSpread2$5({
    as: "circle"
  }, props));
};
var CircularProgressIndicator = function CircularProgressIndicator(props) {
  return jsx$1(Box, _objectSpread2$5({
    as: "circle"
  }, props));
};

/**
 * @typedef {Object} CircularProgressProps
 * @property {string} [color='foreground.primary.active'] - The color of the circular progress. It supports both default and custom theme colors.
 * @property {number} [min=0] - The minimum value of the progress indicator.
 * @property {number} [max=100] - The maximum value of the progress indicator.
 * @property {number} [size=48] - The diameter of the circular progress, in pixels.
 * @property {number} [thickness=4] - The thickness of the circular progress, in pixels.
 * @property {number} [value=0] - The value of the progress indicator for the determinate variant. Value between `min` and `max`.
 * @property {'indeterminate' | 'determinate'} [variant='indeterminate'] - The variant to use.
 */

/**
 * @type {ForwardRefComponent<'div', CircularProgressProps>}
 */
var CircularProgress = /*#__PURE__*/__mf_16(function (inProps, ref) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'CircularProgress'
    }),
    trackColorProp = _useDefaultProps.trackColor,
    ariaLabel = _useDefaultProps['aria-label'],
    ariaLabelledBy = _useDefaultProps['aria-labelledby'],
    _useDefaultProps$colo = _useDefaultProps.color,
    color = _useDefaultProps$colo === void 0 ? 'foreground.primary.active' : _useDefaultProps$colo,
    _useDefaultProps$min = _useDefaultProps.min,
    min = _useDefaultProps$min === void 0 ? 0 : _useDefaultProps$min,
    _useDefaultProps$max = _useDefaultProps.max,
    max = _useDefaultProps$max === void 0 ? 100 : _useDefaultProps$max,
    _useDefaultProps$size = _useDefaultProps.size,
    size = _useDefaultProps$size === void 0 ? defaultSize$1 : _useDefaultProps$size,
    _useDefaultProps$thic = _useDefaultProps.thickness,
    thickness = _useDefaultProps$thic === void 0 ? defaultThickness : _useDefaultProps$thic,
    _useDefaultProps$valu = _useDefaultProps.value,
    value = _useDefaultProps$valu === void 0 ? 0 : _useDefaultProps$valu,
    _useDefaultProps$vari = _useDefaultProps.variant,
    variant = _useDefaultProps$vari === void 0 ? defaultVariant : _useDefaultProps$vari,
    rest = _objectWithoutProperties$1(_useDefaultProps, _excluded$4);
  {
    // deprecation warning
    "".concat(CircularProgress.displayName, ":");
    useOnceWhen$1(function () {
    }, trackColorProp !== undefined);
  }
  var clampedValue = Math.max(min, Math.min(value, max));
  var scale = (clampedValue - min) / (max - min);
  var circularProgressRootStyleProps = useCircularProgressRootStyle({
    size: size,
    variant: variant
  });
  var circularProgressSVGStyleProps = useCircularProgressSVGStyle({
    size: size
  });
  var circularProgressTrackStyleProps = useCircularProgressTrackStyle({
    size: size,
    thickness: thickness,
    trackColor: trackColorProp // deprecated
  });
  var circularProgressIndicatorStyleProps = useCircularProgressIndicatorStyle({
    color: color,
    scale: scale,
    // between 0 and 1 inclusive (0 ≤ scale ≤ 1)
    size: size,
    thickness: thickness,
    variant: variant
  });
  var circularProgressRootProps = {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    role: 'progressbar'
  };
  if (variant === 'determinate') {
    circularProgressRootProps['aria-valuemin'] = min;
    circularProgressRootProps['aria-valuemax'] = max;
    circularProgressRootProps['aria-valuenow'] = clampedValue;
  }
  return jsx$1(CircularProgressRoot, _objectSpread2$5(_objectSpread2$5(_objectSpread2$5(_objectSpread2$5({
    ref: ref
  }, circularProgressRootProps), circularProgressRootStyleProps), rest), {}, {
    children: jsxs(CircularProgressSVG, _objectSpread2$5(_objectSpread2$5({}, circularProgressSVGStyleProps), {}, {
      children: [jsx$1(CircularProgressTrack, _objectSpread2$5({}, circularProgressTrackStyleProps)), jsx$1(CircularProgressIndicator, _objectSpread2$5({}, circularProgressIndicatorStyleProps))]
    }))
  }));
});
CircularProgress.displayName = 'CircularProgress';
var CircularProgress$1 = CircularProgress;

var _excluded$3 = ["lineColor", "lineWidth", "trackColor", "trackWidth", "color", "size", "thickness"];
var defaultSize = 'md';
var mapSpinnerSizeToDiameter = function mapSpinnerSizeToDiameter(size) {
  var _sizeToDiameterMap$si;
  var sizeToDiameterMap = {
    xs: 16,
    sm: 32,
    md: 48,
    lg: 64,
    xl: 80
  };
  return (_sizeToDiameterMap$si = sizeToDiameterMap[size]) !== null && _sizeToDiameterMap$si !== void 0 ? _sizeToDiameterMap$si : sizeToDiameterMap[defaultSize];
};
var mapSpinnerSizeToThickness = function mapSpinnerSizeToThickness(size) {
  var _sizeToThicknessMap$s;
  var sizeToThicknessMap = {
    xs: 2,
    sm: 2,
    md: 4,
    lg: 4,
    xl: 4
  };
  return (_sizeToThicknessMap$s = sizeToThicknessMap[size]) !== null && _sizeToThicknessMap$s !== void 0 ? _sizeToThicknessMap$s : sizeToThicknessMap[defaultSize];
};

/**
 * @typedef {Object} SpinnerProps
 * @property {string} [color='foreground.primary.active'] - The color of the spinner. It supports both default and custom theme colors.
 * @property {'xl' | 'lg' | 'md' | 'sm' | 'xs'} [size='md'] - The size of the spinner.
 */

/**
 * @type {ForwardRefComponent<'div', SpinnerProps>}
 */
var Spinner = /*#__PURE__*/__mf_16(function (inProps, ref) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'Spinner'
    }),
    lineColorProp = _useDefaultProps.lineColor,
    lineWidthProp = _useDefaultProps.lineWidth,
    trackColorProp = _useDefaultProps.trackColor,
    trackWidthProp = _useDefaultProps.trackWidth,
    color = _useDefaultProps.color,
    _useDefaultProps$size = _useDefaultProps.size,
    size = _useDefaultProps$size === void 0 ? defaultSize : _useDefaultProps$size,
    thicknessProp = _useDefaultProps.thickness,
    rest = _objectWithoutProperties$1(_useDefaultProps, _excluded$3);
  {
    // deprecation warning
    "".concat(Spinner.displayName, ":");
    useOnceWhen$1(function () {
    }, lineColorProp !== undefined);
    useOnceWhen$1(function () {
    }, lineWidthProp !== undefined);
    useOnceWhen$1(function () {
    }, trackColorProp !== undefined);
    useOnceWhen$1(function () {
    }, trackWidthProp !== undefined);
  }
  var diameter = mapSpinnerSizeToDiameter(size);
  var thickness = thicknessProp !== null && thicknessProp !== void 0 ? thicknessProp : mapSpinnerSizeToThickness(size);

  // Get the maximum value from lineWidth, trackWidth, and the mapped thickness
  var normalizedThickness = Math.max(ensureFiniteNumber(lineWidthProp),
  // deprecated
  ensureFiniteNumber(trackWidthProp),
  // deprecated
  thickness);
  return jsx$1(CircularProgress$1, _objectSpread2$5(_objectSpread2$5({
    ref: ref,
    color: color,
    size: diameter,
    thickness: normalizedThickness,
    sx: [{
      'svg circle:first-of-type': {
        color: trackColorProp
      },
      'svg circle:last-of-type': {
        color: color !== null && color !== void 0 ? color : lineColorProp
      }
    }]
  }, rest), {}, {
    // Ensure the "indeterminate" variant is applied last to prevent unintended overrides
    variant: "indeterminate"
  }));
});
Spinner.displayName = 'Spinner';
var Spinner$1 = Spinner;

/**
 * A React hook that provides accessible keyboard and mouse interactions for a
 * box-target control (an element with `role="button"` rather than a native
 * `<button>`). It handles the `disabled` state, suppresses unintended default
 * behavior, and triggers `onActivate` when activated by a mouse click, the
 * Enter key (on key-down), or the Space key (on key-up, matching native
 * `<button>` behavior).
 *
 * Unlike `useButtonEventHandlers` (intended for real `<button>` elements, which
 * the browser activates natively), this hook targets a non-button element with
 * no native keyboard activation, so Space is activated on key-up to match the
 * WAI-ARIA APG button pattern:
 * https://www.w3.org/WAI/ARIA/apg/patterns/button/examples/button/
 *
 * @param {{ disabled?: boolean, onActivate?: (event: React.SyntheticEvent) => void }} options
 * @param {boolean} [options.disabled=false] - If true, all interactions are blocked.
 * @param {(event: React.SyntheticEvent) => void} [options.onActivate] - Function called with the event when activated.
 * @returns {{ onClick: React.MouseEventHandler, onKeyDown: React.KeyboardEventHandler, onKeyUp: React.KeyboardEventHandler }} An object containing onClick, onKeyDown, and onKeyUp handlers.
 */
function useButtonBoxEventHandlers(_ref) {
  var _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    onActivate = _ref.onActivate;
  var handleClick = useEventCallback$1(function (event) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    ensureFunction(onActivate)(event);
  }, [disabled, onActivate]);
  var handleKeyDown = useEventCallback$1(function (event) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (event.key === ' ') {
      // Prevent page scroll on Space; activation happens on key-up.
      event.preventDefault();
    } else if (event.key === 'Enter' && !event.repeat) {
      event.preventDefault();
      ensureFunction(onActivate)(event);
    }
  }, [disabled, onActivate]);
  var handleKeyUp = useEventCallback$1(function (event) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (event.key === ' ' && !event.repeat) {
      event.preventDefault();
      ensureFunction(onActivate)(event);
    }
  }, [disabled, onActivate]);
  return {
    onClick: handleClick,
    onKeyDown: handleKeyDown,
    onKeyUp: handleKeyUp
  };
}

var useButtonBoxStyle = function useButtonBoxStyle(_ref) {
  var disabled = _ref.disabled;
  return {
    display: 'inline-block',
    cursor: disabled ? 'not-allowed' : 'pointer',
    userSelect: 'none'
  };
};

var _excluded$2 = ["disabled", "onClick", "onKeyDown", "onKeyUp", "tabIndex"];
var ButtonBox = /*#__PURE__*/__mf_16(function (inProps, ref) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'ButtonBox'
    }),
    _useDefaultProps$disa = _useDefaultProps.disabled,
    disabled = _useDefaultProps$disa === void 0 ? false : _useDefaultProps$disa,
    onClick = _useDefaultProps.onClick,
    onKeyDown = _useDefaultProps.onKeyDown,
    onKeyUp = _useDefaultProps.onKeyUp,
    tabIndex = _useDefaultProps.tabIndex,
    rest = _objectWithoutProperties$1(_useDefaultProps, _excluded$2);
  var handlers = useButtonBoxEventHandlers({
    disabled: disabled,
    onActivate: onClick
  });
  var styleProps = useButtonBoxStyle({
    disabled: disabled
  });
  return jsx$1(Box, _objectSpread2$5(_objectSpread2$5(_objectSpread2$5({
    ref: ref,
    role: "button",
    "aria-disabled": ariaAttr(disabled),
    tabIndex: disabled ? undefined : tabIndex !== null && tabIndex !== void 0 ? tabIndex : 0
  }, styleProps), rest), {}, {
    onClick: handlers.onClick,
    onKeyDown: callEventHandlers(onKeyDown, handlers.onKeyDown),
    onKeyUp: callEventHandlers(onKeyUp, handlers.onKeyUp)
  }));
});
ButtonBox.displayName = 'ButtonBox';
var ButtonBox$1 = ButtonBox;

// The `win` argument provides the window context (e.g. from `useEnvironment`)
// so these helpers do not reference the global `window` directly.
var matchMediaQuery = function matchMediaQuery(query) {
  var _win$matchMedia;
  var win = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : window;
  var mediaQueryList = win === null || win === void 0 ? void 0 : (_win$matchMedia = win.matchMedia) === null || _win$matchMedia === void 0 ? void 0 : _win$matchMedia.call(win, query);
  if (!mediaQueryList) {
    return undefined;
  }
  return mediaQueryList.matches;
};
var colorSchemeQuery = {
  dark: '(prefers-color-scheme: dark)'};
var getColorScheme = function getColorScheme(fallbackColorMode) {
  var _matchMediaQuery;
  var win = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : window;
  var isDarkColorScheme = (_matchMediaQuery = matchMediaQuery(colorSchemeQuery.dark, win)) !== null && _matchMediaQuery !== void 0 ? _matchMediaQuery : fallbackColorMode === 'dark';
  return isDarkColorScheme ? 'dark' : 'light';
};

var ensureColorMode = function ensureColorMode(colorMode) {
  return colorMode === 'dark' ? 'dark' : 'light';
};
var colorModeReducer = function colorModeReducer(state, nextValue) {
  if (nextValue === undefined) {
    var colorMode = state;
    return colorMode === 'dark' ? 'light' : 'dark';
  }
  return ensureColorMode(nextValue);
};

/**
 * @typedef {Object} ColorModeProviderProps
 * @property {React.ReactNode} [children] - The content of the provider.
 * @property {'dark' | 'light'} [defaultValue] - The default color mode.
 * @property {'dark' | 'light'} [value] - The controlled color mode.
 * @property {(mode: 'dark' | 'light') => void} [onChange] - Callback fired when the color mode changes.
 * @property {boolean} [useSystemColorMode] - Whether to use the system color mode.
 */

/**
 * @type {React.FC<ColorModeProviderProps>}
 */
var ColorModeProvider = function ColorModeProvider(inProps) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'ColorModeProvider'
    }),
    children = _useDefaultProps.children,
    defaultValueProp = _useDefaultProps.defaultValue,
    valueProp = _useDefaultProps.value,
    onChangeProp = _useDefaultProps.onChange,
    useSystemColorMode = _useDefaultProps.useSystemColorMode;
  var _useEnvironment = useEnvironment$1(),
    getWindow = _useEnvironment.getWindow;
  var shallowMemo = useShallowMemo$1();
  var defaultColorMode = defaultValueProp === 'dark' ? 'dark' : 'light';
  var _useReducer = __mf_36(colorModeReducer, ensureColorMode(valueProp !== null && valueProp !== void 0 ? valueProp : defaultColorMode)),
    _useReducer2 = _slicedToArray$4(_useReducer, 2),
    colorMode = _useReducer2[0],
    setColorMode = _useReducer2[1];
  __mf_28(function () {
    if (valueProp !== undefined) {
      setColorMode(valueProp);
    }
  }, [valueProp]);
  var onChange = __mf_24(function (nextValue) {
    if (valueProp !== undefined) {
      setColorMode(valueProp);
    } else {
      setColorMode(nextValue);
    }
    if (typeof onChangeProp === 'function') {
      onChangeProp(nextValue); // Pass original value to the onChange callback
    }
  }, [valueProp, onChangeProp]);
  __mf_28(function () {
    var _ownerWindow$matchMed;
    if (valueProp !== null && valueProp !== undefined) {
      // bypass the system color mode if `valueProp` is set
      return noop;
    }
    if (!useSystemColorMode) {
      return noop;
    }
    if (!canUseDOM()) {
      return noop;
    }
    var ownerWindow = getWindow();
    var systemColorMode = getColorScheme(defaultColorMode, ownerWindow);
    onChange(systemColorMode);
    var mediaQueryList = ownerWindow === null || ownerWindow === void 0 ? void 0 : (_ownerWindow$matchMed = ownerWindow.matchMedia) === null || _ownerWindow$matchMed === void 0 ? void 0 : _ownerWindow$matchMed.call(ownerWindow, colorSchemeQuery.dark);
    var listener = function listener() {
      onChange(mediaQueryList.matches ? 'dark' : 'light');
    };
    mediaQueryList.addEventListener('change', listener);
    return function () {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [defaultValueProp, valueProp, useSystemColorMode, defaultColorMode, onChange, getWindow]);
  var colorModeState = shallowMemo({
    colorMode: colorMode,
    onChange: onChange
  });
  return jsx$1(ColorModeContext.Provider, {
    value: colorModeState,
    children: children
  });
};
ColorModeProvider.displayName = 'ColorModeProvider';
var ColorModeProvider$1 = ColorModeProvider;

/**
 * @returns {['dark' | 'light', (value: 'dark' | 'light' | ((prevMode: 'dark' | 'light') => 'dark' | 'light')) => void]} A tuple of [colorMode, setColorMode].
 */
var useColorMode = function useColorMode() {
  var context = __mf_25(ColorModeContext);
  if (context === undefined) {
    throw new Error('The `useColorMode` hook must be called from a descendent of the `ColorModeProvider`.');
  }
  var _ensurePlainObject = ensurePlainObject(context),
    colorMode = _ensurePlainObject.colorMode,
    onChange = _ensurePlainObject.onChange;
  var getter = colorMode;
  var setter = __mf_24(function (value) {
    if (typeof value === 'function') {
      value = value(colorMode);
    }
    var nextColorMode = value;
    onChange(nextColorMode);
  }, [colorMode, onChange]);
  return [getter, setter];
};
var useColorMode$1 = useColorMode;

var colorStyle = {
  dark: {
    background: {
      primary: 'background.low',
      secondary: 'background.high',
      tertiary: 'background.highest',
      inverted: 'background.fixed.light.low',
      inverse: 'background.fixed.light.low',
      // alias for inverted
      highlighted: 'action.hovered',
      selected: 'action.selected'
    },
    color: {
      emphasis: 'text.accent',
      primary: 'text.primary',
      secondary: 'text.secondary',
      tertiary: 'text.tertiary',
      disabled: 'text.disabled',
      success: 'success.icon',
      info: 'info.icon',
      warning: 'warning.icon',
      error: 'error.icon'
    },
    divider: 'border.tertiary',
    text: {
      selection: 'foreground.primary.enabled',
      highlight: 'highlight'
    },
    shadow: {
      thin: 'high',
      medium: 'medium',
      thick: 'low'
    }
  },
  light: {
    background: {
      primary: 'background.low',
      secondary: 'background.high',
      tertiary: 'background.highest',
      inverted: 'background.fixed.dark.low',
      inverse: 'background.fixed.light.low',
      // alias for inverted
      highlighted: 'action.hovered',
      selected: 'action.selected'
    },
    color: {
      emphasis: 'text.accent',
      primary: 'text.primary',
      secondary: 'text.secondary',
      tertiary: 'text.tertiary',
      disabled: 'text.disabled',
      success: 'success.icon',
      info: 'info.icon',
      warning: 'warning.icon',
      error: 'error.icon'
    },
    divider: 'border.tertiary',
    text: {
      selection: 'foreground.primary.enabled',
      highlight: 'highlight'
    },
    shadow: {
      thin: 'high',
      medium: 'medium',
      thick: 'low'
    }
  }
};
var defaultColorStyle = colorStyle;

var ColorStyleContext = /*#__PURE__*/__mf_13();

var ensureColorStyle = function ensureColorStyle(colorStyle) {
  return ensurePlainObject(colorStyle);
};
var ColorStyleProvider = function ColorStyleProvider(inProps) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'ColorStyleProvider'
    }),
    children = _useDefaultProps.children,
    defaultValueProp = _useDefaultProps.defaultValue,
    valueProp = _useDefaultProps.value,
    onChangeProp = _useDefaultProps.onChange;
  var shallowMemo = useShallowMemo$1();
  var _useState = __mf_38(ensureColorStyle(valueProp !== null && valueProp !== void 0 ? valueProp : defaultValueProp !== null && defaultValueProp !== void 0 ? defaultValueProp : defaultColorStyle)),
    _useState2 = _slicedToArray$4(_useState, 2),
    colorStyle = _useState2[0],
    setColorStyle = _useState2[1];
  __mf_28(function () {
    if (valueProp !== undefined) {
      setColorStyle(ensureColorStyle(valueProp));
    }
  }, [valueProp]);
  var onChange = __mf_24(function (nextValue) {
    if (valueProp !== undefined) {
      setColorStyle(ensureColorStyle(valueProp));
    } else {
      setColorStyle(ensureColorStyle(nextValue));
    }
    if (typeof onChangeProp === 'function') {
      onChangeProp(nextValue); // Pass original value to the onChange callback
    }
  }, [valueProp, onChangeProp]);
  var colorStyleState = shallowMemo({
    colorStyle: colorStyle,
    onChange: onChange
  });
  return jsx$1(ColorStyleContext.Provider, {
    value: colorStyleState,
    children: children
  });
};
ColorStyleProvider.displayName = 'ColorStyleProvider';
var ColorStyleProvider$1 = ColorStyleProvider;

var baseCSS = function baseCSS2(theme) {
  var _theme$fontFamily, _theme$fontFamily2;
  var baseFonts = theme === null || theme === void 0 ? void 0 : (_theme$fontFamily = theme.fontFamily) === null || _theme$fontFamily === void 0 ? void 0 : _theme$fontFamily.base;
  var monoFonts = theme === null || theme === void 0 ? void 0 : (_theme$fontFamily2 = theme.fontFamily) === null || _theme$fontFamily2 === void 0 ? void 0 : _theme$fontFamily2.mono;
  return /* @__PURE__ */ css("html{box-sizing:border-box;}*,*:before,*:after{box-sizing:inherit;}", baseFonts && /* @__PURE__ */ css("html{font-family:", baseFonts, ";}" + ("" ), "" ), " ", monoFonts && /* @__PURE__ */ css("pre,code,kbd,samp{font-family:", monoFonts, ";}" + ("" ), "" ), ";" + ("" ), "" );
};
var baseCSS$1 = baseCSS;

var _ref = {
  name: "1h74bwz",
  styles: 'html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0;}main{display:block;}h1{font-size:2em;margin:0.67em 0;}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace,monospace;font-size:1em;}a{background-color:transparent;}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder;}code,kbd,samp{font-family:monospace,monospace;font-size:1em;}small{font-size:80%;}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline;}sub{bottom:-0.25em;}sup{top:-0.5em;}img{border-style:none;}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible;}button,select{text-transform:none;}button,[type="button"],[type="reset"],[type="submit"]{-webkit-appearance:button;}button::-moz-focus-inner,[type="button"]::-moz-focus-inner,[type="reset"]::-moz-focus-inner,[type="submit"]::-moz-focus-inner{border-style:none;padding:0;}button:-moz-focusring,[type="button"]:-moz-focusring,[type="reset"]:-moz-focusring,[type="submit"]:-moz-focusring{outline:1px dotted ButtonText;}fieldset{padding:0.35em 0.75em 0.625em;}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline;}textarea{overflow:auto;}[type="checkbox"],[type="radio"]{box-sizing:border-box;padding:0;}[type="number"]::-webkit-inner-spin-button,[type="number"]::-webkit-outer-spin-button{height:auto;}[type="search"]{-webkit-appearance:textfield;outline-offset:-2px;}[type="search"]::-webkit-search-decoration{-webkit-appearance:none;}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block;}summary{display:list-item;}template{display:none;}[hidden]{display:none;}'
} ;
var normalizeCSS = function normalizeCSS2(theme) {
  return _ref;
};
var normalizeCSS$1 = normalizeCSS;

var globalStyles = function globalStyles2(theme) {
  return /* @__PURE__ */ css([normalizeCSS$1(), baseCSS$1(theme)], "" , "" );
};
var CSSBaseline = function CSSBaseline2() {
  return jsx$1(Global, {
    styles: globalStyles
  });
};
CSSBaseline.displayName = "CSSBaseline";
var CSSBaseline$1 = CSSBaseline;

var hasReference = function hasReference2(value) {
  return /(?<!\{)\{[^{}]+\}(?!\})/.test(value.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, ""));
};
var isCSSVariableValue = function isCSSVariableValue2(value) {
  return !isNullish(value) && typeof value !== "boolean" && (typeof value !== "string" || value !== "" && (!value.includes("{") || !hasReference(value)));
};
var bindings = /* @__PURE__ */ new WeakMap();
var warnedCollisions;
var checkCollision = function checkCollision2(sources, variable, path) {
  var _warnedCollisions;
  (_warnedCollisions = warnedCollisions) !== null && _warnedCollisions !== void 0 ? _warnedCollisions : warnedCollisions = /* @__PURE__ */ new Set();
  var previous = sources.get(variable);
  if (previous === void 0) {
    sources.set(variable, path);
  } else if (previous !== path && !warnedCollisions.has(variable)) {
    warnedCollisions.add(variable);
    console.warn('[Tonic UI] Theme tokens "'.concat(previous, '" and "').concat(path, '" generate the same CSS variable "').concat(variable, '".'));
  }
};
var getModeBindings = function getModeBindings2(variables) {
  return bindings.get(variables);
};
var processColorModeTokens = function processColorModeTokens2(obj, path, context) {
  var source = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "";
  var prefix = context.prefix, modes = context.modes, mainReferences = context.mainReferences, aliases = context.aliases;
  var result = {};
  for (var _i = 0, _Object$entries = Object.entries(obj); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray$4(_Object$entries[_i], 2), key = _Object$entries$_i[0], value = _Object$entries$_i[1];
    var segment = cssTokenKey(key);
    var currentPath = path ? "".concat(path, ".").concat(segment) : segment;
    var origin = context.sources && (key.includes(".") ? "".concat(source, "[").concat(JSON.stringify(key), "]") : source ? "".concat(source, ".").concat(key) : key);
    if (key === "main") {
      var target = mainReferences === null || mainReferences === void 0 ? void 0 : mainReferences.get(obj);
      if (_typeof$3(value) !== "object") {
        if (context.sources && isCSSVariableValue(value)) {
          checkCollision(context.sources, toCSSVariable(currentPath, {
            prefix
          }), origin);
        }
        result[currentPath] = value;
      }
      if (target && (_typeof$3(value) !== "object" || Object.prototype.hasOwnProperty.call(context.tokens, target.slice(0, target.indexOf("."))))) {
        if (context.sources) {
          if (aliases.has(path)) {
            var previous = context.aliasOrigins.get(path);
            checkCollision(context.sources, toCSSVariable(path, {
              prefix
            }), previous);
            checkCollision(context.sources, toCSSVariable(currentPath, {
              prefix
            }), "".concat(previous, ".main"));
          }
          context.aliasOrigins.set(path, source);
        }
        aliases.set(path, target);
        continue;
      }
      if ((value === null || value === void 0 ? void 0 : value._dark) === void 0 || (value === null || value === void 0 ? void 0 : value._light) === void 0) {
        continue;
      }
    }
    if (_typeof$3(value) === "object" && value !== null && !Array.isArray(value)) {
      if (Object.prototype.hasOwnProperty.call(value, "_dark") && Object.prototype.hasOwnProperty.call(value, "_light")) {
        result["".concat(currentPath, "-dark")] = value._dark;
        result["".concat(currentPath, "-light")] = value._light;
        if (context.sources) {
          for (var _i2 = 0, _arr = ["dark", "light"]; _i2 < _arr.length; _i2++) {
            var mode = _arr[_i2];
            if (isCSSVariableValue(value["_".concat(mode)])) {
              checkCollision(context.sources, toCSSVariable("".concat(currentPath, "-").concat(mode), {
                prefix
              }), "".concat(origin, "._").concat(mode));
            }
          }
        }
        if (!isCSSVariableValue(value._dark) || !isCSSVariableValue(value._light)) {
          continue;
        }
        var baseVarName = toCSSVariable("".concat(currentPath, "-light"), {
          prefix
        });
        result[currentPath] = "var(".concat(baseVarName, ")");
        modes[toCSSVariable(currentPath, {
          prefix
        })] = {
          light: baseVarName,
          dark: toCSSVariable("".concat(currentPath, "-dark"), {
            prefix
          })
        };
      } else if (Object.prototype.hasOwnProperty.call(value, "main")) {
        var nestedResults = processColorModeTokens2(value, currentPath, context, origin);
        Object.assign(result, nestedResults);
        if (!isCSSVariableValue(nestedResults["".concat(currentPath, ".main")])) {
          continue;
        }
        var mainVarName = toCSSVariable("".concat(currentPath, ".main"), {
          prefix
        });
        result[currentPath] = "var(".concat(mainVarName, ")");
        if (modes[mainVarName]) {
          modes[toCSSVariable(currentPath, {
            prefix
          })] = _objectSpread2$5(_objectSpread2$5({}, modes[mainVarName]), {}, {
            alias: mainVarName
          });
        }
      } else {
        var _nestedResults = processColorModeTokens2(value, currentPath, context, origin);
        Object.assign(result, _nestedResults);
      }
    } else {
      result[currentPath] = value;
    }
    if (context.sources && isCSSVariableValue(result[currentPath])) {
      checkCollision(context.sources, toCSSVariable(currentPath, {
        prefix
      }), origin);
    }
  }
  return result;
};
var mapThemeToCSSVariables = function mapThemeToCSSVariables2(theme, options) {
  var prefix = ensureString(options === null || options === void 0 ? void 0 : options.prefix);
  var tokens = Object.fromEntries(Object.entries(theme).filter(function(_ref) {
    var _ref2 = _slicedToArray$4(_ref, 1), key = _ref2[0];
    return key !== "breakpoints" && key !== "containerQueries";
  }));
  var modes = {};
  var aliases = /* @__PURE__ */ new Map();
  var sources = void 0;
  var aliasOrigins = sources;
  var processedTokens = processColorModeTokens(tokens, "", {
    tokens,
    prefix,
    modes,
    aliases,
    sources,
    aliasOrigins,
    mainReferences: options === null || options === void 0 ? void 0 : options.mainReferences
  });
  var cssVariables = {};
  for (var _i3 = 0, _Object$entries2 = Object.entries(processedTokens); _i3 < _Object$entries2.length; _i3++) {
    var _Object$entries2$_i = _slicedToArray$4(_Object$entries2[_i3], 2), name = _Object$entries2$_i[0], value = _Object$entries2$_i[1];
    if (!name || !isCSSVariableValue(value)) {
      continue;
    }
    var variable = toCSSVariable(name, {
      prefix
    });
    cssVariables[variable] = value;
  }
  var bindMain = function bindMain2(path2, target2) {
    var _modes$toCSSVariable;
    aliases["delete"](path2);
    var owner = target2.replace(/\.main$/, "");
    if (aliases.has(owner)) {
      bindMain2(owner, aliases.get(owner));
    }
    var leaf = /^(.*)\._(light|dark)$/.exec(target2);
    var modeVariable = leaf && ((_modes$toCSSVariable = modes[toCSSVariable(leaf[1], {
      prefix
    })]) === null || _modes$toCSSVariable === void 0 ? void 0 : _modes$toCSSVariable[leaf[2]]);
    var ref = modeVariable !== null && modeVariable !== void 0 ? modeVariable : toCSSVariable(target2, {
      prefix
    });
    if (cssVariables[ref] === void 0) {
      return;
    }
    var name2 = toCSSVariable(path2, {
      prefix
    });
    var main = toCSSVariable("".concat(path2, ".main"), {
      prefix
    });
    cssVariables[main] = "var(".concat(ref, ")");
    cssVariables[name2] = "var(".concat(main, ")");
    if (modes[ref]) {
      modes[main] = _objectSpread2$5(_objectSpread2$5({}, modes[ref]), {}, {
        alias: ref
      });
      modes[name2] = _objectSpread2$5(_objectSpread2$5({}, modes[ref]), {}, {
        alias: main
      });
    }
  };
  var _iterator = _createForOfIteratorHelper$2(aliases), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray$4(_step.value, 2), path = _step$value[0], target = _step$value[1];
      bindMain(path, target);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  bindings.set(cssVariables, modes);
  return cssVariables;
};

var CSSVariables = function CSSVariables() {
  var styles = __mf_24(function (theme) {
    var rootSelector = theme === null || theme === void 0 ? void 0 : theme.rootSelector;
    var cssVariables = ensurePlainObject(theme === null || theme === void 0 ? void 0 : theme.cssVariables);
    if (!rootSelector || Object.keys(cssVariables).length === 0) {
      return {};
    }
    var bindings = getModeBindings(cssVariables);
    var root = {};
    var dark = {};
    var light = {};
    for (var _i = 0, _Object$entries = Object.entries(cssVariables); _i < _Object$entries.length; _i++) {
      var _binding$alias, _binding$alias2;
      var _Object$entries$_i = _slicedToArray$4(_Object$entries[_i], 2),
        name = _Object$entries$_i[0],
        value = _Object$entries$_i[1];
      var binding = bindings === null || bindings === void 0 ? void 0 : bindings[name];
      if (!binding) {
        root[name] = value;
        continue;
      }
      // Rebind main aliases here: inherited custom properties have already been computed.
      dark[name] = "var(".concat((_binding$alias = binding.alias) !== null && _binding$alias !== void 0 ? _binding$alias : binding.dark, ")");
      light[name] = "var(".concat((_binding$alias2 = binding.alias) !== null && _binding$alias2 !== void 0 ? _binding$alias2 : binding.light, ")");
    }
    return _defineProperty$5(_defineProperty$5(_defineProperty$5({}, rootSelector, root), '[data-color-scheme="dark"]', dark), '[data-color-scheme="light"]', light);
  }, []);
  return jsx$1(Global, {
    styles: styles
  });
};
CSSVariables.displayName = 'CSSVariables';
var CSSVariables$1 = CSSVariables;

var DefaultPropsProvider = function DefaultPropsProvider(_ref) {
  var value = _ref.value,
    children = _ref.children;
  return jsx$1(DefaultPropsContext.Provider, {
    value: value,
    children: children
  });
};
var DefaultPropsProvider$1 = DefaultPropsProvider;

var pixelize = function pixelize(value) {
  if (typeof value === 'string') {
    return value;
  }
  value = ensureFiniteNumber(value);
  return "".concat(value, "px");
};
var pixelize$1 = pixelize;

var _getDocument = function getDocument(node) {
  var _node$ownerDocument;
  // If node is a Document, return it directly
  if ((node === null || node === void 0 ? void 0 : node.nodeType) === Node.DOCUMENT_NODE) {
    return node;
  }

  // If node is a ShadowRoot or Element, return ownerDocument
  return (_node$ownerDocument = node === null || node === void 0 ? void 0 : node.ownerDocument) !== null && _node$ownerDocument !== void 0 ? _node$ownerDocument : document;
};
var _getWindow = function getWindow(node) {
  var _doc$defaultView;
  var doc = _getDocument(node);
  return (_doc$defaultView = doc === null || doc === void 0 ? void 0 : doc.defaultView) !== null && _doc$defaultView !== void 0 ? _doc$defaultView : window;
};
var EnvironmentProvider = function EnvironmentProvider(props) {
  var value = props.value,
    children = props.children;
  var getRootNode = __mf_34(function () {
    return function () {
      var _runIfFn;
      return (_runIfFn = runIfFn(value)) !== null && _runIfFn !== void 0 ? _runIfFn : document;
    };
  }, [value]);
  var environment = __mf_34(function () {
    return {
      getRootNode: getRootNode,
      getWindow: function getWindow() {
        return _getWindow(getRootNode());
      },
      getDocument: function getDocument() {
        return _getDocument(getRootNode());
      }
    };
  }, [getRootNode]);
  return jsx$1(EnvironmentContext.Provider, {
    value: environment,
    children: children
  });
};
EnvironmentProvider.displayName = 'EnvironmentProvider';
var EnvironmentProvider$1 = EnvironmentProvider;

var _excluded$1 = ["direction", "wrap", "align", "justify"];
var Flex = /*#__PURE__*/__mf_16(function (inProps, ref) {
  var _useDefaultProps = useDefaultProps$1({
      props: inProps,
      name: 'Flex'
    }),
    direction = _useDefaultProps.direction,
    wrap = _useDefaultProps.wrap,
    align = _useDefaultProps.align,
    justify = _useDefaultProps.justify,
    rest = _objectWithoutProperties$1(_useDefaultProps, _excluded$1);
  return jsx$1(Box, _objectSpread2$5({
    ref: ref,
    display: "flex",
    flexDirection: direction,
    flexWrap: wrap,
    alignItems: align,
    justifyContent: justify
  }, rest));
});
Flex.displayName = 'Flex';
var Flex$1 = Flex;

/**
 * A symbol marker used to identify themes created with `createTheme()`.
 * ThemeProvider and TonicProvider use this to distinguish createTheme output
 * from plain objects, avoiding unnecessary re-processing.
 */
var TONIC_THEME = Symbol('tonic-theme');

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

var colors = {
  transparent: 'transparent',
  current: 'currentColor',
  'red:100': '#6e0002',
  'red:90': '#9d0003',
  'red:80': '#b80003',
  'red:70': '#d71920',
  'red:60': '#e52630',
  'red:50': '#f24c4f',
  'red:40': '#f46f71',
  'red:30': '#fd999a',
  'red:20': '#fcc3c4',
  'red:10': '#fee1e2',
  'magenta:100': '#750037',
  'magenta:90': '#960043',
  'magenta:80': '#b3004c',
  'magenta:70': '#ca0455',
  'magenta:60': '#dc1d68',
  'magenta:50': '#e94181',
  'magenta:40': '#f36fa0',
  'magenta:30': '#f9a0c1',
  'magenta:20': '#fcc3d8',
  'magenta:10': '#fee1ec',
  'purple:100': '#460086',
  'purple:90': '#5300a5',
  'purple:80': '#6304ca',
  'purple:70': '#771ddc',
  'purple:60': '#8f41e9',
  'purple:50': '#ab6ff3',
  'purple:40': '#bb89f6',
  'purple:30': '#cca6f9',
  'purple:20': '#ddc3fc',
  'purple:10': '#eee1fe',
  'blue:100': '#002a7e',
  'blue:90': '#00349d',
  'blue:80': '#003db8',
  'blue:70': '#0547cd',
  'blue:60': '#1e5ede',
  'blue:50': '#578aef',
  'blue:40': '#6f9bf4',
  'blue:30': '#95b7fc',
  'blue:20': '#c3d6fc',
  'blue:10': '#e1ebfe',
  'green:100': '#003011',
  'green:90': '#00461a',
  'green:80': '#005c24',
  'green:70': '#00712e',
  'green:60': '#008539',
  'green:50': '#00a94f',
  'green:40': '#04c45a',
  'green:30': '#40e884',
  'green:20': '#89f6b2',
  'green:10': '#c3fcd8',
  'teal:100': '#004034',
  'teal:90': '#005242',
  'teal:80': '#006451',
  'teal:70': '#00755f',
  'teal:60': '#00866c',
  'teal:50': '#00a584',
  'teal:40': '#04caa1',
  'teal:30': '#41e9c5',
  'teal:20': '#89f6df',
  'teal:10': '#c3fcf0',
  'cyan:100': '#003664',
  'cyan:90': '#004575',
  'cyan:80': '#005486',
  'cyan:70': '#006496',
  'cyan:60': '#0075a5',
  'cyan:50': '#0095bf',
  'cyan:40': '#10b4d3',
  'cyan:30': '#41d8e9',
  'cyan:20': '#89f0f6',
  'cyan:10': '#c3f9fc',
  'gray:100': '#151515',
  'gray:90': '#212121',
  'gray:80': '#303030',
  'gray:70': '#424242',
  'gray:60': '#5e5e5e',
  'gray:50': '#8a8a8a',
  'gray:40': '#adadad',
  'gray:30': '#c9c9c9',
  'gray:20': '#e0e0e0',
  'gray:10': '#f2f2f2',
  'orange:50': '#ff7633',
  'yellow:50': '#faba2a',
  'white:emphasis': 'rgba(255, 255, 255, 1.0)',
  'white:primary': 'rgba(255, 255, 255, .92)',
  'white:secondary': 'rgba(255, 255, 255, .60)',
  'white:tertiary': 'rgba(255, 255, 255, .47)',
  'white:disabled': 'rgba(255, 255, 255, .28)',
  'black:emphasis': 'rgba(0, 0, 0, 1.0)',
  'black:primary': 'rgba(0, 0, 0, .92)',
  'black:secondary': 'rgba(0, 0, 0, .65)',
  'black:tertiary': 'rgba(0, 0, 0, .54)',
  'black:disabled': 'rgba(0, 0, 0, .30)'
};
var colors$1 = colors;

var createBorders = function createBorders() {
  return {
    1: {
      borderStyle: 'solid',
      borderWidth: 1
    },
    1.5: {
      borderStyle: 'solid',
      borderWidth: 1.5
    },
    2: {
      borderStyle: 'solid',
      borderWidth: 2
    },
    3: {
      borderStyle: 'solid',
      borderWidth: 3
    },
    4: {
      borderStyle: 'solid',
      borderWidth: 4
    },
    5: {
      borderStyle: 'solid',
      borderWidth: 5
    },
    6: {
      borderStyle: 'solid',
      borderWidth: 6
    },
    7: {
      borderStyle: 'solid',
      borderWidth: 7
    },
    8: {
      borderStyle: 'solid',
      borderWidth: 8
    },
    9: {
      borderStyle: 'solid',
      borderWidth: 9
    },
    10: {
      borderStyle: 'solid',
      borderWidth: 10
    }
  };
};
var border$1 = {
  rem: createBorders(),
  px: createBorders()
};

var borderWidth$1 = {
  rem: {
    1: '.0625rem',
    1.5: '.09375rem',
    2: '.125rem',
    3: '.1875rem',
    4: '.25rem',
    5: '.3125rem',
    6: '.375rem',
    7: '.4375rem',
    8: '.5rem',
    9: '.5625rem',
    10: '.625rem'
  },
  px: {
    1: '1px',
    1.5: '1.5px',
    2: '2px',
    3: '3px',
    4: '4px',
    5: '5px',
    6: '6px',
    7: '7px',
    8: '8px',
    9: '9px',
    10: '10px'
  }
};

var breakpoints = {
  xs: 0,
  sm: 40,
  md: 48,
  lg: 64,
  xl: 80,
  '2xl': 96
};

var color$1 = {
  transparent: 'transparent',
  current: 'currentColor',
  red: {
    100: '#ffe4e1',
    200: '#fed2cd',
    300: '#feaea7',
    400: '#ff847d',
    500: '#fe4648',
    550: '#e32631',
    600: {
      main: '#dd1128',
      lighten: {
        80: '#e02439',
        160: '#e2374a',
        240: '#e54a5c',
        320: '#e85d6d',
        400: '#eb707e'
      },
      darken: {
        80: '#cf1025',
        160: '#c20f22',
        240: '#b40d1f',
        320: '#a70c1c',
        400: '#990b1a'
      }
    },
    650: {
      main: '#c70721',
      lighten: {
        80: '#cb1b33',
        160: '#d02f45',
        240: '#d44356',
        320: '#d95668',
        400: '#dd6a7a'
      },
      darken: {
        80: '#bb071f',
        160: '#af061c',
        240: '#a4061a',
        320: '#980518',
        400: '#8c0515'
      }
    },
    700: {
      main: '#a9071b',
      lighten: {
        80: '#b01b2d',
        160: '#b72f3f',
        240: '#be4352',
        320: '#c55664',
        400: '#cb6a76'
      },
      darken: {
        80: '#a00719',
        160: '#960617',
        240: '#8d0615',
        320: '#840514',
        400: '#7a0512'
      }
    },
    800: '#790410',
    900: '#530309',
    1000: '#340204'
  },
  magenta: {
    100: '#fde3eb',
    200: '#fed0dd',
    300: '#fea9c3',
    400: '#fe83ad',
    500: '#fe3b8f',
    550: '#e40378',
    600: '#d70371',
    650: '#bd0d63',
    700: '#a30755',
    800: '#74033b',
    900: '#4f0327',
    1000: '#310417'
  },
  orange: {
    100: '#fce2d3',
    150: '#fed9c4',
    200: '#fed2b9',
    250: '#fec4a3',
    300: '#feb073',
    350: '#fba156',
    400: '#fe8b3f',
    450: '#f67915',
    500: '#df6b05',
    550: '#bd5a06',
    600: '#a54e05',
    650: '#94480f',
    700: '#84400d',
    800: '#5f2b03',
    900: '#421b01',
    1000: '#290f01'
  },
  yellow: {
    100: '#feecbc',
    150: '#fce190',
    200: '#fdd76f',
    250: '#f5c847',
    300: '#eebd10',
    350: '#dcb319',
    400: '#cfa609',
    500: '#aa8804',
    550: '#907202',
    600: '#7f6401',
    700: '#65500b',
    800: '#493802',
    900: '#312500',
    1000: '#1d1500'
  },
  green: {
    100: '#d4f8d8',
    200: '#aeebb6',
    300: '#7fd78d',
    400: '#48bf63',
    500: '#1fa246',
    550: '#0d8937',
    600: '#078032',
    650: '#1b6b30',
    700: '#096025',
    800: '#094319',
    900: '#072c10',
    1000: '#051a09'
  },
  blue: {
    100: '#e2ecfd',
    200: '#cbddfe',
    300: '#a6c5fc',
    400: '#7aa8fe',
    500: '#4c88fc',
    550: '#266cf8',
    600: {
      main: '#1362fc',
      lighten: {
        80: '#266ffc',
        160: '#397bfc',
        240: '#4c88fd',
        320: '#5f94fd',
        400: '#71a1fd'
      },
      darken: {
        80: '#115ced',
        160: '#1055de',
        240: '#0e4fcf',
        320: '#0d48c0',
        400: '#0b42b1'
      }
    },
    650: {
      main: '#0150e1',
      lighten: {
        80: '#155ee3',
        160: '#2a6ce6',
        240: '#3e7ae8',
        320: '#5288eb',
        400: '#6796ed'
      },
      darken: {
        80: '#014bd4',
        160: '#0146c7',
        240: '#0141bb',
        320: '#013cae',
        400: '#0137a1'
      }
    },
    700: '#0548c6',
    800: '#013090',
    900: '#011f63',
    1000: '#001141'
  },
  teal: {
    100: '#c9fff7',
    200: '#a4e9df',
    300: '#6bd4c8',
    400: '#33bcae',
    500: '#099e91',
    550: '#10857a',
    600: '#107c73',
    700: '#035d55',
    800: '#0a413c',
    900: '#022c28',
    1000: '#061916'
  },
  cyan: {
    100: '#dff2fd',
    200: '#c0e7fc',
    300: '#72cdfd',
    400: '#3bb3ea',
    500: '#1c96ca',
    550: '#137faa',
    600: '#0277a2',
    650: '#086a91',
    700: '#025a7c',
    800: '#0b3e55',
    900: '#012a3d',
    1000: '#011925'
  },
  purple: {
    100: '#ece8fe',
    200: '#dbd2fd',
    300: {
      main: '#c9bbfb',
      lighten: {
        80: '#cdc0fb',
        160: '#d2c6fc',
        240: '#d6cbfc',
        320: '#dad1fc',
        400: '#dfd6fd'
      },
      darken: {
        80: '#bbaced',
        160: '#ae9dde',
        240: '#b4a4e5',
        320: '#937fc1',
        400: '#8571b3'
      }
    },
    400: '#b398fe',
    500: '#9e71fd',
    550: '#8d4efe',
    600: {
      main: '#883ff9',
      lighten: {
        80: '#8c45f9',
        160: '#904bf9',
        240: '#9351fa',
        320: '#9758fa',
        400: '#9b5efa'
      },
      darken: {
        80: '#803aeb',
        160: '#7735dd',
        240: '#6f30ce',
        320: '#672bc0',
        400: '#5e26b2'
      }
    },
    650: {
      main: '#772bdf',
      lighten: {
        80: '#823ce2',
        160: '#8d4de4',
        240: '#985ee7',
        320: '#a36fe9',
        400: '#ad80ec'
      },
      darken: {
        80: '#6d28cd',
        160: '#6424bb',
        240: '#5a21a9',
        320: '#511d98',
        400: '#471a86'
      }
    },
    700: '#6b23ca',
    800: '#4c1494',
    900: '#35076c',
    1000: '#200147'
  },
  gray: {
    100: '#ffffff',
    200: '#e1e1e1',
    250: {
      main: '#cfcfcf',
      lighten: {
        80: '#d3d3d3',
        160: '#d7d7d7',
        240: '#dbdbdb',
        320: '#dedede',
        400: '#e2e2e2'
      },
      darken: {
        80: '#bebebe',
        160: '#aeaeae',
        240: '#9d9d9d',
        320: '#8d8d8d',
        400: '#7c7c7c'
      }
    },
    300: '#c2c2c2',
    350: '#b6b6b6',
    400: '#a9a9a9',
    500: '#8c8c8c',
    550: '#767676',
    600: '#6f6f6f',
    650: '#5f5f5f',
    700: {
      main: '#525252',
      lighten: {
        80: '#606060',
        160: '#6e6e6e',
        240: '#7c7c7c',
        320: '#898989',
        400: '#979797'
      },
      darken: {
        80: '#4b4b4b',
        160: '#454545',
        240: '#3e3e3e',
        320: '#383838',
        400: '#313131'
      }
    },
    800: {
      main: '#393939',
      lighten: {
        80: '#494949',
        160: '#595959',
        240: '#696969',
        320: '#787878',
        400: '#888888'
      },
      darken: {
        80: '#343434',
        160: '#303030',
        240: '#2e2e2e',
        320: '#272727',
        400: '#222222'
      }
    },
    900: '#262626',
    1000: '#000000'
  },
  white: {
    100: '#ffffff',
    150: '#fcfcfc',
    200: '#f8f8f8',
    250: '#f5f5f5',
    300: '#f2f2f2',
    350: '#eeeeee',
    400: '#ebebeb',
    450: '#e8e8e8',
    500: '#e4e4e4',
    550: '#e1e1e1',
    600: '#dedede'
  },
  black: {
    100: '#2e2e2e',
    150: '#292929',
    200: '#242424',
    250: '#1f1f1f',
    300: '#1b1b1b',
    350: '#161616',
    400: '#121212',
    450: '#0d0d0d',
    500: '#070707',
    550: '#030303',
    600: '#000000'
  }
};

var fontFamily = {
  base: 'Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif',
  mono: '"DM Mono", "SFMono-Medium", "SF Mono", Menlo, Consolas, Courier, monospace'
};

var fontSize = {
  rem: {
    xs: '.75rem',
    sm: '.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.75rem',
    '4xl': '2rem'
  },
  px: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '28px',
    '4xl': '32px'
  }
};

var fontWeight = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900
};

var lineHeight = {
  rem: {
    normal: 'normal',
    base: '1.5',
    xs: '1.125rem',
    sm: '1.25rem',
    md: '1.375rem',
    lg: '1.5rem',
    xl: '1.75rem',
    '2xl': '2rem',
    '3xl': '2.25rem',
    '4xl': '2.5rem'
  },
  px: {
    normal: 'normal',
    base: '1.5',
    xs: '18px',
    sm: '20px',
    md: '22px',
    lg: '24px',
    xl: '28px',
    '2xl': '32px',
    '3xl': '36px',
    '4xl': '40px'
  }
};

var createOutlines = function createOutlines() {
  return {
    1: {
      outlineStyle: 'solid',
      outlineWidth: 1
    },
    1.5: {
      outlineStyle: 'solid',
      outlineWidth: 1.5
    },
    2: {
      outlineStyle: 'solid',
      outlineWidth: 2
    },
    3: {
      outlineStyle: 'solid',
      outlineWidth: 3
    },
    4: {
      outlineStyle: 'solid',
      outlineWidth: 4
    },
    5: {
      outlineStyle: 'solid',
      outlineWidth: 5
    },
    6: {
      outlineStyle: 'solid',
      outlineWidth: 6
    },
    7: {
      outlineStyle: 'solid',
      outlineWidth: 7
    },
    8: {
      outlineStyle: 'solid',
      outlineWidth: 8
    },
    9: {
      outlineStyle: 'solid',
      outlineWidth: 9
    },
    10: {
      outlineStyle: 'solid',
      outlineWidth: 10
    }
  };
};
var outline = {
  rem: createOutlines(),
  px: createOutlines()
};

var outlineWidth$1 = {
  rem: {
    1: '.0625rem',
    1.5: '.09375rem',
    2: '.125rem',
    3: '.1875rem',
    4: '.25rem',
    5: '.3125rem',
    6: '.375rem',
    7: '.4375rem',
    8: '.5rem',
    9: '.5625rem',
    10: '.625rem'
  },
  px: {
    1: '1px',
    1.5: '1.5px',
    2: '2px',
    3: '3px',
    4: '4px',
    5: '5px',
    6: '6px',
    7: '7px',
    8: '8px',
    9: '9px',
    10: '10px'
  }
};

var radius = {
  rem: {
    xs: '0.125rem',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    circular: '624.9375rem'
  },
  px: {
    xs: '2px',
    sm: '4px',
    md: '6px',
    lg: '8px',
    circular: '9999px'
  }
};

/** @type {Record<'rem' | 'px', Record<string, string>>} */
var size = {
  rem: {
    '1q': '.0625rem',
    '2q': '.125rem',
    '3q': '.1875rem',
    '4q': '.25rem',
    '5q': '.3125rem',
    '6q': '.375rem',
    '7q': '.4375rem',
    '8q': '.5rem',
    '9q': '.5625rem',
    '10q': '.625rem',
    '1h': '.125rem',
    '2h': '.25rem',
    '3h': '.375rem',
    '4h': '.5rem',
    '5h': '.625rem',
    '6h': '.75rem',
    '7h': '.875rem',
    '8h': '1rem',
    '9h': '1.125rem',
    '10h': '1.25rem',
    '1x': '.25rem',
    '2x': '.5rem',
    '3x': '.75rem',
    '4x': '1rem',
    '5x': '1.25rem',
    '6x': '1.5rem',
    '7x': '1.75rem',
    '8x': '2rem',
    '9x': '2.25rem',
    '10x': '2.5rem',
    '11x': '2.75rem',
    '12x': '3rem',
    '13x': '3.25rem',
    '14x': '3.5rem',
    '15x': '3.75rem',
    '16x': '4rem',
    '17x': '4.25rem',
    '18x': '4.5rem',
    '19x': '4.75rem',
    '20x': '5rem',
    '21x': '5.25rem',
    '22x': '5.5rem',
    '23x': '5.75rem',
    '24x': '6rem',
    '25x': '6.25rem',
    '26x': '6.5rem',
    '27x': '6.75rem',
    '28x': '7rem',
    '29x': '7.25rem',
    '30x': '7.5rem',
    '31x': '7.75rem',
    '32x': '8rem',
    '40x': '10rem',
    '48x': '12rem',
    '56x': '14rem',
    '64x': '16rem'
  },
  px: {
    '1q': '1px',
    '2q': '2px',
    '3q': '3px',
    '4q': '4px',
    '5q': '5px',
    '6q': '6px',
    '7q': '7px',
    '8q': '8px',
    '9q': '9px',
    '10q': '10px',
    '1h': '2px',
    '2h': '4px',
    '3h': '6px',
    '4h': '8px',
    '5h': '10px',
    '6h': '12px',
    '7h': '14px',
    '8h': '16px',
    '9h': '18px',
    '10h': '20px',
    '1x': '4px',
    '2x': '8px',
    '3x': '12px',
    '4x': '16px',
    '5x': '20px',
    '6x': '24px',
    '7x': '28px',
    '8x': '32px',
    '9x': '36px',
    '10x': '40px',
    '11x': '44px',
    '12x': '48px',
    '13x': '52px',
    '14x': '56px',
    '15x': '60px',
    '16x': '64px',
    '17x': '68px',
    '18x': '72px',
    '19x': '76px',
    '20x': '80px',
    '21x': '84px',
    '22x': '88px',
    '23x': '92px',
    '24x': '96px',
    '25x': '100px',
    '26x': '104px',
    '27x': '108px',
    '28x': '112px',
    '29x': '116px',
    '30x': '120px',
    '31x': '124px',
    '32x': '128px',
    '40x': '160px',
    '48x': '192px',
    '56x': '224px',
    '64x': '256px'
  }
};

/** @type {Record<'rem' | 'px', Record<string, string>>} */
var space = {
  rem: {
    '1q': '.0625rem',
    '2q': '.125rem',
    '3q': '.1875rem',
    '4q': '.25rem',
    '5q': '.3125rem',
    '6q': '.375rem',
    '7q': '.4375rem',
    '8q': '.5rem',
    '9q': '.5625rem',
    '10q': '.625rem',
    '1h': '.125rem',
    '2h': '.25rem',
    '3h': '.375rem',
    '4h': '.5rem',
    '5h': '.625rem',
    '6h': '.75rem',
    '7h': '.875rem',
    '8h': '1rem',
    '9h': '1.125rem',
    '10h': '1.25rem',
    '1x': '.25rem',
    '2x': '.5rem',
    '3x': '.75rem',
    '4x': '1rem',
    '5x': '1.25rem',
    '6x': '1.5rem',
    '7x': '1.75rem',
    '8x': '2rem',
    '9x': '2.25rem',
    '10x': '2.5rem',
    '11x': '2.75rem',
    '12x': '3rem',
    '13x': '3.25rem',
    '14x': '3.5rem',
    '15x': '3.75rem',
    '16x': '4rem',
    '17x': '4.25rem',
    '18x': '4.5rem',
    '19x': '4.75rem',
    '20x': '5rem',
    '21x': '5.25rem',
    '22x': '5.5rem',
    '23x': '5.75rem',
    '24x': '6rem',
    '25x': '6.25rem',
    '26x': '6.5rem',
    '27x': '6.75rem',
    '28x': '7rem',
    '29x': '7.25rem',
    '30x': '7.5rem',
    '31x': '7.75rem',
    '32x': '8rem',
    '40x': '10rem',
    '48x': '12rem',
    '56x': '14rem',
    '64x': '16rem'
  },
  px: {
    '1q': '1px',
    '2q': '2px',
    '3q': '3px',
    '4q': '4px',
    '5q': '5px',
    '6q': '6px',
    '7q': '7px',
    '8q': '8px',
    '9q': '9px',
    '10q': '10px',
    '1h': '2px',
    '2h': '4px',
    '3h': '6px',
    '4h': '8px',
    '5h': '10px',
    '6h': '12px',
    '7h': '14px',
    '8h': '16px',
    '9h': '18px',
    '10h': '20px',
    '1x': '4px',
    '2x': '8px',
    '3x': '12px',
    '4x': '16px',
    '5x': '20px',
    '6x': '24px',
    '7x': '28px',
    '8x': '32px',
    '9x': '36px',
    '10x': '40px',
    '11x': '44px',
    '12x': '48px',
    '13x': '52px',
    '14x': '56px',
    '15x': '60px',
    '16x': '64px',
    '17x': '68px',
    '18x': '72px',
    '19x': '76px',
    '20x': '80px',
    '21x': '84px',
    '22x': '88px',
    '23x': '92px',
    '24x': '96px',
    '25x': '100px',
    '26x': '104px',
    '27x': '108px',
    '28x': '112px',
    '29x': '116px',
    '30x': '120px',
    '31x': '124px',
    '32x': '128px',
    '40x': '160px',
    '48x': '192px',
    '56x': '224px',
    '64x': '256px'
  }
};

var zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  overlay: 1300,
  drawer: 1400,
  modal: 1500,
  popover: 1600,
  toast: 1700,
  tooltip: 1800
};

/** @param {'px'|'rem'} unit */
var createPrimitiveTokens = function createPrimitiveTokens(unit) {
  return {
    border: border$1[unit],
    borderWidth: borderWidth$1[unit],
    breakpoints: breakpoints,
    color: color$1,
    fontFamily: fontFamily,
    fontSize: fontSize[unit],
    fontWeight: fontWeight,
    lineHeight: lineHeight[unit],
    outline: outline[unit],
    outlineWidth: outlineWidth$1[unit],
    radius: radius[unit],
    size: size[unit],
    space: space[unit],
    zIndex: zIndex
  };
};

/** @param {typeof import('../primitive/borderWidths').borderWidth.rem} widths */
var createWidths = function createWidths(widths) {
  return {
    thinnest: widths[1],
    thinner: widths[1.5],
    thin: widths[2],
    thick: widths[3],
    thicker: widths[4],
    thickest: widths[5]
  };
};

var borderWidth = {
  rem: createWidths(borderWidth$1.rem),
  px: createWidths(borderWidth$1.px)
};

var action = {
  enabled: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
  },
  hovered: {
    _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 8%, transparent)'
  },
  active: {
    _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 12%, transparent)'
  },
  selected: {
    _dark: 'color-mix(in srgb, {color.blue.500} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.600} 8%, transparent)'
  },
  selectedHovered: {
    _dark: 'color-mix(in srgb, {color.blue.500} 20%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.650} 16%, transparent)'
  },
  disabled: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
  },
  dragged: {
    _dark: 'color-mix(in srgb, {color.blue.600} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.600} 12%, transparent)'
  },
  current: {
    _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 12%, transparent)'
  },
  fixed: {
    dark: {
      enabled: {
        _dark: '{action.enabled}',
        _light: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)'
      },
      hovered: {
        _dark: '{action.hovered}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      active: {
        _dark: '{action.active}',
        _light: 'color-mix(in srgb, {color.gray.100} 4%, transparent)'
      },
      disabled: {
        _dark: '{action.disabled}',
        _light: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)'
      },
      selected: {
        _dark: '{action.selected}',
        _light: 'color-mix(in srgb, {color.blue.800} 32%, transparent)'
      },
      selectedHovered: {
        _dark: '{action.selectedHovered}',
        _light: 'color-mix(in srgb, {color.blue.500} 16%, transparent)'
      },
      current: {
        _dark: '{action.current}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      dragged: {
        _dark: '{action.dragged}',
        _light: 'color-mix(in srgb, {color.blue.600} 16%, transparent)'
      }
    },
    light: {
      enabled: {
        _dark: 'color-mix(in srgb, {color.gray.100} 0%, transparent)',
        _light: '{action.enabled}'
      },
      hovered: {
        _dark: 'color-mix(in srgb, {color.gray.600} 8%, transparent)',
        _light: '{action.hovered}'
      },
      active: {
        _dark: 'color-mix(in srgb, {color.gray.600} 12%, transparent)',
        _light: '{action.active}'
      },
      disabled: {
        _dark: 'color-mix(in srgb, {color.gray.100} 0%, transparent)',
        _light: '{action.disabled}'
      },
      selected: {
        _dark: 'color-mix(in srgb, {color.blue.500} 12%, transparent)',
        _light: '{action.selected}'
      },
      selectedHovered: {
        _dark: 'color-mix(in srgb, {color.blue.500} 20%, transparent)',
        _light: '{action.selectedHovered}'
      },
      current: {
        _dark: 'color-mix(in srgb, {color.gray.600} 12%, transparent)',
        _light: '{action.current}'
      },
      dragged: {
        _dark: 'color-mix(in srgb, {color.blue.600} 12%, transparent)',
        _light: '{action.dragged}'
      }
    }
  },
  inverse: {
    enabled: {
      _dark: '{action.fixed.light.enabled}',
      _light: '{action.fixed.dark.enabled}'
    },
    hovered: {
      _dark: '{action.fixed.light.hovered}',
      _light: '{action.fixed.dark.hovered}'
    },
    active: {
      _dark: '{action.fixed.light.active}',
      _light: '{action.fixed.dark.active}'
    },
    disabled: {
      _dark: '{action.fixed.light.disabled}',
      _light: '{action.fixed.dark.disabled}'
    },
    selected: {
      _dark: '{action.fixed.light.selected}',
      _light: '{action.fixed.dark.selected}'
    },
    selectedHovered: {
      _dark: '{action.fixed.light.selectedHovered}',
      _light: '{action.fixed.dark.selectedHovered}'
    },
    current: {
      _dark: '{action.fixed.light.current}',
      _light: '{action.fixed.dark.current}'
    },
    dragged: {
      _dark: '{action.fixed.light.dragged}',
      _light: '{action.fixed.dark.dragged}'
    }
  }
};

var background = {
  highest: {
    _dark: '{black.300}',
    _light: '{white.150}'
  },
  high: {
    _dark: '{black.350}',
    _light: '{white.200}'
  },
  medium: {
    _dark: '{black.400}',
    _light: '{white.250}'
  },
  low: {
    _dark: '{black.500}',
    _light: '{white.350}'
  },
  fixed: {
    dark: {
      highest: {
        _dark: '{background.highest}',
        _light: '{black.300}'
      },
      high: {
        _dark: '{background.high}',
        _light: '{black.350}'
      },
      medium: {
        _dark: '{background.medium}',
        _light: '{black.400}'
      },
      low: {
        _dark: '{background.low}',
        _light: '{black.500}'
      }
    },
    light: {
      highest: {
        _dark: '{white.150}',
        _light: '{background.highest}'
      },
      high: {
        _dark: '{white.200}',
        _light: '{background.high}'
      },
      medium: {
        _dark: '{white.250}',
        _light: '{background.medium}'
      },
      low: {
        _dark: '{white.350}',
        _light: '{background.low}'
      }
    }
  },
  inverse: {
    highest: {
      _dark: '{background.fixed.light.highest}',
      _light: '{background.fixed.dark.highest}'
    },
    high: {
      _dark: '{background.fixed.light.high}',
      _light: '{background.fixed.dark.high}'
    },
    medium: {
      _dark: '{background.fixed.light.medium}',
      _light: '{background.fixed.dark.medium}'
    },
    low: {
      _dark: '{background.fixed.light.low}',
      _light: '{background.fixed.dark.low}'
    }
  }
};

var border = {
  accent: {
    _dark: '{gray.100}',
    _light: '{gray.1000}'
  },
  primary: {
    _dark: '{gray.400}',
    _light: '{gray.700}'
  },
  secondary: {
    _dark: '{gray.700}',
    _light: '{gray.400}'
  },
  tertiary: {
    _dark: '{gray.800}',
    _light: '{gray.250}'
  },
  subtle: {
    _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 12%, transparent)'
  },
  fixed: {
    dark: {
      accent: {
        _dark: '{border.accent}',
        _light: '{gray.100}'
      },
      primary: {
        _dark: '{border.primary}',
        _light: '{gray.400}'
      },
      secondary: {
        _dark: '{border.secondary}',
        _light: '{gray.700}'
      },
      tertiary: {
        _dark: '{border.tertiary}',
        _light: '{gray.800}'
      },
      subtle: {
        _dark: '{border.subtle}',
        _light: 'color-mix(in srgb, {color.gray.100} 12%, transparent)'
      }
    },
    light: {
      accent: {
        _dark: '{gray.1000}',
        _light: '{border.accent}'
      },
      primary: {
        _dark: '{gray.700}',
        _light: '{border.primary}'
      },
      secondary: {
        _dark: '{gray.400}',
        _light: '{border.secondary}'
      },
      tertiary: {
        _dark: '{gray.250}',
        _light: '{border.tertiary}'
      },
      subtle: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 12%, transparent)',
        _light: '{border.subtle}'
      }
    }
  },
  inverse: {
    accent: {
      _dark: '{border.fixed.light.accent}',
      _light: '{border.fixed.dark.accent}'
    },
    primary: {
      _dark: '{border.fixed.light.primary}',
      _light: '{border.fixed.dark.primary}'
    },
    secondary: {
      _dark: '{border.fixed.light.secondary}',
      _light: '{border.fixed.dark.secondary}'
    },
    tertiary: {
      _dark: '{border.fixed.light.tertiary}',
      _light: '{border.fixed.dark.tertiary}'
    },
    subtle: {
      _dark: '{border.fixed.light.subtle}',
      _light: '{border.fixed.dark.subtle}'
    }
  },
  interactive: {
    primary: {
      enabled: {
        _dark: '{gray.600}',
        _light: '{gray.400}'
      },
      hovered: {
        _dark: '{blue.500}',
        _light: '{blue.500}'
      },
      active: {
        _dark: '{blue.600}',
        _light: '{blue.600}'
      },
      focused: {
        _dark: '{blue.600}',
        _light: '{blue.600}'
      },
      selected: {
        _dark: '{foreground.primaryVariant.selected}',
        _light: '{foreground.primaryVariant.selected}'
      },
      selectedHovered: {
        _dark: '{foreground.primaryVariant.selectedHovered}',
        _light: '{foreground.primaryVariant.selectedHovered}'
      },
      selectedDisabled: {
        _dark: '{foreground.primaryVariant.selectedDisabled}',
        _light: '{foreground.primaryVariant.selectedDisabled}'
      },
      disabled: {
        _dark: '{foreground.primary.disabled}',
        _light: '{foreground.primary.disabled}'
      }
    },
    negative: {
      enabled: {
        _dark: '{foreground.negative.enabled}',
        _light: '{foreground.negative.enabled}'
      },
      hovered: {
        _dark: '{foreground.negative.hovered}',
        _light: '{foreground.negative.hovered}'
      },
      active: {
        _dark: '{foreground.negative.active}',
        _light: '{foreground.negative.active}'
      },
      disabled: {
        _dark: '{foreground.negative.disabled}',
        _light: '{foreground.negative.disabled}'
      }
    },
    promotion: {
      enabled: {
        _dark: '{foreground.promotion.enabled}',
        _light: '{foreground.promotion.enabled}'
      },
      hovered: {
        _dark: '{foreground.promotion.hovered}',
        _light: '{foreground.promotion.hovered}'
      },
      active: {
        _dark: '{foreground.promotion.active}',
        _light: '{foreground.promotion.active}'
      },
      disabled: {
        _dark: '{foreground.promotion.disabled}',
        _light: '{foreground.promotion.disabled}'
      }
    }
  }
};

var error = {
  text: {
    _dark: '{red.500}',
    _light: '{red.700}'
  },
  icon: {
    _dark: '{red.550}',
    _light: '{red.550}'
  },
  border: {
    _dark: '{red.550}',
    _light: '{red.550}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.red.700} 24%, transparent)',
    _light: 'color-mix(in srgb, {color.red.300} 24%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{red.400}',
      _light: '{red.700}'
    },
    icon: {
      _dark: '{red.400}',
      _light: '{red.700}'
    }
  }
};

var foreground = {
  primary: {
    enabled: {
      _dark: '{blue.650}',
      _light: '{blue.600}'
    },
    hovered: {
      _dark: '{blue.650.lighten.160}',
      _light: '{blue.600.darken.160}'
    },
    active: {
      _dark: '{blue.650.darken.80}',
      _light: '{blue.600.darken.320}'
    },
    disabled: {
      _dark: 'color-mix(in srgb, {color.gray.800} 48%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.250} 48%, transparent)'
    }
  },
  primaryVariant: {
    enabled: {
      _dark: '{foreground.secondary.enabled}',
      _light: '{foreground.secondary.enabled}'
    },
    hovered: {
      _dark: '{foreground.secondary.hovered}',
      _light: '{foreground.secondary.hovered}'
    },
    disabled: {
      _dark: '{foreground.primary.disabled}',
      _light: '{foreground.primary.disabled}'
    },
    selected: {
      _dark: '{foreground.primary.enabled}',
      _light: '{foreground.primary.enabled}'
    },
    selectedHovered: {
      _dark: '{foreground.primary.hovered}',
      _light: '{foreground.primary.hovered}'
    },
    selectedDisabled: {
      _dark: '{foreground.primary.disabled}',
      _light: '{foreground.primary.disabled}'
    }
  },
  secondary: {
    enabled: {
      _dark: '{gray.800}',
      _light: '{gray.250}'
    },
    hovered: {
      _dark: '{gray.800.lighten.160}',
      _light: '{gray.250.darken.80}'
    },
    active: {
      _dark: '{gray.800.darken.80}',
      _light: '{gray.250.darken.160}'
    },
    disabled: {
      _dark: '{foreground.primary.disabled}',
      _light: '{foreground.primary.disabled}'
    }
  },
  tertiary: {
    enabled: {
      _dark: 'color-mix(in srgb, {color.gray.500} 16%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.500} 16%, transparent)'
    },
    hovered: {
      _dark: 'color-mix(in srgb, {color.gray.500} 28%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.500} 28%, transparent)'
    },
    active: {
      _dark: 'color-mix(in srgb, {color.gray.500} 20%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.500} 20%, transparent)'
    },
    disabled: {
      _dark: 'color-mix(in srgb, {color.gray.500} 8%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.500} 8%, transparent)'
    },
    selected: {
      _dark: 'color-mix(in srgb, {color.gray.100} 72%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.800} 68%, transparent)'
    },
    selectedHovered: {
      _dark: 'color-mix(in srgb, {color.gray.100} 80%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.800} 76%, transparent)'
    },
    selectedDisabled: {
      _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.800} 24%, transparent)'
    }
  },
  subtle: {
    enabled: {
      _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
    },
    hovered: {
      _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.600} 12%, transparent)'
    },
    active: {
      _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.600} 4%, transparent)'
    },
    disabled: {
      _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
    },
    selected: {
      _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.600} 20%, transparent)'
    },
    selectedHovered: {
      _dark: 'color-mix(in srgb, {color.gray.100} 16%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.600} 24%, transparent)'
    },
    selectedDisabled: {
      _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.600} 8%, transparent)'
    }
  },
  negative: {
    enabled: {
      _dark: '{red.650}',
      _light: '{red.650}'
    },
    hovered: {
      _dark: '{red.650.lighten.160}',
      _light: '{red.650.darken.160}'
    },
    active: {
      _dark: '{red.650.darken.160}',
      _light: '{red.650.darken.320}'
    },
    disabled: {
      _dark: '{foreground.primary.disabled}',
      _light: '{foreground.primary.disabled}'
    }
  },
  promotion: {
    enabled: {
      _dark: '{purple.650}',
      _light: '{purple.600}'
    },
    hovered: {
      _dark: '{purple.650.lighten.160}',
      _light: '{purple.600.darken.160}'
    },
    active: {
      _dark: '{purple.650.darken.160}',
      _light: '{purple.600.darken.320}'
    },
    disabled: {
      _dark: '{foreground.primary.disabled}',
      _light: '{foreground.primary.disabled}'
    }
  }
};

var info = {
  icon: {
    _dark: '{blue.500}',
    _light: '{blue.650}'
  },
  border: {
    _dark: '{blue.500}',
    _light: '{blue.650}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.blue.600} 20%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.200} 40%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{blue.200}',
      _light: '{blue.700}'
    },
    icon: {
      _dark: '{blue.200}',
      _light: '{blue.700}'
    }
  }
};

var link = {
  enabled: {
    _dark: '{blue.300}',
    _light: '{blue.700}'
  },
  hovered: {
    _dark: '{blue.200}',
    _light: '{blue.650}'
  },
  active: {
    _dark: '{blue.400}',
    _light: '{blue.800}'
  },
  visited: {
    _dark: '{purple.500}',
    _light: '{purple.650}'
  },
  disabled: {
    _dark: '{text.disabled}',
    _light: '{text.disabled}'
  },
  fixed: {
    dark: {
      enabled: {
        _dark: '{link.enabled}',
        _light: '{blue.300}'
      },
      hovered: {
        _dark: '{link.hovered}',
        _light: '{blue.200}'
      },
      active: {
        _dark: '{link.active}',
        _light: '{blue.400}'
      },
      visited: {
        _dark: '{link.visited}',
        _light: '{purple.400}'
      },
      disabled: {
        _dark: '{text.fixed.dark.disabled}',
        _light: '{text.fixed.dark.disabled}'
      }
    },
    light: {
      enabled: {
        _dark: '{blue.700}',
        _light: '{link.enabled}'
      },
      hovered: {
        _dark: '{blue.650}',
        _light: '{link.hovered}'
      },
      active: {
        _dark: '{blue.800}',
        _light: '{link.active}'
      },
      visited: {
        _dark: '{purple.700}',
        _light: '{link.visited}'
      },
      disabled: {
        _dark: '{text.fixed.light.disabled}',
        _light: '{text.inverse.disabled}'
      }
    }
  },
  inverse: {
    enabled: {
      _dark: '{link.fixed.light.enabled}',
      _light: '{link.fixed.dark.enabled}'
    },
    hovered: {
      _dark: '{link.fixed.light.hovered}',
      _light: '{link.fixed.dark.hovered}'
    },
    active: {
      _dark: '{link.fixed.light.active}',
      _light: '{link.fixed.dark.active}'
    },
    visited: {
      _dark: '{link.fixed.dark.visited}',
      _light: '{link.fixed.dark.visited}'
    },
    disabled: {
      _dark: '{link.fixed.light.disabled}',
      _light: '{link.fixed.dark.disabled}'
    }
  }
};

var minorWarning = {
  icon: {
    _dark: '{yellow.200}',
    _light: '{yellow.550}'
  },
  border: {
    _dark: '{yellow.200}',
    _light: '{yellow.550}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.yellow.400} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.yellow.200} 24%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{yellow.100}',
      _light: '{yellow.700}'
    },
    icon: {
      _dark: '{yellow.100}',
      _light: '{yellow.700}'
    }
  }
};

var neutral = {
  icon: {
    _dark: '{gray.350}',
    _light: '{gray.600}'
  },
  border: {
    _dark: '{gray.350}',
    _light: '{gray.600}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.gray.600} 24%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.300} 28%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{gray.200}',
      _light: '{gray.700}'
    },
    icon: {
      _dark: '{gray.200}',
      _light: '{gray.700}'
    }
  }
};

var overlay = {
  thinnest: {
    _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 4%, transparent)'
  },
  thinner: {
    _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)'
  },
  thin: {
    _dark: 'color-mix(in srgb, {color.gray.100} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 16%, transparent)'
  },
  medium: {
    _dark: 'color-mix(in srgb, {color.gray.100} 40%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 40%, transparent)'
  },
  thick: {
    _dark: 'color-mix(in srgb, {color.gray.100} 64%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)'
  },
  thicker: {
    _dark: 'color-mix(in srgb, {color.gray.100} 72%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 72%, transparent)'
  },
  thickest: {
    _dark: 'color-mix(in srgb, {color.gray.100} 76%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 76%, transparent)'
  },
  inverse: {
    thinnest: {
      _dark: '{overlay.fixed.light.thinnest}',
      _light: '{overlay.fixed.dark.thinnest}'
    },
    thinner: {
      _dark: '{overlay.fixed.light.thinner}',
      _light: '{overlay.fixed.dark.thinner}'
    },
    thin: {
      _dark: '{overlay.fixed.light.thin}',
      _light: '{overlay.fixed.dark.thin}'
    },
    medium: {
      _dark: '{overlay.fixed.light.medium}',
      _light: '{overlay.fixed.dark.medium}'
    },
    thick: {
      _dark: '{overlay.fixed.light.thick}',
      _light: '{overlay.fixed.dark.thick}'
    },
    thicker: {
      _dark: '{overlay.fixed.light.thicker}',
      _light: '{overlay.fixed.dark.thicker}'
    },
    thickest: {
      _dark: '{overlay.fixed.light.thickest}',
      _light: '{overlay.fixed.dark.thickest}'
    }
  },
  fixed: {
    dark: {
      thinnest: {
        _dark: '{overlay.thinnest}',
        _light: 'color-mix(in srgb, {color.gray.100} 4%, transparent)'
      },
      thinner: {
        _dark: '{overlay.thinner}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      thin: {
        _dark: '{overlay.thin}',
        _light: 'color-mix(in srgb, {color.gray.100} 16%, transparent)'
      },
      medium: {
        _dark: '{overlay.medium}',
        _light: 'color-mix(in srgb, {color.gray.100} 40%, transparent)'
      },
      thick: {
        _dark: '{overlay.thick}',
        _light: 'color-mix(in srgb, {color.gray.100} 64%, transparent)'
      },
      thicker: {
        _dark: '{overlay.thicker}',
        _light: 'color-mix(in srgb, {color.gray.100} 72%, transparent)'
      },
      thickest: {
        _dark: '{overlay.thickest}',
        _light: 'color-mix(in srgb, {color.gray.100} 76%, transparent)'
      }
    },
    light: {
      thinnest: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 4%, transparent)',
        _light: '{overlay.thinnest}'
      },
      thinner: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)',
        _light: '{overlay.thinner}'
      },
      thin: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 16%, transparent)',
        _light: '{overlay.thin}'
      },
      medium: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 40%, transparent)',
        _light: '{overlay.medium}'
      },
      thick: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)',
        _light: '{overlay.thick}'
      },
      thicker: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 72%, transparent)',
        _light: '{overlay.thicker}'
      },
      thickest: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 76%, transparent)',
        _light: '{overlay.thickest}'
      }
    }
  }
};

var promotion = {
  icon: {
    _dark: '{purple.400}',
    _light: '{purple.650}'
  },
  border: {
    _dark: '{purple.400}',
    _light: '{purple.650}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.purple.600} 24%, transparent)',
    _light: 'color-mix(in srgb, {color.purple.600} 12%, transparent)'
  }
};

var riskLevel = {
  high: {
    text: {
      _dark: '{red.500}',
      _light: '{red.700}'
    },
    chart: {
      _dark: '{red.550}',
      _light: '{red.550}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.red.600} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.red.300} 40%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{red.200}',
        _light: '{red.700}'
      }
    },
    gradient: {
      opaque: {
        _dark: '{riskLevel.high.chart}',
        _light: '{riskLevel.high.chart}'
      },
      none: {
        _dark: 'color-mix(in srgb, {color.red.550} 0%, transparent)',
        _light: 'color-mix(in srgb, {color.red.550} 0%, transparent)'
      }
    }
  },
  medium: {
    text: {
      _dark: '{yellow.200}',
      _light: '{yellow.600}'
    },
    chart: {
      _dark: '{yellow.200}',
      _light: '{yellow.550}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.yellow.400} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.yellow.200} 24%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{yellow.100}',
        _light: '{yellow.600}'
      }
    },
    gradient: {
      opaque: {
        _dark: '{riskLevel.medium.chart}',
        _light: '{riskLevel.medium.chart}'
      },
      none: {
        _dark: 'color-mix(in srgb, {color.yellow.200} 0%, transparent)',
        _light: 'color-mix(in srgb, {color.yellow.500} 0%, transparent)'
      }
    }
  },
  low: {
    text: {
      _dark: '{green.400}',
      _light: '{green.650}'
    },
    chart: {
      _dark: '{green.400}',
      _light: '{green.550}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.green.500} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.green.200} 40%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{green.100}',
        _light: '{green.700}'
      }
    },
    gradient: {
      opaque: {
        _dark: '{riskLevel.low.chart}',
        _light: '{riskLevel.low.chart}'
      },
      none: {
        _dark: 'color-mix(in srgb, {color.green.400} 0%, transparent)',
        _light: 'color-mix(in srgb, {color.green.500} 0%, transparent)'
      }
    }
  },
  uta: {
    text: {
      _dark: '{gray.350}',
      _light: '{gray.650}'
    },
    chart: {
      _dark: '{gray.350}',
      _light: '{gray.600}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.gray.700} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.300} 40%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{gray.300}',
        _light: '{gray.700}'
      }
    }
  }
};
var severity = {
  critical: {
    text: {
      _dark: '{magenta.400}',
      _light: '{magenta.650}'
    },
    chart: {
      _dark: '{magenta.400}',
      _light: '{magenta.650}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.magenta.600} 32%, transparent)',
      _light: 'color-mix(in srgb, {color.magenta.400} 28%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{magenta.200}',
        _light: '{magenta.700}'
      }
    }
  },
  high: {
    text: {
      _dark: '{red.500}',
      _light: '{red.700}'
    },
    chart: {
      _dark: '{red.550}',
      _light: '{red.600}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.red.600} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.red.300} 40%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{red.200}',
        _light: '{red.700}'
      }
    }
  },
  medium: {
    text: {
      _dark: '{orange.400}',
      _light: '{orange.600}'
    },
    chart: {
      _dark: '{orange.400}',
      _light: '{orange.550}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.orange.500} 40%, transparent)',
      _light: 'color-mix(in srgb, {color.orange.300} 20%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{orange.100}',
        _light: '{orange.600}'
      }
    }
  },
  low: {
    text: {
      _dark: '{yellow.200}',
      _light: '{yellow.600}'
    },
    chart: {
      _dark: '{yellow.200}',
      _light: '{yellow.550}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.yellow.300} 24%, transparent)',
      _light: 'color-mix(in srgb, {color.yellow.100} 72%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{yellow.100}',
        _light: '{yellow.600}'
      }
    }
  },
  informational: {
    text: {
      _dark: '{gray.350}',
      _light: '{gray.650}'
    },
    chart: {
      _dark: '{gray.350}',
      _light: '{gray.600}'
    },
    overlay: {
      _dark: 'color-mix(in srgb, {color.gray.700} 40%, transparent)',
      _light: 'color-mix(in srgb, {color.gray.300} 40%, transparent)'
    },
    onOverlay: {
      text: {
        _dark: '{gray.300}',
        _light: '{gray.700}'
      }
    }
  }
};

var shadow$1 = {
  low: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 80%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 16%, transparent)'
  },
  medium: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 76%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 12%, transparent)'
  },
  high: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 72%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)'
  }
};

var success = {
  icon: {
    _dark: '{green.400}',
    _light: '{green.550}'
  },
  border: {
    _dark: '{green.400}',
    _light: '{green.550}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.green.600} 24%, transparent)',
    _light: 'color-mix(in srgb, {color.green.200} 24%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{green.300}',
      _light: '{green.650}'
    },
    icon: {
      _dark: '{green.300}',
      _light: '{green.650}'
    }
  }
};

var text = {
  accent: {
    _dark: 'color-mix(in srgb, {color.gray.100} 96%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 96%, transparent)'
  },
  primary: {
    _dark: 'color-mix(in srgb, {color.gray.100} 80%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 80%, transparent)'
  },
  secondary: {
    _dark: 'color-mix(in srgb, {color.gray.100} 64%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)'
  },
  tertiary: {
    _dark: 'color-mix(in srgb, {color.gray.100} 56%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 56%, transparent)'
  },
  disabled: {
    _dark: 'color-mix(in srgb, {color.gray.100} 24%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 24%, transparent)'
  },
  fixed: {
    dark: {
      accent: {
        _dark: '{text.accent}',
        _light: 'color-mix(in srgb, {color.gray.100} 96%, transparent)'
      },
      primary: {
        _dark: '{text.primary}',
        _light: 'color-mix(in srgb, {color.gray.100} 80%, transparent)'
      },
      secondary: {
        _dark: '{text.secondary}',
        _light: 'color-mix(in srgb, {color.gray.100} 64%, transparent)'
      },
      tertiary: {
        _dark: '{text.tertiary}',
        _light: 'color-mix(in srgb, {color.gray.100} 56%, transparent)'
      },
      disabled: {
        _dark: '{text.disabled}',
        _light: 'color-mix(in srgb, {color.gray.100} 24%, transparent)'
      }
    },
    light: {
      accent: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 96%, transparent)',
        _light: '{text.accent}'
      },
      primary: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 80%, transparent)',
        _light: '{text.primary}'
      },
      secondary: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)',
        _light: '{text.secondary}'
      },
      tertiary: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 56%, transparent)',
        _light: '{text.tertiary}'
      },
      disabled: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 24%, transparent)',
        _light: '{text.disabled}'
      }
    }
  },
  inverse: {
    accent: {
      _dark: '{text.fixed.light.accent}',
      _light: '{text.fixed.dark.accent}'
    },
    primary: {
      _dark: '{text.fixed.light.primary}',
      _light: '{text.fixed.dark.primary}'
    },
    secondary: {
      _dark: '{text.fixed.light.secondary}',
      _light: '{text.fixed.dark.secondary}'
    },
    tertiary: {
      _dark: '{text.fixed.light.tertiary}',
      _light: '{text.fixed.dark.tertiary}'
    },
    disabled: {
      _dark: '{text.fixed.light.disabled}',
      _light: '{text.fixed.dark.disabled}'
    }
  }
};

var warning = {
  icon: {
    _dark: '{orange.400}',
    _light: '{orange.550}'
  },
  border: {
    _dark: '{orange.400}',
    _light: '{orange.550}'
  },
  overlay: {
    _dark: 'color-mix(in srgb, {color.orange.400} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.orange.300} 20%, transparent)'
  },
  onOverlay: {
    text: {
      _dark: '{orange.300}',
      _light: '{orange.650}'
    },
    icon: {
      _dark: '{orange.300}',
      _light: '{orange.650}'
    }
  }
};

var chart = {
  categorical: {
    unpredictable: {
      'chart-1': {
        _dark: '{purple.600}',
        _light: '{purple.650}'
      },
      'chart-2': {
        _dark: '{cyan.400}',
        _light: '{cyan.500}'
      },
      'chart-3': {
        _dark: '{teal.600}',
        _light: '{teal.550}'
      },
      'chart-4': {
        _dark: '{magenta.400}',
        _light: '{magenta.500}'
      },
      'chart-5': {
        _dark: '{red.500}',
        _light: '{red.550}'
      },
      'chart-6': {
        _dark: '{red.100}',
        _light: '{red.800}'
      },
      'chart-7': {
        _dark: '{green.300}',
        _light: '{green.550}'
      },
      'chart-8': {
        _dark: '{blue.500}',
        _light: '{blue.550}'
      },
      'chart-9': {
        _dark: '{magenta.600}',
        _light: '{magenta.600}'
      },
      'chart-10': {
        _dark: '{purple.300}',
        _light: '{purple.500}'
      },
      'chart-11': {
        _dark: '{yellow.400}',
        _light: '{yellow.500}'
      },
      'chart-12': {
        _dark: '{cyan.200}',
        _light: '{cyan.700}'
      },
      'chart-13': {
        _dark: '{teal.400}',
        _light: '{teal.500}'
      },
      'chart-14': {
        _dark: '{orange.400}',
        _light: '{orange.500}'
      },
      chartOther: {
        _dark: '{gray.500}',
        _light: '{gray.600}'
      },
      chartEmpty: {
        _dark: 'color-mix(in srgb, {color.gray.600} 16%, transparent)',
        _light: 'color-mix(in srgb, {color.gray.600} 16%, transparent)'
      },
      overlay: {
        'chart-1': {
          none: {
            _dark: 'color-mix(in srgb, {color.purple.600} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.650} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.purple.600} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.650} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.purple.600} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.650} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.purple.600} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.650} 64%, transparent)'
          }
        },
        'chart-2': {
          none: {
            _dark: 'color-mix(in srgb, {color.cyan.400} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.cyan.400} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.cyan.400} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.cyan.400} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.500} 64%, transparent)'
          }
        },
        'chart-3': {
          none: {
            _dark: 'color-mix(in srgb, {color.teal.600} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.550} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.teal.600} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.550} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.teal.600} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.550} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.teal.600} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.550} 64%, transparent)'
          }
        },
        'chart-4': {
          none: {
            _dark: 'color-mix(in srgb, {color.magenta.400} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.magenta.400} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.magenta.400} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.magenta.400} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.500} 64%, transparent)'
          }
        },
        'chart-5': {
          none: {
            _dark: 'color-mix(in srgb, {color.red.500} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.red.550} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.red.500} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.red.550} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.red.500} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.red.550} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.red.500} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.red.550} 64%, transparent)'
          }
        },
        'chart-6': {
          none: {
            _dark: 'color-mix(in srgb, {color.red.100} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.red.800} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.red.100} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.red.800} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.red.100} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.red.800} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.red.100} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.red.800} 64%, transparent)'
          }
        },
        'chart-7': {
          none: {
            _dark: 'color-mix(in srgb, {color.green.300} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.green.550} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.green.300} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.green.550} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.green.300} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.green.550} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.green.300} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.green.550} 64%, transparent)'
          }
        },
        'chart-8': {
          none: {
            _dark: 'color-mix(in srgb, {color.blue.500} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.blue.550} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.blue.500} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.blue.550} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.blue.500} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.blue.550} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.blue.500} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.blue.550} 64%, transparent)'
          }
        },
        'chart-9': {
          none: {
            _dark: 'color-mix(in srgb, {color.magenta.600} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.600} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.magenta.600} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.600} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.magenta.600} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.600} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.magenta.600} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.magenta.600} 64%, transparent)'
          }
        },
        'chart-10': {
          none: {
            _dark: 'color-mix(in srgb, {color.purple.300} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.purple.300} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.purple.300} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.purple.300} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.purple.500} 64%, transparent)'
          }
        },
        'chart-11': {
          none: {
            _dark: 'color-mix(in srgb, {color.yellow.400} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.yellow.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.yellow.400} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.yellow.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.yellow.400} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.yellow.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.yellow.400} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.yellow.500} 64%, transparent)'
          }
        },
        'chart-12': {
          none: {
            _dark: 'color-mix(in srgb, {color.cyan.200} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.700} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.cyan.200} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.700} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.cyan.200} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.700} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.cyan.200} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.cyan.700} 64%, transparent)'
          }
        },
        'chart-13': {
          none: {
            _dark: 'color-mix(in srgb, {color.teal.400} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.teal.400} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.teal.400} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.teal.400} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.teal.500} 64%, transparent)'
          }
        },
        'chart-14': {
          none: {
            _dark: 'color-mix(in srgb, {color.orange.400} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.orange.500} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.orange.400} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.orange.500} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.orange.400} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.orange.500} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.orange.400} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.orange.500} 64%, transparent)'
          }
        },
        chartOther: {
          none: {
            _dark: 'color-mix(in srgb, {color.gray.500} 0%, transparent)',
            _light: 'color-mix(in srgb, {color.gray.600} 0%, transparent)'
          },
          thin: {
            _dark: 'color-mix(in srgb, {color.gray.500} 16%, transparent)',
            _light: 'color-mix(in srgb, {color.gray.600} 16%, transparent)'
          },
          medium: {
            _dark: 'color-mix(in srgb, {color.gray.500} 40%, transparent)',
            _light: 'color-mix(in srgb, {color.gray.600} 40%, transparent)'
          },
          thick: {
            _dark: 'color-mix(in srgb, {color.gray.500} 64%, transparent)',
            _light: 'color-mix(in srgb, {color.gray.600} 64%, transparent)'
          }
        }
      }
    },
    predictable: {
      '1ColorGroup': {
        'option-1': {
          'chart-1': {
            _dark: '{purple.300}',
            _light: '{purple.700}'
          }
        },
        'option-2': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{blue.800}'
          }
        },
        'option-3': {
          'chart-1': {
            _dark: '{cyan.400}',
            _light: '{cyan.500}'
          }
        },
        'option-4': {
          'chart-1': {
            _dark: '{teal.400}',
            _light: '{teal.700}'
          }
        }
      },
      '2ColorGroup': {
        'option-1': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{purple.700}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{teal.500}'
          }
        },
        'option-2': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{purple.600}'
          },
          'chart-2': {
            _dark: '{magenta.400}',
            _light: '{red.900}'
          }
        },
        'option-3': {
          'chart-1': {
            _dark: '{magenta.400}',
            _light: '{magenta.700}'
          },
          'chart-2': {
            _dark: '{red.100}',
            _light: '{red.900}'
          }
        },
        'option-4': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{cyan.500}'
          },
          'chart-2': {
            _dark: '{cyan.200}',
            _light: '{teal.700}'
          }
        },
        'option-5': {
          'chart-1': {
            _dark: '{teal.600}',
            _light: '{teal.500}'
          },
          'chart-2': {
            _dark: '{green.300}',
            _light: '{blue.800}'
          }
        }
      },
      '3ColorGroup': {
        'option-1': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{purple.500}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{teal.700}'
          },
          'chart-3': {
            _dark: '{cyan.200}',
            _light: '{magenta.700}'
          }
        },
        'option-2': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{magenta.700}'
          },
          'chart-2': {
            _dark: '{magenta.400}',
            _light: '{red.500}'
          },
          'chart-3': {
            _dark: '{red.100}',
            _light: '{red.900}'
          }
        },
        'option-3': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{purple.500}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{teal.700}'
          },
          'chart-3': {
            _dark: '{purple.300}',
            _light: '{blue.800}'
          }
        },
        'option-4': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{magenta.500}'
          },
          'chart-2': {
            _dark: '{green.300}',
            _light: '{cyan.500}'
          },
          'chart-3': {
            _dark: '{red.100}',
            _light: '{purple.700}'
          }
        },
        'option-5': {
          'chart-1': {
            _dark: '{teal.600}',
            _light: '{cyan.900}'
          },
          'chart-2': {
            _dark: '{green.300}',
            _light: '{purple.700}'
          },
          'chart-3': {
            _dark: '{cyan.200}',
            _light: '{teal.500}'
          }
        }
      },
      '4ColorGroup': {
        'option-1': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{magenta.700}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{red.500}'
          },
          'chart-3': {
            _dark: '{cyan.200}',
            _light: '{red.900}'
          },
          'chart-4': {
            _dark: '{blue.500}',
            _light: '{purple.500}'
          }
        },
        'option-2': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{purple.700}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{cyan.900}'
          },
          'chart-3': {
            _dark: '{purple.300}',
            _light: '{teal.500}'
          },
          'chart-4': {
            _dark: '{red.100}',
            _light: '{magenta.500}'
          }
        },
        'option-3': {
          'chart-1': {
            _dark: '{teal.600}',
            _light: '{teal.500}'
          },
          'chart-2': {
            _dark: '{red.100}',
            _light: '{blue.800}'
          },
          'chart-3': {
            _dark: '{cyan.400}',
            _light: '{purple.500}'
          },
          'chart-4': {
            _dark: '{green.300}',
            _light: '{magenta.700}'
          }
        }
      },
      '5ColorGroup': {
        'option-1': {
          'chart-1': {
            _dark: '{purple.600}',
            _light: '{purple.700}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{cyan.500}'
          },
          'chart-3': {
            _dark: '{cyan.200}',
            _light: '{teal.700}'
          },
          'chart-4': {
            _dark: '{blue.500}',
            _light: '{magenta.700}'
          },
          'chart-5': {
            _dark: '{magenta.400}',
            _light: '{red.900}'
          }
        },
        'option-2': {
          'chart-1': {
            _dark: '{blue.500}',
            _light: '{blue.800}'
          },
          'chart-2': {
            _dark: '{teal.400}',
            _light: '{teal.500}'
          },
          'chart-3': {
            _dark: '{purple.300}',
            _light: '{magenta.700}'
          },
          'chart-4': {
            _dark: '{red.100}',
            _light: '{red.900}'
          },
          'chart-5': {
            _dark: '{green.300}',
            _light: '{purple.400}'
          }
        }
      }
    }
  },
  sequential: {
    attackIntensity: {
      'lv-1': {
        _dark: '{red.100}',
        _light: '{red.1000}'
      },
      'lv-2': {
        _dark: '{red.200}',
        _light: '{red.900}'
      },
      'lv-3': {
        _dark: '{red.300}',
        _light: '{red.800}'
      },
      'lv-4': {
        _dark: '{red.400}',
        _light: '{red.700}'
      },
      'lv-5': {
        _dark: '{red.500}',
        _light: '{red.600}'
      },
      'lv-6': {
        _dark: '{red.600}',
        _light: '{red.500}'
      },
      'lv-7': {
        _dark: '{red.700}',
        _light: '{red.400}'
      },
      'lv-8': {
        _dark: '{red.800}',
        _light: '{red.300}'
      },
      'lv-9': {
        _dark: '{red.900}',
        _light: '{red.200}'
      },
      'lv-10': {
        _dark: '{red.1000}',
        _light: '{red.100}'
      }
    },
    'option-1': {
      'lv-1': {
        _dark: '{blue.100}',
        _light: '{blue.1000}'
      },
      'lv-2': {
        _dark: '{blue.200}',
        _light: '{blue.900}'
      },
      'lv-3': {
        _dark: '{blue.300}',
        _light: '{blue.800}'
      },
      'lv-4': {
        _dark: '{blue.400}',
        _light: '{blue.700}'
      },
      'lv-5': {
        _dark: '{blue.500}',
        _light: '{blue.600}'
      },
      'lv-6': {
        _dark: '{blue.600}',
        _light: '{blue.500}'
      },
      'lv-7': {
        _dark: '{blue.700}',
        _light: '{blue.400}'
      },
      'lv-8': {
        _dark: '{blue.800}',
        _light: '{blue.300}'
      },
      'lv-9': {
        _dark: '{blue.900}',
        _light: '{blue.200}'
      },
      'lv-10': {
        _dark: '{blue.1000}',
        _light: '{blue.100}'
      }
    },
    'option-2': {
      'lv-1': {
        _dark: '{purple.100}',
        _light: '{purple.1000}'
      },
      'lv-2': {
        _dark: '{purple.200}',
        _light: '{purple.900}'
      },
      'lv-3': {
        _dark: '{purple.300}',
        _light: '{purple.800}'
      },
      'lv-4': {
        _dark: '{purple.400}',
        _light: '{purple.700}'
      },
      'lv-5': {
        _dark: '{purple.500}',
        _light: '{purple.600}'
      },
      'lv-6': {
        _dark: '{purple.600}',
        _light: '{purple.500}'
      },
      'lv-7': {
        _dark: '{purple.700}',
        _light: '{purple.400}'
      },
      'lv-8': {
        _dark: '{purple.800}',
        _light: '{purple.300}'
      },
      'lv-9': {
        _dark: '{purple.900}',
        _light: '{purple.200}'
      },
      'lv-10': {
        _dark: '{purple.1000}',
        _light: '{purple.100}'
      }
    },
    'option-3': {
      'lv-1': {
        _dark: '{cyan.100}',
        _light: '{cyan.1000}'
      },
      'lv-2': {
        _dark: '{cyan.200}',
        _light: '{cyan.900}'
      },
      'lv-3': {
        _dark: '{cyan.300}',
        _light: '{cyan.800}'
      },
      'lv-4': {
        _dark: '{cyan.400}',
        _light: '{cyan.700}'
      },
      'lv-5': {
        _dark: '{cyan.500}',
        _light: '{cyan.600}'
      },
      'lv-6': {
        _dark: '{cyan.600}',
        _light: '{cyan.500}'
      },
      'lv-7': {
        _dark: '{cyan.700}',
        _light: '{cyan.400}'
      },
      'lv-8': {
        _dark: '{cyan.800}',
        _light: '{cyan.300}'
      },
      'lv-9': {
        _dark: '{cyan.900}',
        _light: '{cyan.200}'
      },
      'lv-10': {
        _dark: '{cyan.1000}',
        _light: '{cyan.100}'
      }
    },
    'option-4': {
      'lv-1': {
        _dark: '{teal.100}',
        _light: '{teal.1000}'
      },
      'lv-2': {
        _dark: '{teal.200}',
        _light: '{teal.900}'
      },
      'lv-3': {
        _dark: '{teal.300}',
        _light: '{teal.800}'
      },
      'lv-4': {
        _dark: '{teal.400}',
        _light: '{teal.700}'
      },
      'lv-5': {
        _dark: '{teal.500}',
        _light: '{teal.600}'
      },
      'lv-6': {
        _dark: '{teal.600}',
        _light: '{teal.500}'
      },
      'lv-7': {
        _dark: '{teal.700}',
        _light: '{teal.400}'
      },
      'lv-8': {
        _dark: '{teal.800}',
        _light: '{teal.300}'
      },
      'lv-9': {
        _dark: '{teal.900}',
        _light: '{teal.200}'
      },
      'lv-10': {
        _dark: '{teal.1000}',
        _light: '{teal.100}'
      }
    },
    'option-5': {
      'lv-1': {
        _dark: '{orange.100}',
        _light: '{orange.1000}'
      },
      'lv-2': {
        _dark: '{orange.200}',
        _light: '{orange.900}'
      },
      'lv-3': {
        _dark: '{orange.300}',
        _light: '{orange.800}'
      },
      'lv-4': {
        _dark: '{orange.400}',
        _light: '{orange.700}'
      },
      'lv-5': {
        _dark: '{orange.500}',
        _light: '{orange.600}'
      },
      'lv-6': {
        _dark: '{orange.600}',
        _light: '{orange.500}'
      },
      'lv-7': {
        _dark: '{orange.700}',
        _light: '{orange.400}'
      },
      'lv-8': {
        _dark: '{orange.800}',
        _light: '{orange.300}'
      },
      'lv-9': {
        _dark: '{orange.900}',
        _light: '{orange.200}'
      },
      'lv-10': {
        _dark: '{orange.1000}',
        _light: '{orange.100}'
      }
    }
  },
  divergent: {
    'option-1': {
      'lv-1': {
        _dark: '{red.800}',
        _light: '{red.800}'
      },
      'lv-2': {
        _dark: '{red.700}',
        _light: '{red.700}'
      },
      'lv-3': {
        _dark: '{red.600}',
        _light: '{red.600}'
      },
      'lv-4': {
        _dark: '{red.500}',
        _light: '{red.500}'
      },
      'lv-5': {
        _dark: '{red.400}',
        _light: '{red.400}'
      },
      'lv-6': {
        _dark: '{red.300}',
        _light: '{red.300}'
      },
      'lv-7': {
        _dark: '{red.200}',
        _light: '{red.200}'
      },
      'lv-8': {
        _dark: '{red.100}',
        _light: '{red.100}'
      },
      'lv-9': {
        _dark: '{blue.100}',
        _light: '{blue.100}'
      },
      'lv-10': {
        _dark: '{blue.200}',
        _light: '{blue.200}'
      },
      'lv-11': {
        _dark: '{blue.300}',
        _light: '{blue.300}'
      },
      'lv-12': {
        _dark: '{blue.400}',
        _light: '{blue.400}'
      },
      'lv-13': {
        _dark: '{blue.500}',
        _light: '{blue.500}'
      },
      'lv-14': {
        _dark: '{blue.600}',
        _light: '{blue.600}'
      },
      'lv-15': {
        _dark: '{blue.700}',
        _light: '{blue.700}'
      },
      'lv-16': {
        _dark: '{blue.800}',
        _light: '{blue.800}'
      }
    },
    'option-2': {
      'lv-1': {
        _dark: '{purple.800}',
        _light: '{purple.800}'
      },
      'lv-2': {
        _dark: '{purple.700}',
        _light: '{purple.700}'
      },
      'lv-3': {
        _dark: '{purple.600}',
        _light: '{purple.600}'
      },
      'lv-4': {
        _dark: '{purple.500}',
        _light: '{purple.500}'
      },
      'lv-5': {
        _dark: '{purple.400}',
        _light: '{purple.400}'
      },
      'lv-6': {
        _dark: '{purple.300}',
        _light: '{purple.300}'
      },
      'lv-7': {
        _dark: '{purple.200}',
        _light: '{purple.300}'
      },
      'lv-8': {
        _dark: '{purple.100}',
        _light: '{purple.200}'
      },
      'lv-9': {
        _dark: '{teal.100}',
        _light: '{teal.100}'
      },
      'lv-10': {
        _dark: '{teal.200}',
        _light: '{teal.200}'
      },
      'lv-11': {
        _dark: '{teal.300}',
        _light: '{teal.300}'
      },
      'lv-12': {
        _dark: '{teal.400}',
        _light: '{teal.400}'
      },
      'lv-13': {
        _dark: '{teal.500}',
        _light: '{teal.500}'
      },
      'lv-14': {
        _dark: '{teal.600}',
        _light: '{teal.600}'
      },
      'lv-15': {
        _dark: '{teal.700}',
        _light: '{teal.700}'
      },
      'lv-16': {
        _dark: '{teal.800}',
        _light: '{teal.800}'
      }
    }
  }
};

var component = {
  scrollbar: {
    thumb: {
      enabled: {
        _dark: '{gray.600}',
        _light: '{gray.400}'
      },
      hovered: {
        _dark: '{gray.500}',
        _light: '{gray.500}'
      },
      active: {
        _dark: '{gray.400}',
        _light: '{gray.600}'
      }
    },
    track: {
      enabled: {
        _dark: 'color-mix(in srgb, {color.gray.100} 0%, transparent)',
        _light: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)'
      },
      hovered: {
        _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
        _light: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)'
      },
      active: {
        _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
        _light: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)'
      }
    }
  },
  tags: {
    onBackground: {
      gray: {
        _dark: '{gray.400}',
        _light: '{gray.700}'
      },
      blue: {
        _dark: '{blue.400}',
        _light: '{blue.650}'
      },
      cyan: {
        _dark: '{cyan.400}',
        _light: '{cyan.700}'
      },
      green: {
        _dark: '{green.400}',
        _light: '{green.700}'
      },
      teal: {
        _dark: '{teal.400}',
        _light: '{teal.700}'
      },
      magenta: {
        _dark: '{magenta.400}',
        _light: '{magenta.700}'
      },
      purple: {
        _dark: '{purple.400}',
        _light: '{purple.700}'
      }
    },
    foreground: {
      gray: {
        _dark: '{gray.800}',
        _light: '{gray.300}'
      },
      blue: {
        _dark: '{blue.700}',
        _light: '{blue.300}'
      },
      cyan: {
        _dark: '{cyan.700}',
        _light: '{cyan.300}'
      },
      green: {
        _dark: '{green.700}',
        _light: '{green.300}'
      },
      teal: {
        _dark: '{teal.700}',
        _light: '{teal.300}'
      },
      magenta: {
        _dark: '{magenta.700}',
        _light: '{magenta.300}'
      },
      purple: {
        _dark: '{purple.700}',
        _light: '{purple.300}'
      }
    },
    onForeground: {
      gray: {
        _dark: '{gray.200}',
        _light: '{gray.800}'
      },
      green: {
        _dark: '{green.200}',
        _light: '{green.800}'
      },
      blue: {
        _dark: '{blue.200}',
        _light: '{blue.800}'
      },
      cyan: {
        _dark: '{cyan.200}',
        _light: '{cyan.800}'
      },
      magenta: {
        _dark: '{magenta.200}',
        _light: '{magenta.800}'
      },
      purple: {
        _dark: '{purple.200}',
        _light: '{purple.800}'
      },
      teal: {
        _dark: '{teal.200}',
        _light: '{teal.800}'
      }
    },
    border: {
      gray: {
        _dark: '{border.interactive.primary.enabled}',
        _light: '{border.interactive.primary.enabled}'
      },
      green: {
        _dark: '{green.400}',
        _light: '{green.600}'
      },
      blue: {
        _dark: '{blue.400}',
        _light: '{blue.650}'
      },
      cyan: {
        _dark: '{cyan.400}',
        _light: '{cyan.600}'
      },
      magenta: {
        _dark: '{magenta.400}',
        _light: '{magenta.500}'
      },
      purple: {
        _dark: '{purple.400}',
        _light: '{purple.700}'
      },
      teal: {
        _dark: '{teal.400}',
        _light: '{teal.500}'
      }
    }
  },
  keyboardFocused: {
    outerFocusRing: {
      _dark: '{gray.100}',
      _light: '{gray.1000}'
    },
    innerFocusRing: {
      _dark: '{gray.1000}',
      _light: '{gray.100}'
    },
    transparentForeground: {
      _dark: 'rgba(0, 0, 0, 0)',
      _light: 'rgba(255, 255, 255, 0)'
    }
  }
};

var highlight = {
  _dark: '{yellow.100}',
  _light: '{yellow.100}'
};

var color = {
  action: action,
  background: background,
  border: border,
  error: error,
  foreground: foreground,
  info: info,
  link: link,
  minorWarning: minorWarning,
  neutral: neutral,
  overlay: overlay,
  promotion: promotion,
  riskLevel: riskLevel,
  severity: severity,
  shadow: shadow$1,
  success: success,
  text: text,
  warning: warning,
  chart: chart,
  component: component,
  highlight: highlight
};

var outlineWidth = {
  rem: createWidths(outlineWidth$1.rem),
  px: createWidths(outlineWidth$1.px)
};

var shadow = {
  low: {
    main: '{low.down}',
    down: {
      _dark: '0px 4px 8px 0px {color.shadow.low._dark}',
      _light: '0px 4px 8px 0px {color.shadow.low._light}'
    },
    up: {
      _dark: '0px -4px 8px 0px {color.shadow.low._dark}',
      _light: '0px -4px 8px 0px {color.shadow.low._light}'
    },
    left: {
      _dark: '-4px 0px 8px 0px {color.shadow.low._dark}',
      _light: '-4px 0px 8px 0px {color.shadow.low._light}'
    },
    right: {
      _dark: '4px 0px 8px 0px {color.shadow.low._dark}',
      _light: '4px 0px 8px 0px {color.shadow.low._light}'
    }
  },
  medium: {
    main: '{medium.down}',
    down: {
      _dark: '0px 8px 16px 0px {color.shadow.medium._dark}',
      _light: '0px 8px 16px 0px {color.shadow.medium._light}'
    },
    up: {
      _dark: '0px -8px 16px 0px {color.shadow.medium._dark}',
      _light: '0px -8px 16px 0px {color.shadow.medium._light}'
    },
    left: {
      _dark: '-8px 0px 16px 0px {color.shadow.medium._dark}',
      _light: '-8px 0px 16px 0px {color.shadow.medium._light}'
    },
    right: {
      _dark: '8px 0px 16px 0px {color.shadow.medium._dark}',
      _light: '8px 0px 16px 0px {color.shadow.medium._light}'
    }
  },
  high: {
    main: '{high.down}',
    down: {
      _dark: '0px 10px 24px 0px {color.shadow.high._dark}',
      _light: '0px 10px 24px 0px {color.shadow.high._light}'
    },
    up: {
      _dark: '0px -10px 24px 0px {color.shadow.high._dark}',
      _light: '0px -10px 24px 0px {color.shadow.high._light}'
    },
    left: {
      _dark: '-10px 0px 24px 0px {color.shadow.high._dark}',
      _light: '-10px 0px 24px 0px {color.shadow.high._light}'
    },
    right: {
      _dark: '10px 0px 24px 0px {color.shadow.high._dark}',
      _light: '10px 0px 24px 0px {color.shadow.high._light}'
    }
  }
};

// Semantic tokens provide contextual meaning to primitive tokens
// They support light/dark mode switching and are organized by usage context

/**
 * Create semantic theme object
 * Organize all semantic tokens by styled-system property categories
 *
 * @param {'px'|'rem'} unit - Unit type for dimension tokens.
 */
var createSemanticTokens = function createSemanticTokens(unit) {
  // Organize into styled-system property structure
  return {
    borderWidth: borderWidth[unit],
    color: color,
    outlineWidth: outlineWidth[unit],
    shadow: shadow
  };
};

// Keep flat keys for applications. Numeric v3 shades are not equivalent.
var flatColors = /** @type {Pick<typeof v2Colors, Extract<keyof typeof v2Colors, `${string}:${string}`>>} */
Object.fromEntries(Object.entries(colors$1).filter(function (_ref) {
  var _ref2 = _slicedToArray(_ref, 1),
    key = _ref2[0];
  return key.includes(':');
}));

/**
 * Create a v3 theme. Semantic colors take precedence over primitives.
 *
 * @param {'px'|'rem'} [unit='rem'] - Unit type for dimension tokens.
 */
var createPreset = function createPreset() {
  var unit = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'rem';
  var primitiveTokens = createPrimitiveTokens(unit);
  var semanticTokens = createSemanticTokens(unit);
  var breakpoints = createBreakpoints({
    values: primitiveTokens.breakpoints,
    unit: 'rem'
  });
  return {
    color: _objectSpread2(_objectSpread2(_objectSpread2({}, flatColors), primitiveTokens.color), semanticTokens.color),
    border: _objectSpread2({}, primitiveTokens.border),
    borderWidth: _objectSpread2(_objectSpread2({}, primitiveTokens.borderWidth), semanticTokens.borderWidth),
    fontFamily: _objectSpread2({}, primitiveTokens.fontFamily),
    fontSize: _objectSpread2({}, primitiveTokens.fontSize),
    fontWeight: _objectSpread2({}, primitiveTokens.fontWeight),
    radius: _objectSpread2({
      /** @deprecated Use '50%' for the same shape or 'circular' for a pill. */
      circle: '50%',
      none: 0
    }, primitiveTokens.radius),
    breakpoints: breakpoints,
    containerQueries: createContainerQueries(breakpoints),
    lineHeight: _objectSpread2({}, primitiveTokens.lineHeight),
    outline: _objectSpread2({}, primitiveTokens.outline),
    outlineWidth: _objectSpread2(_objectSpread2({}, primitiveTokens.outlineWidth), semanticTokens.outlineWidth),
    space: _objectSpread2({}, primitiveTokens.space),
    size: _objectSpread2({}, primitiveTokens.size),
    zIndex: _objectSpread2({}, primitiveTokens.zIndex),
    shadow: _objectSpread2({}, semanticTokens.shadow)
  };
};

/** @typedef {ReturnType<typeof createPreset>} Preset */
/** @typedef {'breakpoints' | 'containerQueries'} QueryKeys */
/**
 * @param {'px'|'rem'} [unit='rem']
 * @returns {Omit<Preset, QueryKeys> & Readonly<Pick<Preset, QueryKeys>> & import('@tonic-ui/utils/internal').DeprecatedThemeKeys<Preset>}
 */
var createTheme$3 = function createTheme() {
  var unit = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'rem';
  var theme = createPreset(unit);
  Object.defineProperties(theme, {
    breakpoints: {
      writable: false,
      configurable: false
    },
    containerQueries: {
      writable: false,
      configurable: false
    }
  });
  return attachDeprecatedThemeKeys(theme);
};
var createV3Theme = createTheme$3;

/**
 * Create a v3 preset from primitive and semantic tokens.
 *
 * Usage:
 * - createTheme('rem')  -> Returns v3 theme (rem units)
 * - createTheme('px')   -> Returns v3 theme (px units)
 *
 * @returns {ReturnType<typeof createV3Theme>}
 * @param {'px'|'rem'} [unit='rem'] - Unit type for dimension tokens.
 */
var createTheme$2 = function createTheme() {
  var unit = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'rem';
  return createV3Theme(unit);
};

/** @type {ReturnType<typeof createTheme>} */
var defaultTheme$1 = createTheme$2('rem');

/** @typedef {MathExpression | string | number} MathOperand */
/**
 * @typedef {Object} ThemeToken
 * @property {(key: string | number | undefined) => MathExpression} borderWidth
 * @property {(key: string | number | undefined) => MathExpression} outlineWidth
 * @property {(key: string | number | undefined, defaultValue?: string | number) => MathExpression} size
 * @property {(key: string | number | undefined, defaultValue?: string | number) => MathExpression} space
 * @property {(key: string | undefined, defaultValue?: string) => { css(): string | undefined }} color
 */

var percentage = /^\s*[+-]?(?:\d+|\d*\.\d+)(?:e[+-]?\d+)?%\s*$/i;
var length = function length(value) {
  if (Number.isFinite(value)) {
    return pixelize$1(value);
  }
  if (value === '0') {
    return '0px';
  }
  return isCSSLength(value) || typeof value === 'string' && percentage.test(value) ? value : undefined;
};
var MathExpression = /*#__PURE__*/function () {
  function MathExpression(value) {
    _classCallCheck(this, MathExpression);
    /** @private @readonly */
    this._value = value;
    Object.freeze(this);
  }

  /** @private */
  return _createClass(MathExpression, [{
    key: "combine",
    value: function combine(operator, operand) {
      if (this._value === undefined) {
        return this;
      }
      var right = operand instanceof MathExpression ? operand.css() : length(operand);
      return right === undefined ? invalid : new MathExpression("calc(".concat(this._value, " ").concat(operator, " ").concat(right, ")"));
    }

    /** @param {MathOperand} value A CSS length, percentage, pixel count, or expression. @returns {MathExpression} */
  }, {
    key: "add",
    value: function add(value) {
      return this.combine('+', value);
    }

    /** @param {MathOperand} value A CSS length, percentage, pixel count, or expression. @returns {MathExpression} */
  }, {
    key: "sub",
    value: function sub(value) {
      return this.combine('-', value);
    }

    /** @returns {MathExpression} The expression with its sign reversed. */
  }, {
    key: "negate",
    value: function negate() {
      return this.scale(-1);
    }

    /** @param {number} factor A finite, unitless multiplier. @returns {MathExpression} */
  }, {
    key: "scale",
    value: function scale(factor) {
      if (this._value === undefined || !Number.isFinite(factor)) {
        return invalid;
      }
      return new MathExpression("calc(".concat(this._value, " * ").concat(factor, ")"));
    }

    /** @returns {string | undefined} CSS value, or undefined for missing tokens or unsupported operands. */
  }, {
    key: "css",
    value: function css() {
      return this._value;
    }
  }]);
}();
var invalid = new MathExpression(undefined);
var cssValue = function cssValue(theme, mode, scale, key, value) {
  if (theme.useCSSVariables) {
    var _getModeBindings$name, _getModeBindings, _getModeBindings$name2;
    var path = cssTokenPath(theme[scale], key);
    var name = toCSSVariable("".concat(scale, ".").concat(path), {
      prefix: theme.cssVariablePrefix
    });
    var variable = mode ? (_getModeBindings$name = (_getModeBindings = getModeBindings(theme.cssVariables)) === null || _getModeBindings === void 0 ? void 0 : (_getModeBindings$name2 = _getModeBindings[name]) === null || _getModeBindings$name2 === void 0 ? void 0 : _getModeBindings$name2[mode]) !== null && _getModeBindings$name !== void 0 ? _getModeBindings$name : name : name;
    if (typeof theme.cssVariables[variable] === 'string') {
      return "var(".concat(variable, ")");
    }
  }
  return value;
};
var createLengthExpression = function createLengthExpression(theme, mode, scale, key, defaultValue) {
  var _entry$main, _entry;
  var validKey = typeof key === 'string' ? key.length > 0 : Number.isFinite(key);
  var entry = validKey ? get(theme[scale], key) : undefined;
  if (validKey && entry === undefined && (scale === 'borderWidth' || scale === 'outlineWidth') && key !== 'none') {
    scale = 'size';
    entry = get(theme.size, key);
  }
  if (entry === undefined) {
    var fallback = length(defaultValue);
    return fallback === undefined ? invalid : new MathExpression(fallback);
  }
  var raw = (_entry$main = (_entry = entry) === null || _entry === void 0 ? void 0 : _entry.main) !== null && _entry$main !== void 0 ? _entry$main : entry;
  var value = length(raw);
  if (value === undefined) {
    return invalid;
  }
  // Numeric custom properties are unitless. Use the pixel length instead.
  var css = typeof raw === 'string' && raw !== '0' ? cssValue(theme, mode, scale, key, value) : value;
  return new MathExpression(css);
};

// Match width longhands, but use a length for zero inside calc().
var createWidthExpression = function createWidthExpression(theme, mode, scale, key) {
  if (key === 0 || key === '0') {
    return new MathExpression('0px');
  }
  if (isCSSLength(key) && !/q\s*$/i.test(key)) {
    return new MathExpression(key);
  }
  return createLengthExpression(theme, mode, scale, key, key);
};

/**
 * @param {ThemeScales} theme
 * @param {'light' | 'dark'} [mode]
 * @returns {ThemeToken}
 */
var createThemeToken = function createThemeToken(theme, mode) {
  return Object.freeze({
    borderWidth: function borderWidth(key) {
      return createWidthExpression(theme, mode, 'borderWidth', key);
    },
    outlineWidth: function outlineWidth(key) {
      return createWidthExpression(theme, mode, 'outlineWidth', key);
    },
    size: function size(key, defaultValue) {
      return createLengthExpression(theme, mode, 'size', key, defaultValue);
    },
    space: function space(key, defaultValue) {
      return createLengthExpression(theme, mode, 'space', key, defaultValue);
    },
    color: function color(key, defaultValue) {
      var raw = typeof key === 'string' && key ? theme.get("color.".concat(key)) : undefined;
      var path = theme.useCSSVariables ? resolveColorPath(theme.color, key) : key;
      var value = typeof raw === 'string' ? cssValue(theme, mode, 'color', path, raw) : undefined;
      var fallback = raw === undefined && typeof defaultValue === 'string' ? defaultValue : undefined;
      return Object.freeze({
        css: function css() {
          return value !== null && value !== void 0 ? value : fallback;
        }
      });
    }
  });
};
var createThemeToken$1 = createThemeToken;

var defaultCSSVariablePrefix = 'tonic';
var defaultCSSVariableRootSelector = ':root';

/**
 * @typedef {Object} CSSVariableConfig
 * @property {string} [prefix='tonic'] - Custom prefix for CSS variables.
 * @property {string} [rootSelector=':root'] - Root selector where CSS variables are defined.
 */

/**
 * @typedef {Object} CreateThemeOptions
 * @property {CSSVariableConfig} [cssVariables={}] - CSS variables configuration. CSS variables are generated by default. To apply them at runtime, pass `useCSSVariables` to `TonicProvider`.
 */

/** @typedef {import('./breakpoint-types').ThemeOverrides} ThemeOverrides */

/**
 * Creates a theme object with CSS variable configuration.
 *
 * To enable CSS variables, pass `useCSSVariables` to `TonicProvider`:
 * ```jsx
 * <TonicProvider theme={theme} useCSSVariables>
 *   {children}
 * </TonicProvider>
 * ```
 *
 * @template {[options?: CreateThemeOptions & ThemeOverrides, ...args: ThemeOverrides[]]} Options
 * @param {Options} input - Theme configuration and additional overrides.
 * @returns {import('./breakpoint-types').CreatedTheme<Options>} The created theme object with CSS variables, prefix, and root selector.
 */
var createTheme = function createTheme() {
  var _cssVariableConfig$pr, _cssVariableConfig$ro;
  // Only enumerable own options are overrides. In particular, never read a hidden alias.
  var first = _objectSpread2$5({}, arguments.length <= 0 ? undefined : arguments[0]);
  var cssVariableConfig = first.cssVariables;
  delete first.cssVariables;
  if (typeof cssVariableConfig === 'boolean') {
    console.warn('[Tonic UI] The "cssVariables" option in createTheme() no longer accepts a boolean value.\n' + '\n' + 'To enable CSS variables, you should pass "useCSSVariables" to TonicProvider:\n' + '  <TonicProvider theme={theme} useCSSVariables>\n' + '\n' + 'To customize CSS variable configuration, pass a configuration object:\n' + '  createTheme({ cssVariables: { prefix: "tonic", rootSelector: ":root" } })');
  }
  var _tonicTheme$breakpoin = defaultTheme$1.breakpoints,
    values = _tonicTheme$breakpoin.values,
    unit = _tonicTheme$breakpoin.unit;
  /** @type {ThemeScales} */
  var theme = Object.fromEntries(Object.entries(defaultTheme$1).filter(function (_ref) {
    var _ref2 = _slicedToArray$4(_ref, 1),
      key = _ref2[0];
    return key !== 'breakpoints' && key !== 'containerQueries';
  }));
  for (var i = 0; i < arguments.length; i++) {
    var scales = i === 0 ? first : _objectSpread2$5({}, i < 0 || arguments.length <= i ? undefined : arguments[i]);
    var _breakpoints = scales.breakpoints;
    delete scales.breakpoints;
    if (_breakpoints !== undefined) {
      if (_breakpoints === null || _typeof$3(_breakpoints) !== 'object' || Array.isArray(_breakpoints)) {
        throw new TypeError('[Tonic UI] breakpoints must be an options object.');
      }
      if (_breakpoints.values !== undefined) {
        var _breakpoints$unit;
        values = _breakpoints.values;
        unit = (_breakpoints$unit = _breakpoints.unit) !== null && _breakpoints$unit !== void 0 ? _breakpoints$unit : 'px';
      } else if (_breakpoints.unit !== undefined) {
        unit = _breakpoints.unit;
      }
    }
    delete scales.containerQueries;
    theme = merge(theme, normalizeThemeKeys(scales));
  }
  var breakpoints = createBreakpoints({
    values: values,
    unit: unit
  });
  var containerQueries = createContainerQueries(breakpoints);
  theme.breakpoints = breakpoints;
  theme.containerQueries = containerQueries;

  // Resolve token references before attaching the same immutable snapshot to every mode.
  var mainReferences = new WeakMap();
  theme = resolveTheme(theme, mainReferences);
  var queryDescriptors = {
    breakpoints: {
      value: breakpoints,
      enumerable: true,
      writable: false,
      configurable: false
    },
    containerQueries: {
      value: containerQueries,
      enumerable: true,
      writable: false,
      configurable: false
    }
  };
  for (var _i = 0, _arr = [theme, theme.toColorMode('light'), theme.toColorMode('dark')]; _i < _arr.length; _i++) {
    var variant = _arr[_i];
    Object.defineProperties(variant, queryDescriptors);
    Object.defineProperty(variant, 'withColorMode', {
      value: theme.toColorMode
    });
    Object.defineProperty(variant, 'token', {
      value: createThemeToken$1(variant === theme ? theme.toColorMode() : variant)
    });
  }

  // Configure the prefix and root selector for CSS variables
  var cssVariablePrefix = (_cssVariableConfig$pr = cssVariableConfig === null || cssVariableConfig === void 0 ? void 0 : cssVariableConfig.prefix) !== null && _cssVariableConfig$pr !== void 0 ? _cssVariableConfig$pr : defaultCSSVariablePrefix;
  var rootSelector = (_cssVariableConfig$ro = cssVariableConfig === null || cssVariableConfig === void 0 ? void 0 : cssVariableConfig.rootSelector) !== null && _cssVariableConfig$ro !== void 0 ? _cssVariableConfig$ro : defaultCSSVariableRootSelector;

  // Generate a theme object filtered to include only scales supported by CSS variables
  var cssVariableScales = Object.keys(defaultTheme$1);
  var cssVariableTheme = Object.fromEntries(Object.entries(ensurePlainObject(theme)).filter(function (_ref3) {
    var _ref4 = _slicedToArray$4(_ref3, 1),
      key = _ref4[0];
    return cssVariableScales.includes(key);
  }));

  // Create CSS variables with the appropriate prefix (preserve _dark/_light structure for CSS variables)
  // Frozen so the shared map cannot be mutated by consumers — it's a flat name→value map, so a shallow freeze suffices.
  var cssVariables = Object.freeze(mapThemeToCSSVariables(cssVariableTheme, {
    prefix: cssVariablePrefix,
    mainReferences: mainReferences
  }));
  Object.defineProperties(theme, _defineProperty$5(_defineProperty$5(_defineProperty$5(_defineProperty$5({}, TONIC_THEME, {
    value: true,
    enumerable: false
  }), "cssVariablePrefix", {
    value: cssVariablePrefix,
    enumerable: true
  }), "cssVariables", {
    value: cssVariables,
    enumerable: true
  }), "rootSelector", {
    value: rootSelector,
    enumerable: true
  }));
  return theme;
};
var createTheme$1 = createTheme;

var theme$1 = createTheme$1();
var defaultTheme = theme$1;

var ThemeProvider = function ThemeProvider(_ref) {
  var children = _ref.children,
    themeProp = _ref.theme,
    _ref$useCSSVariables = _ref.useCSSVariables,
    useCSSVariables = _ref$useCSSVariables === void 0 ? false : _ref$useCSSVariables;
  var baseTheme = __mf_34(function () {
    if (isNullish(themeProp)) {
      return defaultTheme;
    }
    return themeProp[TONIC_THEME] === true ? themeProp : createTheme$1(themeProp);
  }, [themeProp]);
  var theme = __mf_34(function () {
    var modeViews = new Map();
    var withColorMode = function withColorMode(mode) {
      return toColorMode(mode, true);
    };
    var toColorMode = function toColorMode() {
      var colorMode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'light';
      var explicit = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      var fixedMode = explicit && useCSSVariables ? colorMode : undefined;
      var key = fixedMode ? "fixed-".concat(colorMode) : colorMode;
      var cached = modeViews.get(key);
      if (cached) {
        return cached;
      }

      // Keep provider settings off the shared mode view and preserve its non-enumerable helpers.
      var resolved = baseTheme.toColorMode(colorMode);
      var descriptors = Object.getOwnPropertyDescriptors(resolved);
      descriptors.useCSSVariables = {
        value: useCSSVariables,
        enumerable: true
      };
      var view = new Proxy({}, {
        get: function get(target, key, receiver) {
          return Reflect.has(target, key) ? Reflect.get(target, key, receiver) : resolved[key];
        }
      });
      descriptors.toColorMode = {
        value: toColorMode
      };
      descriptors.withColorMode = {
        value: withColorMode
      };
      descriptors.token = {
        value: createThemeToken$1(view, fixedMode)
      };
      Object.defineProperties(view, descriptors);
      modeViews.set(key, view);
      return view;
    };

    // Emotion spreads object themes, which drops the aliases and query descriptors.
    // Use its callback form to carry the descriptors through the final shallow merge.
    var descriptors = {
      breakpoints: Object.getOwnPropertyDescriptor(baseTheme, 'breakpoints'),
      containerQueries: Object.getOwnPropertyDescriptor(baseTheme, 'containerQueries'),
      withColorMode: {
        value: withColorMode
      },
      token: {
        value: toColorMode().token
      }
    };
    return function (outer) {
      var merged = _objectSpread2$5(_objectSpread2$5(_objectSpread2$5({}, outer), baseTheme), {}, {
        useCSSVariables: useCSSVariables,
        toColorMode: toColorMode
      });
      Object.defineProperties(merged, descriptors);
      return attachDeprecatedThemeKeys(merged);
    };
  }, [baseTheme, useCSSVariables]);
  return jsx$1(ThemeProvider$2, {
    theme: theme,
    children: jsx$1(DefaultPropsProvider$1, {
      value: baseTheme.components,
      children: children
    })
  });
};
ThemeProvider.displayName = 'ThemeProvider';
var ThemeProvider$1 = ThemeProvider;

var _excluded = ["children", "colorMode", "colorStyle", "environment", "theme", "useCSSBaseline", "useCSSVariables"];
var TonicProvider = function TonicProvider2(_ref) {
  var children = _ref.children, _ref$colorMode = _ref.colorMode, colorModeProps = _ref$colorMode === void 0 ? {} : _ref$colorMode, _ref$colorStyle = _ref.colorStyle, colorStyleProps = _ref$colorStyle === void 0 ? {} : _ref$colorStyle, _ref$environment = _ref.environment, environmentProps = _ref$environment === void 0 ? {} : _ref$environment, theme = _ref.theme, _ref$useCSSBaseline = _ref.useCSSBaseline, useCSSBaseline = _ref$useCSSBaseline === void 0 ? false : _ref$useCSSBaseline, _ref$useCSSVariables = _ref.useCSSVariables, useCSSVariables = _ref$useCSSVariables === void 0 ? false : _ref$useCSSVariables; _objectWithoutProperties$1(_ref, _excluded);
  useOnceWhen$1(function() {
    console.error('TonicProvider: "useCssBaseline" is not a valid prop. Did you mean "useCSSBaseline"?');
  }, false);
  useOnceWhen$1(function() {
    console.error('TonicProvider: "useCssVariables" is not a valid prop. Did you mean "useCSSVariables"?');
  }, false);
  useOnceWhen$1(function() {
    console.error('TonicProvider: "colorMode" prop must be an object if provided.');
  }, !isPlainObject$1(colorModeProps));
  useOnceWhen$1(function() {
    console.error('TonicProvider: "colorStyle" prop must be an object if provided.');
  }, !isPlainObject$1(colorStyleProps));
  useOnceWhen$1(function() {
    console.error('TonicProvider: "environment" prop must be an object if provided.');
  }, !isPlainObject$1(environmentProps));
  useOnceWhen$1(function() {
    console.error('TonicProvider: "theme" prop should be created using createTheme() for optimal performance. Pass a stable reference to avoid re-running createTheme() on every render.');
  }, false);
  return (
    // useCSSVariables serves two purposes:
    // 1. Pass to ThemeProvider to inject into the theme — styled-system reads theme.useCSSVariables
    //    to decide whether to output var(--tonic-...) references instead of raw token values.
    // 2. Render <CSSVariables />, which injects the CSS variable definitions into the DOM.
    jsx$1(EnvironmentProvider$1, _objectSpread2$5(_objectSpread2$5({}, environmentProps), {}, {
      children: jsxs(ThemeProvider$1, {
        theme,
        useCSSVariables,
        children: [!!useCSSBaseline && jsx$1(CSSBaseline$1, {}), !!useCSSVariables && jsx$1(CSSVariables$1, {}), jsx$1(ColorModeProvider$1, _objectSpread2$5(_objectSpread2$5({}, colorModeProps), {}, {
          children: jsx$1(ColorStyleProvider$1, _objectSpread2$5(_objectSpread2$5({}, colorStyleProps), {}, {
            children
          }))
        }))]
      })
    }))
  );
};
var TonicProvider$1 = TonicProvider;

function GlobalStyles() {
  const [colorMode] = useColorMode$1();
  const theme = useTheme$1();
  const scrollbarTrackColor = theme.get("color.component.scrollbar.track.enabled");
  const scrollbarTrackHoverColor = theme.get("color.component.scrollbar.track.hovered");
  const scrollbarThumbColor = theme.get("color.component.scrollbar.thumb.enabled");
  const scrollbarThumbHoverColor = theme.get("color.component.scrollbar.thumb.hovered");
  return /* @__PURE__ */ __mf_1(
    Global,
    {
      styles: css`
        :root, :host {
          color-scheme: ${colorMode};
        }
        #root {
          height: 100%;
        }
        :focus:not(:focus-visible) {
          outline: none;
        }
        body {
          font-size: ${theme.get("fontSize.sm")};
          line-height: ${theme.get("lineHeight.sm")};
        }

        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background-color: ${scrollbarTrackColor};
        }
        ::-webkit-scrollbar-track:hover {
          background-color: ${scrollbarTrackHoverColor};
        }
        ::-webkit-scrollbar-thumb {
          background-color: ${scrollbarThumbColor};
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: ${scrollbarThumbHoverColor};
        }
      `
    }
  );
}

const MENU_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: WindowListIcon },
  { key: "inventory", label: "Inventory", icon: TaskListOIcon }
];
function SideMenuItem({ item, isActive, onSelect }) {
  const Icon = item.icon;
  return /* @__PURE__ */ __mf_2(
    ButtonBox$1,
    {
      "aria-current": isActive ? "page" : void 0,
      sx: {
        display: "flex",
        alignItems: "center",
        columnGap: "2x",
        width: "100%",
        px: "3x",
        py: "2x",
        cursor: "pointer",
        textAlign: "left",
        fontSize: "sm",
        backgroundColor: isActive ? "action.selected" : "transparent",
        color: isActive ? "text.accent" : "text.secondary",
        _hover: {
          backgroundColor: isActive ? "action.selectedHovered" : "action.hovered"
        }
      },
      onClick: () => onSelect(item.key),
      children: [
        /* @__PURE__ */ __mf_1(Icon, {}),
        /* @__PURE__ */ __mf_1(Text$1, { children: item.label })
      ]
    }
  );
}
function Layout({ label, activeView, onSelectView, children }) {
  return /* @__PURE__ */ __mf_2(
    Flex$1,
    {
      sx: {
        flexDirection: "column",
        height: "100%",
        backgroundColor: "background.low",
        color: "text.primary"
      },
      children: [
        /* @__PURE__ */ __mf_1(
          Flex$1,
          {
            as: "header",
            sx: {
              alignItems: "center",
              columnGap: "3x",
              px: "4x",
              py: "3x",
              borderBottomStyle: "solid",
              borderBottomWidth: "1q",
              borderColor: "border.secondary",
              backgroundColor: "background.high"
            },
            children: /* @__PURE__ */ __mf_1(
              Text$1,
              {
                sx: {
                  fontSize: "md",
                  fontWeight: "bold"
                },
                children: label
              }
            )
          }
        ),
        /* @__PURE__ */ __mf_2(Flex$1, { flex: "auto", minHeight: 0, children: [
          /* @__PURE__ */ __mf_1(
            Box,
            {
              as: "nav",
              sx: {
                width: 180,
                flex: "none",
                borderRightStyle: "solid",
                borderRightWidth: "1q",
                borderColor: "border.secondary",
                backgroundColor: "background.high"
              },
              children: /* @__PURE__ */ __mf_1(
                Flex$1,
                {
                  sx: {
                    flexDirection: "column"
                  },
                  children: MENU_ITEMS.map((item) => /* @__PURE__ */ __mf_1(
                    SideMenuItem,
                    {
                      item,
                      isActive: activeView === item.key,
                      onSelect: onSelectView
                    },
                    item.key
                  ))
                }
              )
            }
          ),
          /* @__PURE__ */ __mf_1(
            Box,
            {
              as: "main",
              sx: {
                flex: "auto",
                minWidth: 0,
                minHeight: 0,
                overflowY: "auto"
              },
              children
            }
          )
        ] })
      ]
    }
  );
}

function LoadingSlot() {
  return /* @__PURE__ */ __mf_1(Box, { sx: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%", p: "8x" }, children: /* @__PURE__ */ __mf_1(Spinner$1, {}) });
}
function createRemote(importFactory) {
  const LazyComponent = __mf_18(importFactory);
  return function RemoteComponent(props) {
    return /* @__PURE__ */ __mf_1(__mf_7, { fallback: /* @__PURE__ */ __mf_1(LoadingSlot, {}), children: /* @__PURE__ */ __mf_1(LazyComponent, { ...props }) });
  };
}

const WidgetUpdates = createRemote(() => __vitePreload(() => import('./virtual_mf___mfe_internal__mfe_shell__loadRemote__widget_updates_mf_1_main__loadRemote__-B47pzvai.js').then(n => n.v),true              ?[]:void 0).then(function(__mf_m__) {
  var __mf_pending__ = __mf_m__ && __mf_m__.__mf_remote_pending;
  var __mf_ready__ = __mf_pending__ && typeof __mf_pending__.then === "function"
    ? __mf_pending__.then(function(__mf_resolved__) { return __mf_resolved__ || __mf_m__; })
    : Promise.resolve(__mf_m__);
  return __mf_ready__.then(function(__mf_m__) {
  if (!__mf_m__ || !__mf_m__.__moduleExports) {
    if (__mf_m__ && __mf_m__.default && typeof __mf_m__.default === "object" && __mf_m__.default.__esModule) {
      var __mf_nested_e__ = __mf_m__.default;
      var __mf_nested_ns__ = Object.create(null);
      Object.defineProperty(__mf_nested_ns__, Symbol.toStringTag, { value: "Module" });
      Object.keys(__mf_nested_e__).forEach(function(k) { if (k !== "__esModule") __mf_nested_ns__[k] = __mf_nested_e__[k]; });
      if ("default" in __mf_nested_e__) __mf_nested_ns__.default = __mf_nested_e__.default;
      return __mf_nested_ns__;
    }
    var __mf_flat_ns__ = Object.create(null);
    Object.defineProperty(__mf_flat_ns__, Symbol.toStringTag, { value: "Module" });
    var __mf_src__ = __mf_m__;
    if (__mf_src__ && __mf_src__.default && typeof __mf_src__.default === "object" && __mf_src__.default.__esModule) __mf_src__ = __mf_src__.default;
    if (__mf_src__) {
      Object.keys(__mf_src__).forEach(function(k) { if (k !== "__esModule") __mf_flat_ns__[k] = __mf_src__[k]; });
      __mf_flat_ns__.default = "default" in __mf_src__ ? __mf_src__.default : __mf_src__;
    }
    return __mf_flat_ns__;
  }
  var __mf_ns__ = Object.create(null);
  Object.defineProperty(__mf_ns__, Symbol.toStringTag, { value: "Module" });
  var __mf_e__ = __mf_m__.__moduleExports;
  if (__mf_e__ && __mf_e__.default && typeof __mf_e__.default === "object" && __mf_e__.default.__esModule) __mf_e__ = __mf_e__.default;
  Object.keys(__mf_e__).forEach(function(k) { if (k !== "__esModule") __mf_ns__[k] = __mf_e__[k]; });
  if ("default" in __mf_e__) __mf_ns__.default = __mf_e__.default;
  else if ("default" in __mf_m__) __mf_ns__.default = __mf_m__.default;
  return __mf_ns__;
  });
}));
const WidgetOS = createRemote(() => __vitePreload(() => import('./virtual_mf___mfe_internal__mfe_shell__loadRemote__widget_os_mf_1_main__loadRemote__-BYSj263e.js').then(n => n.v),true              ?[]:void 0).then(function(__mf_m__) {
  var __mf_pending__ = __mf_m__ && __mf_m__.__mf_remote_pending;
  var __mf_ready__ = __mf_pending__ && typeof __mf_pending__.then === "function"
    ? __mf_pending__.then(function(__mf_resolved__) { return __mf_resolved__ || __mf_m__; })
    : Promise.resolve(__mf_m__);
  return __mf_ready__.then(function(__mf_m__) {
  if (!__mf_m__ || !__mf_m__.__moduleExports) {
    if (__mf_m__ && __mf_m__.default && typeof __mf_m__.default === "object" && __mf_m__.default.__esModule) {
      var __mf_nested_e__ = __mf_m__.default;
      var __mf_nested_ns__ = Object.create(null);
      Object.defineProperty(__mf_nested_ns__, Symbol.toStringTag, { value: "Module" });
      Object.keys(__mf_nested_e__).forEach(function(k) { if (k !== "__esModule") __mf_nested_ns__[k] = __mf_nested_e__[k]; });
      if ("default" in __mf_nested_e__) __mf_nested_ns__.default = __mf_nested_e__.default;
      return __mf_nested_ns__;
    }
    var __mf_flat_ns__ = Object.create(null);
    Object.defineProperty(__mf_flat_ns__, Symbol.toStringTag, { value: "Module" });
    var __mf_src__ = __mf_m__;
    if (__mf_src__ && __mf_src__.default && typeof __mf_src__.default === "object" && __mf_src__.default.__esModule) __mf_src__ = __mf_src__.default;
    if (__mf_src__) {
      Object.keys(__mf_src__).forEach(function(k) { if (k !== "__esModule") __mf_flat_ns__[k] = __mf_src__[k]; });
      __mf_flat_ns__.default = "default" in __mf_src__ ? __mf_src__.default : __mf_src__;
    }
    return __mf_flat_ns__;
  }
  var __mf_ns__ = Object.create(null);
  Object.defineProperty(__mf_ns__, Symbol.toStringTag, { value: "Module" });
  var __mf_e__ = __mf_m__.__moduleExports;
  if (__mf_e__ && __mf_e__.default && typeof __mf_e__.default === "object" && __mf_e__.default.__esModule) __mf_e__ = __mf_e__.default;
  Object.keys(__mf_e__).forEach(function(k) { if (k !== "__esModule") __mf_ns__[k] = __mf_e__[k]; });
  if ("default" in __mf_e__) __mf_ns__.default = __mf_e__.default;
  else if ("default" in __mf_m__) __mf_ns__.default = __mf_m__.default;
  return __mf_ns__;
  });
}));
const InventoryView = createRemote(() => __vitePreload(() => import('./virtual_mf___mfe_internal__mfe_shell__loadRemote__inventory_mf_1_main__loadRemote__-YW5fEK0q.js').then(n => n.v),true              ?[]:void 0).then(function(__mf_m__) {
  var __mf_pending__ = __mf_m__ && __mf_m__.__mf_remote_pending;
  var __mf_ready__ = __mf_pending__ && typeof __mf_pending__.then === "function"
    ? __mf_pending__.then(function(__mf_resolved__) { return __mf_resolved__ || __mf_m__; })
    : Promise.resolve(__mf_m__);
  return __mf_ready__.then(function(__mf_m__) {
  if (!__mf_m__ || !__mf_m__.__moduleExports) {
    if (__mf_m__ && __mf_m__.default && typeof __mf_m__.default === "object" && __mf_m__.default.__esModule) {
      var __mf_nested_e__ = __mf_m__.default;
      var __mf_nested_ns__ = Object.create(null);
      Object.defineProperty(__mf_nested_ns__, Symbol.toStringTag, { value: "Module" });
      Object.keys(__mf_nested_e__).forEach(function(k) { if (k !== "__esModule") __mf_nested_ns__[k] = __mf_nested_e__[k]; });
      if ("default" in __mf_nested_e__) __mf_nested_ns__.default = __mf_nested_e__.default;
      return __mf_nested_ns__;
    }
    var __mf_flat_ns__ = Object.create(null);
    Object.defineProperty(__mf_flat_ns__, Symbol.toStringTag, { value: "Module" });
    var __mf_src__ = __mf_m__;
    if (__mf_src__ && __mf_src__.default && typeof __mf_src__.default === "object" && __mf_src__.default.__esModule) __mf_src__ = __mf_src__.default;
    if (__mf_src__) {
      Object.keys(__mf_src__).forEach(function(k) { if (k !== "__esModule") __mf_flat_ns__[k] = __mf_src__[k]; });
      __mf_flat_ns__.default = "default" in __mf_src__ ? __mf_src__.default : __mf_src__;
    }
    return __mf_flat_ns__;
  }
  var __mf_ns__ = Object.create(null);
  Object.defineProperty(__mf_ns__, Symbol.toStringTag, { value: "Module" });
  var __mf_e__ = __mf_m__.__moduleExports;
  if (__mf_e__ && __mf_e__.default && typeof __mf_e__.default === "object" && __mf_e__.default.__esModule) __mf_e__ = __mf_e__.default;
  Object.keys(__mf_e__).forEach(function(k) { if (k !== "__esModule") __mf_ns__[k] = __mf_e__[k]; });
  if ("default" in __mf_e__) __mf_ns__.default = __mf_e__.default;
  else if ("default" in __mf_m__) __mf_ns__.default = __mf_m__.default;
  return __mf_ns__;
  });
}));

const colorMode = localStorage.getItem("tonic-ui-color-mode") === "dark" ? "dark" : "light";
const theme = createTheme$1();
function DashboardView() {
  return /* @__PURE__ */ __mf_2(Flex$1, { sx: { flexWrap: "wrap", gap: "4x", p: "4x", alignItems: "flex-start" }, children: [
    /* @__PURE__ */ __mf_1(Box, { sx: { flex: "1 1 280px", height: 320 }, children: /* @__PURE__ */ __mf_1(WidgetUpdates, { colorMode }) }),
    /* @__PURE__ */ __mf_1(Box, { sx: { flex: "1 1 280px", height: 320 }, children: /* @__PURE__ */ __mf_1(WidgetOS, { colorMode }) })
  ] });
}
function App() {
  const [activeView, setActiveView] = __mf_38("dashboard");
  return /* @__PURE__ */ __mf_2(
    TonicProvider$1,
    {
      theme,
      colorMode: { value: colorMode },
      useCSSBaseline: true,
      children: [
        /* @__PURE__ */ __mf_1(GlobalStyles, {}),
        /* @__PURE__ */ __mf_2(
          Layout,
          {
            label: "Module Federation",
            activeView,
            onSelectView: setActiveView,
            children: [
              activeView === "dashboard" && /* @__PURE__ */ __mf_1(DashboardView, {}),
              activeView === "inventory" && /* @__PURE__ */ __mf_1(InventoryView, { colorMode })
            ]
          }
        )
      ]
    }
  );
}
__mf_0(document.getElementById("root")).render(/* @__PURE__ */ __mf_1(App, {}));
