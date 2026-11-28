var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);

// node_modules/handlebars/dist/cjs/handlebars/utils.js
var require_utils = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.extend = extend;
  exports.indexOf = indexOf;
  exports.escapeExpression = escapeExpression;
  exports.isEmpty = isEmpty;
  exports.createFrame = createFrame;
  exports.blockParams = blockParams;
  exports.appendContextPath = appendContextPath;
  var escape = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "`": "&#x60;",
    "=": "&#x3D;"
  };
  var badChars = /[&<>"'`=]/g;
  var possible = /[&<>"'`=]/;
  function escapeChar(chr) {
    return escape[chr];
  }
  function extend(obj) {
    for (var i = 1;i < arguments.length; i++) {
      for (var key in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], key)) {
          obj[key] = arguments[i][key];
        }
      }
    }
    return obj;
  }
  var toString = Object.prototype.toString;
  exports.toString = toString;
  var isFunction = function isFunction(value) {
    return typeof value === "function";
  };
  if (isFunction(/x/)) {
    exports.isFunction = isFunction = function(value) {
      return typeof value === "function" && toString.call(value) === "[object Function]";
    };
  }
  exports.isFunction = isFunction;
  var isArray = Array.isArray || function(value) {
    return value && typeof value === "object" ? toString.call(value) === "[object Array]" : false;
  };
  exports.isArray = isArray;
  function indexOf(array, value) {
    for (var i = 0, len = array.length;i < len; i++) {
      if (array[i] === value) {
        return i;
      }
    }
    return -1;
  }
  function escapeExpression(string) {
    if (typeof string !== "string") {
      if (string && string.toHTML) {
        return string.toHTML();
      } else if (string == null) {
        return "";
      } else if (!string) {
        return string + "";
      }
      string = "" + string;
    }
    if (!possible.test(string)) {
      return string;
    }
    return string.replace(badChars, escapeChar);
  }
  function isEmpty(value) {
    if (!value && value !== 0) {
      return true;
    } else if (isArray(value) && value.length === 0) {
      return true;
    } else {
      return false;
    }
  }
  function createFrame(object) {
    var frame = extend({}, object);
    frame._parent = object;
    return frame;
  }
  function blockParams(params, ids) {
    params.path = ids;
    return params;
  }
  function appendContextPath(contextPath, id) {
    return (contextPath ? contextPath + "." : "") + id;
  }
});

// node_modules/handlebars/dist/cjs/handlebars/exception.js
var require_exception = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var errorProps = ["description", "fileName", "lineNumber", "endLineNumber", "message", "name", "number", "stack"];
  function Exception(message, node) {
    var loc = node && node.loc, line = undefined, endLineNumber = undefined, column = undefined, endColumn = undefined;
    if (loc) {
      line = loc.start.line;
      endLineNumber = loc.end.line;
      column = loc.start.column;
      endColumn = loc.end.column;
      message += " - " + line + ":" + column;
    }
    var tmp = Error.prototype.constructor.call(this, message);
    for (var idx = 0;idx < errorProps.length; idx++) {
      this[errorProps[idx]] = tmp[errorProps[idx]];
    }
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, Exception);
    }
    try {
      if (loc) {
        this.lineNumber = line;
        this.endLineNumber = endLineNumber;
        if (Object.defineProperty) {
          Object.defineProperty(this, "column", {
            value: column,
            enumerable: true
          });
          Object.defineProperty(this, "endColumn", {
            value: endColumn,
            enumerable: true
          });
        } else {
          this.column = column;
          this.endColumn = endColumn;
        }
      }
    } catch (nop) {}
  }
  Exception.prototype = new Error;
  exports.default = Exception;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/block-helper-missing.js
var require_block_helper_missing = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var _utils = require_utils();
  exports.default = function(instance) {
    instance.registerHelper("blockHelperMissing", function(context, options) {
      var inverse = options.inverse, fn = options.fn;
      if (context === true) {
        return fn(this);
      } else if (context === false || context == null) {
        return inverse(this);
      } else if (_utils.isArray(context)) {
        if (context.length > 0) {
          if (options.ids) {
            options.ids = [options.name];
          }
          return instance.helpers.each(context, options);
        } else {
          return inverse(this);
        }
      } else {
        if (options.data && options.ids) {
          var data = _utils.createFrame(options.data);
          data.contextPath = _utils.appendContextPath(options.data.contextPath, options.name);
          options = { data };
        }
        return fn(context, options);
      }
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/each.js
var require_each = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _utils = require_utils();
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  exports.default = function(instance) {
    instance.registerHelper("each", function(context, options) {
      if (!options) {
        throw new _exception2["default"]("Must pass iterator to #each");
      }
      var { fn, inverse } = options, i = 0, ret = "", data = undefined, contextPath = undefined;
      if (options.data && options.ids) {
        contextPath = _utils.appendContextPath(options.data.contextPath, options.ids[0]) + ".";
      }
      if (_utils.isFunction(context)) {
        context = context.call(this);
      }
      if (options.data) {
        data = _utils.createFrame(options.data);
      }
      function execIteration(field, index, last) {
        if (data) {
          data.key = field;
          data.index = index;
          data.first = index === 0;
          data.last = !!last;
          if (contextPath) {
            data.contextPath = contextPath + field;
          }
        }
        ret = ret + fn(context[field], {
          data,
          blockParams: _utils.blockParams([context[field], field], [contextPath + field, null])
        });
      }
      if (context && typeof context === "object") {
        if (_utils.isArray(context)) {
          for (var j = context.length;i < j; i++) {
            if (i in context) {
              execIteration(i, i, i === context.length - 1);
            }
          }
        } else if (typeof Symbol === "function" && context[Symbol.iterator]) {
          var newContext = [];
          var iterator = context[Symbol.iterator]();
          for (var it = iterator.next();!it.done; it = iterator.next()) {
            newContext.push(it.value);
          }
          context = newContext;
          for (var j = context.length;i < j; i++) {
            execIteration(i, i, i === context.length - 1);
          }
        } else {
          (function() {
            var priorKey = undefined;
            Object.keys(context).forEach(function(key) {
              if (priorKey !== undefined) {
                execIteration(priorKey, i - 1);
              }
              priorKey = key;
              i++;
            });
            if (priorKey !== undefined) {
              execIteration(priorKey, i - 1, true);
            }
          })();
        }
      }
      if (i === 0) {
        ret = inverse(this);
      }
      return ret;
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/helper-missing.js
var require_helper_missing = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  exports.default = function(instance) {
    instance.registerHelper("helperMissing", function() {
      if (arguments.length === 1) {
        return;
      } else {
        throw new _exception2["default"]('Missing helper: "' + arguments[arguments.length - 1].name + '"');
      }
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/if.js
var require_if = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _utils = require_utils();
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  exports.default = function(instance) {
    instance.registerHelper("if", function(conditional, options) {
      if (arguments.length != 2) {
        throw new _exception2["default"]("#if requires exactly one argument");
      }
      if (_utils.isFunction(conditional)) {
        conditional = conditional.call(this);
      }
      if (!options.hash.includeZero && !conditional || _utils.isEmpty(conditional)) {
        return options.inverse(this);
      } else {
        return options.fn(this);
      }
    });
    instance.registerHelper("unless", function(conditional, options) {
      if (arguments.length != 2) {
        throw new _exception2["default"]("#unless requires exactly one argument");
      }
      return instance.helpers["if"].call(this, conditional, {
        fn: options.inverse,
        inverse: options.fn,
        hash: options.hash
      });
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/log.js
var require_log = __commonJS(function(exports, module) {
  exports.__esModule = true;
  exports.default = function(instance) {
    instance.registerHelper("log", function() {
      var args = [undefined], options = arguments[arguments.length - 1];
      for (var i = 0;i < arguments.length - 1; i++) {
        args.push(arguments[i]);
      }
      var level = 1;
      if (options.hash.level != null) {
        level = options.hash.level;
      } else if (options.data && options.data.level != null) {
        level = options.data.level;
      }
      args[0] = level;
      instance.log.apply(instance, args);
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/lookup.js
var require_lookup = __commonJS(function(exports, module) {
  exports.__esModule = true;
  exports.default = function(instance) {
    instance.registerHelper("lookup", function(obj, field, options) {
      if (!obj) {
        return obj;
      }
      return options.lookupProperty(obj, field);
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers/with.js
var require_with = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _utils = require_utils();
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  exports.default = function(instance) {
    instance.registerHelper("with", function(context, options) {
      if (arguments.length != 2) {
        throw new _exception2["default"]("#with requires exactly one argument");
      }
      if (_utils.isFunction(context)) {
        context = context.call(this);
      }
      var fn = options.fn;
      if (!_utils.isEmpty(context)) {
        var data = options.data;
        if (options.data && options.ids) {
          data = _utils.createFrame(options.data);
          data.contextPath = _utils.appendContextPath(options.data.contextPath, options.ids[0]);
        }
        return fn(context, {
          data,
          blockParams: _utils.blockParams([context], [data && data.contextPath])
        });
      } else {
        return options.inverse(this);
      }
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/helpers.js
var require_helpers = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.registerDefaultHelpers = registerDefaultHelpers;
  exports.moveHelperToHooks = moveHelperToHooks;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _helpersBlockHelperMissing = require_block_helper_missing();
  var _helpersBlockHelperMissing2 = _interopRequireDefault(_helpersBlockHelperMissing);
  var _helpersEach = require_each();
  var _helpersEach2 = _interopRequireDefault(_helpersEach);
  var _helpersHelperMissing = require_helper_missing();
  var _helpersHelperMissing2 = _interopRequireDefault(_helpersHelperMissing);
  var _helpersIf = require_if();
  var _helpersIf2 = _interopRequireDefault(_helpersIf);
  var _helpersLog = require_log();
  var _helpersLog2 = _interopRequireDefault(_helpersLog);
  var _helpersLookup = require_lookup();
  var _helpersLookup2 = _interopRequireDefault(_helpersLookup);
  var _helpersWith = require_with();
  var _helpersWith2 = _interopRequireDefault(_helpersWith);
  function registerDefaultHelpers(instance) {
    _helpersBlockHelperMissing2["default"](instance);
    _helpersEach2["default"](instance);
    _helpersHelperMissing2["default"](instance);
    _helpersIf2["default"](instance);
    _helpersLog2["default"](instance);
    _helpersLookup2["default"](instance);
    _helpersWith2["default"](instance);
  }
  function moveHelperToHooks(instance, helperName, keepHelper) {
    if (instance.helpers[helperName]) {
      instance.hooks[helperName] = instance.helpers[helperName];
      if (!keepHelper) {
        delete instance.helpers[helperName];
      }
    }
  }
});

// node_modules/handlebars/dist/cjs/handlebars/decorators/inline.js
var require_inline = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var _utils = require_utils();
  exports.default = function(instance) {
    instance.registerDecorator("inline", function(fn, props, container, options) {
      var ret = fn;
      if (!props.partials) {
        props.partials = {};
        ret = function(context, options) {
          var original = container.partials;
          container.partials = _utils.extend({}, original, props.partials);
          var ret = fn(context, options);
          container.partials = original;
          return ret;
        };
      }
      props.partials[options.args[0]] = options.fn;
      return ret;
    });
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/decorators.js
var require_decorators = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.registerDefaultDecorators = registerDefaultDecorators;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _decoratorsInline = require_inline();
  var _decoratorsInline2 = _interopRequireDefault(_decoratorsInline);
  function registerDefaultDecorators(instance) {
    _decoratorsInline2["default"](instance);
  }
});

// node_modules/handlebars/dist/cjs/handlebars/logger.js
var require_logger = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var _utils = require_utils();
  var logger = {
    methodMap: ["debug", "info", "warn", "error"],
    level: "info",
    lookupLevel: function lookupLevel(level) {
      if (typeof level === "string") {
        var levelMap = _utils.indexOf(logger.methodMap, level.toLowerCase());
        if (levelMap >= 0) {
          level = levelMap;
        } else {
          level = parseInt(level, 10);
        }
      }
      return level;
    },
    log: function log(level) {
      level = logger.lookupLevel(level);
      if (typeof console !== "undefined" && logger.lookupLevel(logger.level) <= level) {
        var method = logger.methodMap[level];
        if (!console[method]) {
          method = "log";
        }
        for (var _len = arguments.length, message = Array(_len > 1 ? _len - 1 : 0), _key = 1;_key < _len; _key++) {
          message[_key - 1] = arguments[_key];
        }
        console[method].apply(console, message);
      }
    }
  };
  exports.default = logger;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/internal/create-new-lookup-object.js
var require_create_new_lookup_object = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.createNewLookupObject = createNewLookupObject;
  var _utils = require_utils();
  function createNewLookupObject() {
    for (var _len = arguments.length, sources = Array(_len), _key = 0;_key < _len; _key++) {
      sources[_key] = arguments[_key];
    }
    return _utils.extend.apply(undefined, [Object.create(null)].concat(sources));
  }
});

// node_modules/handlebars/dist/cjs/handlebars/internal/proto-access.js
var require_proto_access = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.createProtoAccessControl = createProtoAccessControl;
  exports.resultIsAllowed = resultIsAllowed;
  exports.resetLoggedProperties = resetLoggedProperties;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _createNewLookupObject = require_create_new_lookup_object();
  var _logger = require_logger();
  var _logger2 = _interopRequireDefault(_logger);
  var loggedProperties = Object.create(null);
  function createProtoAccessControl(runtimeOptions) {
    var defaultMethodWhiteList = Object.create(null);
    defaultMethodWhiteList["constructor"] = false;
    defaultMethodWhiteList["__defineGetter__"] = false;
    defaultMethodWhiteList["__defineSetter__"] = false;
    defaultMethodWhiteList["__lookupGetter__"] = false;
    var defaultPropertyWhiteList = Object.create(null);
    defaultPropertyWhiteList["__proto__"] = false;
    return {
      properties: {
        whitelist: _createNewLookupObject.createNewLookupObject(defaultPropertyWhiteList, runtimeOptions.allowedProtoProperties),
        defaultValue: runtimeOptions.allowProtoPropertiesByDefault
      },
      methods: {
        whitelist: _createNewLookupObject.createNewLookupObject(defaultMethodWhiteList, runtimeOptions.allowedProtoMethods),
        defaultValue: runtimeOptions.allowProtoMethodsByDefault
      }
    };
  }
  function resultIsAllowed(result, protoAccessControl, propertyName) {
    if (typeof result === "function") {
      return checkWhiteList(protoAccessControl.methods, propertyName);
    } else {
      return checkWhiteList(protoAccessControl.properties, propertyName);
    }
  }
  function checkWhiteList(protoAccessControlForType, propertyName) {
    if (protoAccessControlForType.whitelist[propertyName] !== undefined) {
      return protoAccessControlForType.whitelist[propertyName] === true;
    }
    if (protoAccessControlForType.defaultValue !== undefined) {
      return protoAccessControlForType.defaultValue;
    }
    logUnexpecedPropertyAccessOnce(propertyName);
    return false;
  }
  function logUnexpecedPropertyAccessOnce(propertyName) {
    if (loggedProperties[propertyName] !== true) {
      loggedProperties[propertyName] = true;
      _logger2["default"].log("error", 'Handlebars: Access has been denied to resolve the property "' + propertyName + `" because it is not an "own property" of its parent.
` + `You can add a runtime option to disable the check or this warning:
` + "See https://handlebarsjs.com/api-reference/runtime-options.html#options-to-control-prototype-access for details");
    }
  }
  function resetLoggedProperties() {
    Object.keys(loggedProperties).forEach(function(propertyName) {
      delete loggedProperties[propertyName];
    });
  }
});

// node_modules/handlebars/dist/cjs/handlebars/base.js
var require_base = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.HandlebarsEnvironment = HandlebarsEnvironment;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _utils = require_utils();
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  var _helpers = require_helpers();
  var _decorators = require_decorators();
  var _logger = require_logger();
  var _logger2 = _interopRequireDefault(_logger);
  var _internalProtoAccess = require_proto_access();
  var VERSION = "4.7.8";
  exports.VERSION = VERSION;
  var COMPILER_REVISION = 8;
  exports.COMPILER_REVISION = COMPILER_REVISION;
  var LAST_COMPATIBLE_COMPILER_REVISION = 7;
  exports.LAST_COMPATIBLE_COMPILER_REVISION = LAST_COMPATIBLE_COMPILER_REVISION;
  var REVISION_CHANGES = {
    1: "<= 1.0.rc.2",
    2: "== 1.0.0-rc.3",
    3: "== 1.0.0-rc.4",
    4: "== 1.x.x",
    5: "== 2.0.0-alpha.x",
    6: ">= 2.0.0-beta.1",
    7: ">= 4.0.0 <4.3.0",
    8: ">= 4.3.0"
  };
  exports.REVISION_CHANGES = REVISION_CHANGES;
  var objectType = "[object Object]";
  function HandlebarsEnvironment(helpers, partials, decorators) {
    this.helpers = helpers || {};
    this.partials = partials || {};
    this.decorators = decorators || {};
    _helpers.registerDefaultHelpers(this);
    _decorators.registerDefaultDecorators(this);
  }
  HandlebarsEnvironment.prototype = {
    constructor: HandlebarsEnvironment,
    logger: _logger2["default"],
    log: _logger2["default"].log,
    registerHelper: function registerHelper(name, fn) {
      if (_utils.toString.call(name) === objectType) {
        if (fn) {
          throw new _exception2["default"]("Arg not supported with multiple helpers");
        }
        _utils.extend(this.helpers, name);
      } else {
        this.helpers[name] = fn;
      }
    },
    unregisterHelper: function unregisterHelper(name) {
      delete this.helpers[name];
    },
    registerPartial: function registerPartial(name, partial) {
      if (_utils.toString.call(name) === objectType) {
        _utils.extend(this.partials, name);
      } else {
        if (typeof partial === "undefined") {
          throw new _exception2["default"]('Attempting to register a partial called "' + name + '" as undefined');
        }
        this.partials[name] = partial;
      }
    },
    unregisterPartial: function unregisterPartial(name) {
      delete this.partials[name];
    },
    registerDecorator: function registerDecorator(name, fn) {
      if (_utils.toString.call(name) === objectType) {
        if (fn) {
          throw new _exception2["default"]("Arg not supported with multiple decorators");
        }
        _utils.extend(this.decorators, name);
      } else {
        this.decorators[name] = fn;
      }
    },
    unregisterDecorator: function unregisterDecorator(name) {
      delete this.decorators[name];
    },
    resetLoggedPropertyAccesses: function resetLoggedPropertyAccesses() {
      _internalProtoAccess.resetLoggedProperties();
    }
  };
  var log = _logger2["default"].log;
  exports.log = log;
  exports.createFrame = _utils.createFrame;
  exports.logger = _logger2["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/safe-string.js
var require_safe_string = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function SafeString(string) {
    this.string = string;
  }
  SafeString.prototype.toString = SafeString.prototype.toHTML = function() {
    return "" + this.string;
  };
  exports.default = SafeString;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/internal/wrapHelper.js
var require_wrapHelper = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.wrapHelper = wrapHelper;
  function wrapHelper(helper, transformOptionsFn) {
    if (typeof helper !== "function") {
      return helper;
    }
    var wrapper = function wrapper() {
      var options = arguments[arguments.length - 1];
      arguments[arguments.length - 1] = transformOptionsFn(options);
      return helper.apply(this, arguments);
    };
    return wrapper;
  }
});

// node_modules/handlebars/dist/cjs/handlebars/runtime.js
var require_runtime = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.checkRevision = checkRevision;
  exports.template = template;
  exports.wrapProgram = wrapProgram;
  exports.resolvePartial = resolvePartial;
  exports.invokePartial = invokePartial;
  exports.noop = noop;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};
      if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key))
            newObj[key] = obj[key];
        }
      }
      newObj["default"] = obj;
      return newObj;
    }
  }
  var _utils = require_utils();
  var Utils = _interopRequireWildcard(_utils);
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  var _base = require_base();
  var _helpers = require_helpers();
  var _internalWrapHelper = require_wrapHelper();
  var _internalProtoAccess = require_proto_access();
  function checkRevision(compilerInfo) {
    var compilerRevision = compilerInfo && compilerInfo[0] || 1, currentRevision = _base.COMPILER_REVISION;
    if (compilerRevision >= _base.LAST_COMPATIBLE_COMPILER_REVISION && compilerRevision <= _base.COMPILER_REVISION) {
      return;
    }
    if (compilerRevision < _base.LAST_COMPATIBLE_COMPILER_REVISION) {
      var runtimeVersions = _base.REVISION_CHANGES[currentRevision], compilerVersions = _base.REVISION_CHANGES[compilerRevision];
      throw new _exception2["default"]("Template was precompiled with an older version of Handlebars than the current runtime. " + "Please update your precompiler to a newer version (" + runtimeVersions + ") or downgrade your runtime to an older version (" + compilerVersions + ").");
    } else {
      throw new _exception2["default"]("Template was precompiled with a newer version of Handlebars than the current runtime. " + "Please update your runtime to a newer version (" + compilerInfo[1] + ").");
    }
  }
  function template(templateSpec, env) {
    if (!env) {
      throw new _exception2["default"]("No environment passed to template");
    }
    if (!templateSpec || !templateSpec.main) {
      throw new _exception2["default"]("Unknown template object: " + typeof templateSpec);
    }
    templateSpec.main.decorator = templateSpec.main_d;
    env.VM.checkRevision(templateSpec.compiler);
    var templateWasPrecompiledWithCompilerV7 = templateSpec.compiler && templateSpec.compiler[0] === 7;
    function invokePartialWrapper(partial, context, options) {
      if (options.hash) {
        context = Utils.extend({}, context, options.hash);
        if (options.ids) {
          options.ids[0] = true;
        }
      }
      partial = env.VM.resolvePartial.call(this, partial, context, options);
      var extendedOptions = Utils.extend({}, options, {
        hooks: this.hooks,
        protoAccessControl: this.protoAccessControl
      });
      var result = env.VM.invokePartial.call(this, partial, context, extendedOptions);
      if (result == null && env.compile) {
        options.partials[options.name] = env.compile(partial, templateSpec.compilerOptions, env);
        result = options.partials[options.name](context, extendedOptions);
      }
      if (result != null) {
        if (options.indent) {
          var lines = result.split(`
`);
          for (var i = 0, l = lines.length;i < l; i++) {
            if (!lines[i] && i + 1 === l) {
              break;
            }
            lines[i] = options.indent + lines[i];
          }
          result = lines.join(`
`);
        }
        return result;
      } else {
        throw new _exception2["default"]("The partial " + options.name + " could not be compiled when running in runtime-only mode");
      }
    }
    var container = {
      strict: function strict(obj, name, loc) {
        if (!obj || !(name in obj)) {
          throw new _exception2["default"]('"' + name + '" not defined in ' + obj, {
            loc
          });
        }
        return container.lookupProperty(obj, name);
      },
      lookupProperty: function lookupProperty(parent, propertyName) {
        var result = parent[propertyName];
        if (result == null) {
          return result;
        }
        if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
          return result;
        }
        if (_internalProtoAccess.resultIsAllowed(result, container.protoAccessControl, propertyName)) {
          return result;
        }
        return;
      },
      lookup: function lookup(depths, name) {
        var len = depths.length;
        for (var i = 0;i < len; i++) {
          var result = depths[i] && container.lookupProperty(depths[i], name);
          if (result != null) {
            return depths[i][name];
          }
        }
      },
      lambda: function lambda(current, context) {
        return typeof current === "function" ? current.call(context) : current;
      },
      escapeExpression: Utils.escapeExpression,
      invokePartial: invokePartialWrapper,
      fn: function fn(i) {
        var ret = templateSpec[i];
        ret.decorator = templateSpec[i + "_d"];
        return ret;
      },
      programs: [],
      program: function program(i, data, declaredBlockParams, blockParams, depths) {
        var programWrapper = this.programs[i], fn = this.fn(i);
        if (data || depths || blockParams || declaredBlockParams) {
          programWrapper = wrapProgram(this, i, fn, data, declaredBlockParams, blockParams, depths);
        } else if (!programWrapper) {
          programWrapper = this.programs[i] = wrapProgram(this, i, fn);
        }
        return programWrapper;
      },
      data: function data(value, depth) {
        while (value && depth--) {
          value = value._parent;
        }
        return value;
      },
      mergeIfNeeded: function mergeIfNeeded(param, common) {
        var obj = param || common;
        if (param && common && param !== common) {
          obj = Utils.extend({}, common, param);
        }
        return obj;
      },
      nullContext: Object.seal({}),
      noop: env.VM.noop,
      compilerInfo: templateSpec.compiler
    };
    function ret(context) {
      var options = arguments.length <= 1 || arguments[1] === undefined ? {} : arguments[1];
      var data = options.data;
      ret._setup(options);
      if (!options.partial && templateSpec.useData) {
        data = initData(context, data);
      }
      var depths = undefined, blockParams = templateSpec.useBlockParams ? [] : undefined;
      if (templateSpec.useDepths) {
        if (options.depths) {
          depths = context != options.depths[0] ? [context].concat(options.depths) : options.depths;
        } else {
          depths = [context];
        }
      }
      function main(context) {
        return "" + templateSpec.main(container, context, container.helpers, container.partials, data, blockParams, depths);
      }
      main = executeDecorators(templateSpec.main, main, container, options.depths || [], data, blockParams);
      return main(context, options);
    }
    ret.isTop = true;
    ret._setup = function(options) {
      if (!options.partial) {
        var mergedHelpers = Utils.extend({}, env.helpers, options.helpers);
        wrapHelpersToPassLookupProperty(mergedHelpers, container);
        container.helpers = mergedHelpers;
        if (templateSpec.usePartial) {
          container.partials = container.mergeIfNeeded(options.partials, env.partials);
        }
        if (templateSpec.usePartial || templateSpec.useDecorators) {
          container.decorators = Utils.extend({}, env.decorators, options.decorators);
        }
        container.hooks = {};
        container.protoAccessControl = _internalProtoAccess.createProtoAccessControl(options);
        var keepHelperInHelpers = options.allowCallsToHelperMissing || templateWasPrecompiledWithCompilerV7;
        _helpers.moveHelperToHooks(container, "helperMissing", keepHelperInHelpers);
        _helpers.moveHelperToHooks(container, "blockHelperMissing", keepHelperInHelpers);
      } else {
        container.protoAccessControl = options.protoAccessControl;
        container.helpers = options.helpers;
        container.partials = options.partials;
        container.decorators = options.decorators;
        container.hooks = options.hooks;
      }
    };
    ret._child = function(i, data, blockParams, depths) {
      if (templateSpec.useBlockParams && !blockParams) {
        throw new _exception2["default"]("must pass block params");
      }
      if (templateSpec.useDepths && !depths) {
        throw new _exception2["default"]("must pass parent depths");
      }
      return wrapProgram(container, i, templateSpec[i], data, 0, blockParams, depths);
    };
    return ret;
  }
  function wrapProgram(container, i, fn, data, declaredBlockParams, blockParams, depths) {
    function prog(context) {
      var options = arguments.length <= 1 || arguments[1] === undefined ? {} : arguments[1];
      var currentDepths = depths;
      if (depths && context != depths[0] && !(context === container.nullContext && depths[0] === null)) {
        currentDepths = [context].concat(depths);
      }
      return fn(container, context, container.helpers, container.partials, options.data || data, blockParams && [options.blockParams].concat(blockParams), currentDepths);
    }
    prog = executeDecorators(fn, prog, container, depths, data, blockParams);
    prog.program = i;
    prog.depth = depths ? depths.length : 0;
    prog.blockParams = declaredBlockParams || 0;
    return prog;
  }
  function resolvePartial(partial, context, options) {
    if (!partial) {
      if (options.name === "@partial-block") {
        partial = options.data["partial-block"];
      } else {
        partial = options.partials[options.name];
      }
    } else if (!partial.call && !options.name) {
      options.name = partial;
      partial = options.partials[partial];
    }
    return partial;
  }
  function invokePartial(partial, context, options) {
    var currentPartialBlock = options.data && options.data["partial-block"];
    options.partial = true;
    if (options.ids) {
      options.data.contextPath = options.ids[0] || options.data.contextPath;
    }
    var partialBlock = undefined;
    if (options.fn && options.fn !== noop) {
      (function() {
        options.data = _base.createFrame(options.data);
        var fn = options.fn;
        partialBlock = options.data["partial-block"] = function partialBlockWrapper(context) {
          var options = arguments.length <= 1 || arguments[1] === undefined ? {} : arguments[1];
          options.data = _base.createFrame(options.data);
          options.data["partial-block"] = currentPartialBlock;
          return fn(context, options);
        };
        if (fn.partials) {
          options.partials = Utils.extend({}, options.partials, fn.partials);
        }
      })();
    }
    if (partial === undefined && partialBlock) {
      partial = partialBlock;
    }
    if (partial === undefined) {
      throw new _exception2["default"]("The partial " + options.name + " could not be found");
    } else if (partial instanceof Function) {
      return partial(context, options);
    }
  }
  function noop() {
    return "";
  }
  function initData(context, data) {
    if (!data || !("root" in data)) {
      data = data ? _base.createFrame(data) : {};
      data.root = context;
    }
    return data;
  }
  function executeDecorators(fn, prog, container, depths, data, blockParams) {
    if (fn.decorator) {
      var props = {};
      prog = fn.decorator(prog, props, container, depths && depths[0], data, blockParams, depths);
      Utils.extend(prog, props);
    }
    return prog;
  }
  function wrapHelpersToPassLookupProperty(mergedHelpers, container) {
    Object.keys(mergedHelpers).forEach(function(helperName) {
      var helper = mergedHelpers[helperName];
      mergedHelpers[helperName] = passLookupPropertyOption(helper, container);
    });
  }
  function passLookupPropertyOption(helper, container) {
    var lookupProperty = container.lookupProperty;
    return _internalWrapHelper.wrapHelper(helper, function(options) {
      return Utils.extend({ lookupProperty }, options);
    });
  }
});

// node_modules/handlebars/dist/cjs/handlebars/no-conflict.js
var require_no_conflict = __commonJS(function(exports, module) {
  exports.__esModule = true;
  exports.default = function(Handlebars) {
    (function() {
      if (typeof globalThis === "object")
        return;
      Object.prototype.__defineGetter__("__magic__", function() {
        return this;
      });
      __magic__.globalThis = __magic__;
      delete Object.prototype.__magic__;
    })();
    var $Handlebars = globalThis.Handlebars;
    Handlebars.noConflict = function() {
      if (globalThis.Handlebars === Handlebars) {
        globalThis.Handlebars = $Handlebars;
      }
      return Handlebars;
    };
  };
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars.runtime.js
var require_handlebars_runtime = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};
      if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key))
            newObj[key] = obj[key];
        }
      }
      newObj["default"] = obj;
      return newObj;
    }
  }
  var _handlebarsBase = require_base();
  var base = _interopRequireWildcard(_handlebarsBase);
  var _handlebarsSafeString = require_safe_string();
  var _handlebarsSafeString2 = _interopRequireDefault(_handlebarsSafeString);
  var _handlebarsException = require_exception();
  var _handlebarsException2 = _interopRequireDefault(_handlebarsException);
  var _handlebarsUtils = require_utils();
  var Utils = _interopRequireWildcard(_handlebarsUtils);
  var _handlebarsRuntime = require_runtime();
  var runtime = _interopRequireWildcard(_handlebarsRuntime);
  var _handlebarsNoConflict = require_no_conflict();
  var _handlebarsNoConflict2 = _interopRequireDefault(_handlebarsNoConflict);
  function create() {
    var hb = new base.HandlebarsEnvironment;
    Utils.extend(hb, base);
    hb.SafeString = _handlebarsSafeString2["default"];
    hb.Exception = _handlebarsException2["default"];
    hb.Utils = Utils;
    hb.escapeExpression = Utils.escapeExpression;
    hb.VM = runtime;
    hb.template = function(spec) {
      return runtime.template(spec, hb);
    };
    return hb;
  }
  var inst = create();
  inst.create = create;
  _handlebarsNoConflict2["default"](inst);
  inst["default"] = inst;
  exports.default = inst;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/ast.js
var require_ast = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var AST = {
    helpers: {
      helperExpression: function helperExpression(node) {
        return node.type === "SubExpression" || (node.type === "MustacheStatement" || node.type === "BlockStatement") && !!(node.params && node.params.length || node.hash);
      },
      scopedId: function scopedId(path) {
        return /^\.|this\b/.test(path.original);
      },
      simpleId: function simpleId(path) {
        return path.parts.length === 1 && !AST.helpers.scopedId(path) && !path.depth;
      }
    }
  };
  exports.default = AST;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/parser.js
var require_parser = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var handlebars = function() {
    var parser = {
      trace: function trace() {},
      yy: {},
      symbols_: { error: 2, root: 3, program: 4, EOF: 5, program_repetition0: 6, statement: 7, mustache: 8, block: 9, rawBlock: 10, partial: 11, partialBlock: 12, content: 13, COMMENT: 14, CONTENT: 15, openRawBlock: 16, rawBlock_repetition0: 17, END_RAW_BLOCK: 18, OPEN_RAW_BLOCK: 19, helperName: 20, openRawBlock_repetition0: 21, openRawBlock_option0: 22, CLOSE_RAW_BLOCK: 23, openBlock: 24, block_option0: 25, closeBlock: 26, openInverse: 27, block_option1: 28, OPEN_BLOCK: 29, openBlock_repetition0: 30, openBlock_option0: 31, openBlock_option1: 32, CLOSE: 33, OPEN_INVERSE: 34, openInverse_repetition0: 35, openInverse_option0: 36, openInverse_option1: 37, openInverseChain: 38, OPEN_INVERSE_CHAIN: 39, openInverseChain_repetition0: 40, openInverseChain_option0: 41, openInverseChain_option1: 42, inverseAndProgram: 43, INVERSE: 44, inverseChain: 45, inverseChain_option0: 46, OPEN_ENDBLOCK: 47, OPEN: 48, mustache_repetition0: 49, mustache_option0: 50, OPEN_UNESCAPED: 51, mustache_repetition1: 52, mustache_option1: 53, CLOSE_UNESCAPED: 54, OPEN_PARTIAL: 55, partialName: 56, partial_repetition0: 57, partial_option0: 58, openPartialBlock: 59, OPEN_PARTIAL_BLOCK: 60, openPartialBlock_repetition0: 61, openPartialBlock_option0: 62, param: 63, sexpr: 64, OPEN_SEXPR: 65, sexpr_repetition0: 66, sexpr_option0: 67, CLOSE_SEXPR: 68, hash: 69, hash_repetition_plus0: 70, hashSegment: 71, ID: 72, EQUALS: 73, blockParams: 74, OPEN_BLOCK_PARAMS: 75, blockParams_repetition_plus0: 76, CLOSE_BLOCK_PARAMS: 77, path: 78, dataName: 79, STRING: 80, NUMBER: 81, BOOLEAN: 82, UNDEFINED: 83, NULL: 84, DATA: 85, pathSegments: 86, SEP: 87, $accept: 0, $end: 1 },
      terminals_: { 2: "error", 5: "EOF", 14: "COMMENT", 15: "CONTENT", 18: "END_RAW_BLOCK", 19: "OPEN_RAW_BLOCK", 23: "CLOSE_RAW_BLOCK", 29: "OPEN_BLOCK", 33: "CLOSE", 34: "OPEN_INVERSE", 39: "OPEN_INVERSE_CHAIN", 44: "INVERSE", 47: "OPEN_ENDBLOCK", 48: "OPEN", 51: "OPEN_UNESCAPED", 54: "CLOSE_UNESCAPED", 55: "OPEN_PARTIAL", 60: "OPEN_PARTIAL_BLOCK", 65: "OPEN_SEXPR", 68: "CLOSE_SEXPR", 72: "ID", 73: "EQUALS", 75: "OPEN_BLOCK_PARAMS", 77: "CLOSE_BLOCK_PARAMS", 80: "STRING", 81: "NUMBER", 82: "BOOLEAN", 83: "UNDEFINED", 84: "NULL", 85: "DATA", 87: "SEP" },
      productions_: [0, [3, 2], [4, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [13, 1], [10, 3], [16, 5], [9, 4], [9, 4], [24, 6], [27, 6], [38, 6], [43, 2], [45, 3], [45, 1], [26, 3], [8, 5], [8, 5], [11, 5], [12, 3], [59, 5], [63, 1], [63, 1], [64, 5], [69, 1], [71, 3], [74, 3], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [56, 1], [56, 1], [79, 2], [78, 1], [86, 3], [86, 1], [6, 0], [6, 2], [17, 0], [17, 2], [21, 0], [21, 2], [22, 0], [22, 1], [25, 0], [25, 1], [28, 0], [28, 1], [30, 0], [30, 2], [31, 0], [31, 1], [32, 0], [32, 1], [35, 0], [35, 2], [36, 0], [36, 1], [37, 0], [37, 1], [40, 0], [40, 2], [41, 0], [41, 1], [42, 0], [42, 1], [46, 0], [46, 1], [49, 0], [49, 2], [50, 0], [50, 1], [52, 0], [52, 2], [53, 0], [53, 1], [57, 0], [57, 2], [58, 0], [58, 1], [61, 0], [61, 2], [62, 0], [62, 1], [66, 0], [66, 2], [67, 0], [67, 1], [70, 1], [70, 2], [76, 1], [76, 2]],
      performAction: function anonymous(yytext, yyleng, yylineno, yy, yystate, $$, _$) {
        var $0 = $$.length - 1;
        switch (yystate) {
          case 1:
            return $$[$0 - 1];
            break;
          case 2:
            this.$ = yy.prepareProgram($$[$0]);
            break;
          case 3:
            this.$ = $$[$0];
            break;
          case 4:
            this.$ = $$[$0];
            break;
          case 5:
            this.$ = $$[$0];
            break;
          case 6:
            this.$ = $$[$0];
            break;
          case 7:
            this.$ = $$[$0];
            break;
          case 8:
            this.$ = $$[$0];
            break;
          case 9:
            this.$ = {
              type: "CommentStatement",
              value: yy.stripComment($$[$0]),
              strip: yy.stripFlags($$[$0], $$[$0]),
              loc: yy.locInfo(this._$)
            };
            break;
          case 10:
            this.$ = {
              type: "ContentStatement",
              original: $$[$0],
              value: $$[$0],
              loc: yy.locInfo(this._$)
            };
            break;
          case 11:
            this.$ = yy.prepareRawBlock($$[$0 - 2], $$[$0 - 1], $$[$0], this._$);
            break;
          case 12:
            this.$ = { path: $$[$0 - 3], params: $$[$0 - 2], hash: $$[$0 - 1] };
            break;
          case 13:
            this.$ = yy.prepareBlock($$[$0 - 3], $$[$0 - 2], $$[$0 - 1], $$[$0], false, this._$);
            break;
          case 14:
            this.$ = yy.prepareBlock($$[$0 - 3], $$[$0 - 2], $$[$0 - 1], $$[$0], true, this._$);
            break;
          case 15:
            this.$ = { open: $$[$0 - 5], path: $$[$0 - 4], params: $$[$0 - 3], hash: $$[$0 - 2], blockParams: $$[$0 - 1], strip: yy.stripFlags($$[$0 - 5], $$[$0]) };
            break;
          case 16:
            this.$ = { path: $$[$0 - 4], params: $$[$0 - 3], hash: $$[$0 - 2], blockParams: $$[$0 - 1], strip: yy.stripFlags($$[$0 - 5], $$[$0]) };
            break;
          case 17:
            this.$ = { path: $$[$0 - 4], params: $$[$0 - 3], hash: $$[$0 - 2], blockParams: $$[$0 - 1], strip: yy.stripFlags($$[$0 - 5], $$[$0]) };
            break;
          case 18:
            this.$ = { strip: yy.stripFlags($$[$0 - 1], $$[$0 - 1]), program: $$[$0] };
            break;
          case 19:
            var inverse = yy.prepareBlock($$[$0 - 2], $$[$0 - 1], $$[$0], $$[$0], false, this._$), program = yy.prepareProgram([inverse], $$[$0 - 1].loc);
            program.chained = true;
            this.$ = { strip: $$[$0 - 2].strip, program, chain: true };
            break;
          case 20:
            this.$ = $$[$0];
            break;
          case 21:
            this.$ = { path: $$[$0 - 1], strip: yy.stripFlags($$[$0 - 2], $$[$0]) };
            break;
          case 22:
            this.$ = yy.prepareMustache($$[$0 - 3], $$[$0 - 2], $$[$0 - 1], $$[$0 - 4], yy.stripFlags($$[$0 - 4], $$[$0]), this._$);
            break;
          case 23:
            this.$ = yy.prepareMustache($$[$0 - 3], $$[$0 - 2], $$[$0 - 1], $$[$0 - 4], yy.stripFlags($$[$0 - 4], $$[$0]), this._$);
            break;
          case 24:
            this.$ = {
              type: "PartialStatement",
              name: $$[$0 - 3],
              params: $$[$0 - 2],
              hash: $$[$0 - 1],
              indent: "",
              strip: yy.stripFlags($$[$0 - 4], $$[$0]),
              loc: yy.locInfo(this._$)
            };
            break;
          case 25:
            this.$ = yy.preparePartialBlock($$[$0 - 2], $$[$0 - 1], $$[$0], this._$);
            break;
          case 26:
            this.$ = { path: $$[$0 - 3], params: $$[$0 - 2], hash: $$[$0 - 1], strip: yy.stripFlags($$[$0 - 4], $$[$0]) };
            break;
          case 27:
            this.$ = $$[$0];
            break;
          case 28:
            this.$ = $$[$0];
            break;
          case 29:
            this.$ = {
              type: "SubExpression",
              path: $$[$0 - 3],
              params: $$[$0 - 2],
              hash: $$[$0 - 1],
              loc: yy.locInfo(this._$)
            };
            break;
          case 30:
            this.$ = { type: "Hash", pairs: $$[$0], loc: yy.locInfo(this._$) };
            break;
          case 31:
            this.$ = { type: "HashPair", key: yy.id($$[$0 - 2]), value: $$[$0], loc: yy.locInfo(this._$) };
            break;
          case 32:
            this.$ = yy.id($$[$0 - 1]);
            break;
          case 33:
            this.$ = $$[$0];
            break;
          case 34:
            this.$ = $$[$0];
            break;
          case 35:
            this.$ = { type: "StringLiteral", value: $$[$0], original: $$[$0], loc: yy.locInfo(this._$) };
            break;
          case 36:
            this.$ = { type: "NumberLiteral", value: Number($$[$0]), original: Number($$[$0]), loc: yy.locInfo(this._$) };
            break;
          case 37:
            this.$ = { type: "BooleanLiteral", value: $$[$0] === "true", original: $$[$0] === "true", loc: yy.locInfo(this._$) };
            break;
          case 38:
            this.$ = { type: "UndefinedLiteral", original: undefined, value: undefined, loc: yy.locInfo(this._$) };
            break;
          case 39:
            this.$ = { type: "NullLiteral", original: null, value: null, loc: yy.locInfo(this._$) };
            break;
          case 40:
            this.$ = $$[$0];
            break;
          case 41:
            this.$ = $$[$0];
            break;
          case 42:
            this.$ = yy.preparePath(true, $$[$0], this._$);
            break;
          case 43:
            this.$ = yy.preparePath(false, $$[$0], this._$);
            break;
          case 44:
            $$[$0 - 2].push({ part: yy.id($$[$0]), original: $$[$0], separator: $$[$0 - 1] });
            this.$ = $$[$0 - 2];
            break;
          case 45:
            this.$ = [{ part: yy.id($$[$0]), original: $$[$0] }];
            break;
          case 46:
            this.$ = [];
            break;
          case 47:
            $$[$0 - 1].push($$[$0]);
            break;
          case 48:
            this.$ = [];
            break;
          case 49:
            $$[$0 - 1].push($$[$0]);
            break;
          case 50:
            this.$ = [];
            break;
          case 51:
            $$[$0 - 1].push($$[$0]);
            break;
          case 58:
            this.$ = [];
            break;
          case 59:
            $$[$0 - 1].push($$[$0]);
            break;
          case 64:
            this.$ = [];
            break;
          case 65:
            $$[$0 - 1].push($$[$0]);
            break;
          case 70:
            this.$ = [];
            break;
          case 71:
            $$[$0 - 1].push($$[$0]);
            break;
          case 78:
            this.$ = [];
            break;
          case 79:
            $$[$0 - 1].push($$[$0]);
            break;
          case 82:
            this.$ = [];
            break;
          case 83:
            $$[$0 - 1].push($$[$0]);
            break;
          case 86:
            this.$ = [];
            break;
          case 87:
            $$[$0 - 1].push($$[$0]);
            break;
          case 90:
            this.$ = [];
            break;
          case 91:
            $$[$0 - 1].push($$[$0]);
            break;
          case 94:
            this.$ = [];
            break;
          case 95:
            $$[$0 - 1].push($$[$0]);
            break;
          case 98:
            this.$ = [$$[$0]];
            break;
          case 99:
            $$[$0 - 1].push($$[$0]);
            break;
          case 100:
            this.$ = [$$[$0]];
            break;
          case 101:
            $$[$0 - 1].push($$[$0]);
            break;
        }
      },
      table: [{ 3: 1, 4: 2, 5: [2, 46], 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 1: [3] }, { 5: [1, 4] }, { 5: [2, 2], 7: 5, 8: 6, 9: 7, 10: 8, 11: 9, 12: 10, 13: 11, 14: [1, 12], 15: [1, 20], 16: 17, 19: [1, 23], 24: 15, 27: 16, 29: [1, 21], 34: [1, 22], 39: [2, 2], 44: [2, 2], 47: [2, 2], 48: [1, 13], 51: [1, 14], 55: [1, 18], 59: 19, 60: [1, 24] }, { 1: [2, 1] }, { 5: [2, 47], 14: [2, 47], 15: [2, 47], 19: [2, 47], 29: [2, 47], 34: [2, 47], 39: [2, 47], 44: [2, 47], 47: [2, 47], 48: [2, 47], 51: [2, 47], 55: [2, 47], 60: [2, 47] }, { 5: [2, 3], 14: [2, 3], 15: [2, 3], 19: [2, 3], 29: [2, 3], 34: [2, 3], 39: [2, 3], 44: [2, 3], 47: [2, 3], 48: [2, 3], 51: [2, 3], 55: [2, 3], 60: [2, 3] }, { 5: [2, 4], 14: [2, 4], 15: [2, 4], 19: [2, 4], 29: [2, 4], 34: [2, 4], 39: [2, 4], 44: [2, 4], 47: [2, 4], 48: [2, 4], 51: [2, 4], 55: [2, 4], 60: [2, 4] }, { 5: [2, 5], 14: [2, 5], 15: [2, 5], 19: [2, 5], 29: [2, 5], 34: [2, 5], 39: [2, 5], 44: [2, 5], 47: [2, 5], 48: [2, 5], 51: [2, 5], 55: [2, 5], 60: [2, 5] }, { 5: [2, 6], 14: [2, 6], 15: [2, 6], 19: [2, 6], 29: [2, 6], 34: [2, 6], 39: [2, 6], 44: [2, 6], 47: [2, 6], 48: [2, 6], 51: [2, 6], 55: [2, 6], 60: [2, 6] }, { 5: [2, 7], 14: [2, 7], 15: [2, 7], 19: [2, 7], 29: [2, 7], 34: [2, 7], 39: [2, 7], 44: [2, 7], 47: [2, 7], 48: [2, 7], 51: [2, 7], 55: [2, 7], 60: [2, 7] }, { 5: [2, 8], 14: [2, 8], 15: [2, 8], 19: [2, 8], 29: [2, 8], 34: [2, 8], 39: [2, 8], 44: [2, 8], 47: [2, 8], 48: [2, 8], 51: [2, 8], 55: [2, 8], 60: [2, 8] }, { 5: [2, 9], 14: [2, 9], 15: [2, 9], 19: [2, 9], 29: [2, 9], 34: [2, 9], 39: [2, 9], 44: [2, 9], 47: [2, 9], 48: [2, 9], 51: [2, 9], 55: [2, 9], 60: [2, 9] }, { 20: 25, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 36, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 37, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 39: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 4: 38, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 15: [2, 48], 17: 39, 18: [2, 48] }, { 20: 41, 56: 40, 64: 42, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 44, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 5: [2, 10], 14: [2, 10], 15: [2, 10], 18: [2, 10], 19: [2, 10], 29: [2, 10], 34: [2, 10], 39: [2, 10], 44: [2, 10], 47: [2, 10], 48: [2, 10], 51: [2, 10], 55: [2, 10], 60: [2, 10] }, { 20: 45, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 46, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 47, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 41, 56: 48, 64: 42, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [2, 78], 49: 49, 65: [2, 78], 72: [2, 78], 80: [2, 78], 81: [2, 78], 82: [2, 78], 83: [2, 78], 84: [2, 78], 85: [2, 78] }, { 23: [2, 33], 33: [2, 33], 54: [2, 33], 65: [2, 33], 68: [2, 33], 72: [2, 33], 75: [2, 33], 80: [2, 33], 81: [2, 33], 82: [2, 33], 83: [2, 33], 84: [2, 33], 85: [2, 33] }, { 23: [2, 34], 33: [2, 34], 54: [2, 34], 65: [2, 34], 68: [2, 34], 72: [2, 34], 75: [2, 34], 80: [2, 34], 81: [2, 34], 82: [2, 34], 83: [2, 34], 84: [2, 34], 85: [2, 34] }, { 23: [2, 35], 33: [2, 35], 54: [2, 35], 65: [2, 35], 68: [2, 35], 72: [2, 35], 75: [2, 35], 80: [2, 35], 81: [2, 35], 82: [2, 35], 83: [2, 35], 84: [2, 35], 85: [2, 35] }, { 23: [2, 36], 33: [2, 36], 54: [2, 36], 65: [2, 36], 68: [2, 36], 72: [2, 36], 75: [2, 36], 80: [2, 36], 81: [2, 36], 82: [2, 36], 83: [2, 36], 84: [2, 36], 85: [2, 36] }, { 23: [2, 37], 33: [2, 37], 54: [2, 37], 65: [2, 37], 68: [2, 37], 72: [2, 37], 75: [2, 37], 80: [2, 37], 81: [2, 37], 82: [2, 37], 83: [2, 37], 84: [2, 37], 85: [2, 37] }, { 23: [2, 38], 33: [2, 38], 54: [2, 38], 65: [2, 38], 68: [2, 38], 72: [2, 38], 75: [2, 38], 80: [2, 38], 81: [2, 38], 82: [2, 38], 83: [2, 38], 84: [2, 38], 85: [2, 38] }, { 23: [2, 39], 33: [2, 39], 54: [2, 39], 65: [2, 39], 68: [2, 39], 72: [2, 39], 75: [2, 39], 80: [2, 39], 81: [2, 39], 82: [2, 39], 83: [2, 39], 84: [2, 39], 85: [2, 39] }, { 23: [2, 43], 33: [2, 43], 54: [2, 43], 65: [2, 43], 68: [2, 43], 72: [2, 43], 75: [2, 43], 80: [2, 43], 81: [2, 43], 82: [2, 43], 83: [2, 43], 84: [2, 43], 85: [2, 43], 87: [1, 50] }, { 72: [1, 35], 86: 51 }, { 23: [2, 45], 33: [2, 45], 54: [2, 45], 65: [2, 45], 68: [2, 45], 72: [2, 45], 75: [2, 45], 80: [2, 45], 81: [2, 45], 82: [2, 45], 83: [2, 45], 84: [2, 45], 85: [2, 45], 87: [2, 45] }, { 52: 52, 54: [2, 82], 65: [2, 82], 72: [2, 82], 80: [2, 82], 81: [2, 82], 82: [2, 82], 83: [2, 82], 84: [2, 82], 85: [2, 82] }, { 25: 53, 38: 55, 39: [1, 57], 43: 56, 44: [1, 58], 45: 54, 47: [2, 54] }, { 28: 59, 43: 60, 44: [1, 58], 47: [2, 56] }, { 13: 62, 15: [1, 20], 18: [1, 61] }, { 33: [2, 86], 57: 63, 65: [2, 86], 72: [2, 86], 80: [2, 86], 81: [2, 86], 82: [2, 86], 83: [2, 86], 84: [2, 86], 85: [2, 86] }, { 33: [2, 40], 65: [2, 40], 72: [2, 40], 80: [2, 40], 81: [2, 40], 82: [2, 40], 83: [2, 40], 84: [2, 40], 85: [2, 40] }, { 33: [2, 41], 65: [2, 41], 72: [2, 41], 80: [2, 41], 81: [2, 41], 82: [2, 41], 83: [2, 41], 84: [2, 41], 85: [2, 41] }, { 20: 64, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 26: 65, 47: [1, 66] }, { 30: 67, 33: [2, 58], 65: [2, 58], 72: [2, 58], 75: [2, 58], 80: [2, 58], 81: [2, 58], 82: [2, 58], 83: [2, 58], 84: [2, 58], 85: [2, 58] }, { 33: [2, 64], 35: 68, 65: [2, 64], 72: [2, 64], 75: [2, 64], 80: [2, 64], 81: [2, 64], 82: [2, 64], 83: [2, 64], 84: [2, 64], 85: [2, 64] }, { 21: 69, 23: [2, 50], 65: [2, 50], 72: [2, 50], 80: [2, 50], 81: [2, 50], 82: [2, 50], 83: [2, 50], 84: [2, 50], 85: [2, 50] }, { 33: [2, 90], 61: 70, 65: [2, 90], 72: [2, 90], 80: [2, 90], 81: [2, 90], 82: [2, 90], 83: [2, 90], 84: [2, 90], 85: [2, 90] }, { 20: 74, 33: [2, 80], 50: 71, 63: 72, 64: 75, 65: [1, 43], 69: 73, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 72: [1, 79] }, { 23: [2, 42], 33: [2, 42], 54: [2, 42], 65: [2, 42], 68: [2, 42], 72: [2, 42], 75: [2, 42], 80: [2, 42], 81: [2, 42], 82: [2, 42], 83: [2, 42], 84: [2, 42], 85: [2, 42], 87: [1, 50] }, { 20: 74, 53: 80, 54: [2, 84], 63: 81, 64: 75, 65: [1, 43], 69: 82, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 26: 83, 47: [1, 66] }, { 47: [2, 55] }, { 4: 84, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 39: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 47: [2, 20] }, { 20: 85, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 86, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 26: 87, 47: [1, 66] }, { 47: [2, 57] }, { 5: [2, 11], 14: [2, 11], 15: [2, 11], 19: [2, 11], 29: [2, 11], 34: [2, 11], 39: [2, 11], 44: [2, 11], 47: [2, 11], 48: [2, 11], 51: [2, 11], 55: [2, 11], 60: [2, 11] }, { 15: [2, 49], 18: [2, 49] }, { 20: 74, 33: [2, 88], 58: 88, 63: 89, 64: 75, 65: [1, 43], 69: 90, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 65: [2, 94], 66: 91, 68: [2, 94], 72: [2, 94], 80: [2, 94], 81: [2, 94], 82: [2, 94], 83: [2, 94], 84: [2, 94], 85: [2, 94] }, { 5: [2, 25], 14: [2, 25], 15: [2, 25], 19: [2, 25], 29: [2, 25], 34: [2, 25], 39: [2, 25], 44: [2, 25], 47: [2, 25], 48: [2, 25], 51: [2, 25], 55: [2, 25], 60: [2, 25] }, { 20: 92, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 31: 93, 33: [2, 60], 63: 94, 64: 75, 65: [1, 43], 69: 95, 70: 76, 71: 77, 72: [1, 78], 75: [2, 60], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 33: [2, 66], 36: 96, 63: 97, 64: 75, 65: [1, 43], 69: 98, 70: 76, 71: 77, 72: [1, 78], 75: [2, 66], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 22: 99, 23: [2, 52], 63: 100, 64: 75, 65: [1, 43], 69: 101, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 33: [2, 92], 62: 102, 63: 103, 64: 75, 65: [1, 43], 69: 104, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [1, 105] }, { 33: [2, 79], 65: [2, 79], 72: [2, 79], 80: [2, 79], 81: [2, 79], 82: [2, 79], 83: [2, 79], 84: [2, 79], 85: [2, 79] }, { 33: [2, 81] }, { 23: [2, 27], 33: [2, 27], 54: [2, 27], 65: [2, 27], 68: [2, 27], 72: [2, 27], 75: [2, 27], 80: [2, 27], 81: [2, 27], 82: [2, 27], 83: [2, 27], 84: [2, 27], 85: [2, 27] }, { 23: [2, 28], 33: [2, 28], 54: [2, 28], 65: [2, 28], 68: [2, 28], 72: [2, 28], 75: [2, 28], 80: [2, 28], 81: [2, 28], 82: [2, 28], 83: [2, 28], 84: [2, 28], 85: [2, 28] }, { 23: [2, 30], 33: [2, 30], 54: [2, 30], 68: [2, 30], 71: 106, 72: [1, 107], 75: [2, 30] }, { 23: [2, 98], 33: [2, 98], 54: [2, 98], 68: [2, 98], 72: [2, 98], 75: [2, 98] }, { 23: [2, 45], 33: [2, 45], 54: [2, 45], 65: [2, 45], 68: [2, 45], 72: [2, 45], 73: [1, 108], 75: [2, 45], 80: [2, 45], 81: [2, 45], 82: [2, 45], 83: [2, 45], 84: [2, 45], 85: [2, 45], 87: [2, 45] }, { 23: [2, 44], 33: [2, 44], 54: [2, 44], 65: [2, 44], 68: [2, 44], 72: [2, 44], 75: [2, 44], 80: [2, 44], 81: [2, 44], 82: [2, 44], 83: [2, 44], 84: [2, 44], 85: [2, 44], 87: [2, 44] }, { 54: [1, 109] }, { 54: [2, 83], 65: [2, 83], 72: [2, 83], 80: [2, 83], 81: [2, 83], 82: [2, 83], 83: [2, 83], 84: [2, 83], 85: [2, 83] }, { 54: [2, 85] }, { 5: [2, 13], 14: [2, 13], 15: [2, 13], 19: [2, 13], 29: [2, 13], 34: [2, 13], 39: [2, 13], 44: [2, 13], 47: [2, 13], 48: [2, 13], 51: [2, 13], 55: [2, 13], 60: [2, 13] }, { 38: 55, 39: [1, 57], 43: 56, 44: [1, 58], 45: 111, 46: 110, 47: [2, 76] }, { 33: [2, 70], 40: 112, 65: [2, 70], 72: [2, 70], 75: [2, 70], 80: [2, 70], 81: [2, 70], 82: [2, 70], 83: [2, 70], 84: [2, 70], 85: [2, 70] }, { 47: [2, 18] }, { 5: [2, 14], 14: [2, 14], 15: [2, 14], 19: [2, 14], 29: [2, 14], 34: [2, 14], 39: [2, 14], 44: [2, 14], 47: [2, 14], 48: [2, 14], 51: [2, 14], 55: [2, 14], 60: [2, 14] }, { 33: [1, 113] }, { 33: [2, 87], 65: [2, 87], 72: [2, 87], 80: [2, 87], 81: [2, 87], 82: [2, 87], 83: [2, 87], 84: [2, 87], 85: [2, 87] }, { 33: [2, 89] }, { 20: 74, 63: 115, 64: 75, 65: [1, 43], 67: 114, 68: [2, 96], 69: 116, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [1, 117] }, { 32: 118, 33: [2, 62], 74: 119, 75: [1, 120] }, { 33: [2, 59], 65: [2, 59], 72: [2, 59], 75: [2, 59], 80: [2, 59], 81: [2, 59], 82: [2, 59], 83: [2, 59], 84: [2, 59], 85: [2, 59] }, { 33: [2, 61], 75: [2, 61] }, { 33: [2, 68], 37: 121, 74: 122, 75: [1, 120] }, { 33: [2, 65], 65: [2, 65], 72: [2, 65], 75: [2, 65], 80: [2, 65], 81: [2, 65], 82: [2, 65], 83: [2, 65], 84: [2, 65], 85: [2, 65] }, { 33: [2, 67], 75: [2, 67] }, { 23: [1, 123] }, { 23: [2, 51], 65: [2, 51], 72: [2, 51], 80: [2, 51], 81: [2, 51], 82: [2, 51], 83: [2, 51], 84: [2, 51], 85: [2, 51] }, { 23: [2, 53] }, { 33: [1, 124] }, { 33: [2, 91], 65: [2, 91], 72: [2, 91], 80: [2, 91], 81: [2, 91], 82: [2, 91], 83: [2, 91], 84: [2, 91], 85: [2, 91] }, { 33: [2, 93] }, { 5: [2, 22], 14: [2, 22], 15: [2, 22], 19: [2, 22], 29: [2, 22], 34: [2, 22], 39: [2, 22], 44: [2, 22], 47: [2, 22], 48: [2, 22], 51: [2, 22], 55: [2, 22], 60: [2, 22] }, { 23: [2, 99], 33: [2, 99], 54: [2, 99], 68: [2, 99], 72: [2, 99], 75: [2, 99] }, { 73: [1, 108] }, { 20: 74, 63: 125, 64: 75, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 5: [2, 23], 14: [2, 23], 15: [2, 23], 19: [2, 23], 29: [2, 23], 34: [2, 23], 39: [2, 23], 44: [2, 23], 47: [2, 23], 48: [2, 23], 51: [2, 23], 55: [2, 23], 60: [2, 23] }, { 47: [2, 19] }, { 47: [2, 77] }, { 20: 74, 33: [2, 72], 41: 126, 63: 127, 64: 75, 65: [1, 43], 69: 128, 70: 76, 71: 77, 72: [1, 78], 75: [2, 72], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 5: [2, 24], 14: [2, 24], 15: [2, 24], 19: [2, 24], 29: [2, 24], 34: [2, 24], 39: [2, 24], 44: [2, 24], 47: [2, 24], 48: [2, 24], 51: [2, 24], 55: [2, 24], 60: [2, 24] }, { 68: [1, 129] }, { 65: [2, 95], 68: [2, 95], 72: [2, 95], 80: [2, 95], 81: [2, 95], 82: [2, 95], 83: [2, 95], 84: [2, 95], 85: [2, 95] }, { 68: [2, 97] }, { 5: [2, 21], 14: [2, 21], 15: [2, 21], 19: [2, 21], 29: [2, 21], 34: [2, 21], 39: [2, 21], 44: [2, 21], 47: [2, 21], 48: [2, 21], 51: [2, 21], 55: [2, 21], 60: [2, 21] }, { 33: [1, 130] }, { 33: [2, 63] }, { 72: [1, 132], 76: 131 }, { 33: [1, 133] }, { 33: [2, 69] }, { 15: [2, 12], 18: [2, 12] }, { 14: [2, 26], 15: [2, 26], 19: [2, 26], 29: [2, 26], 34: [2, 26], 47: [2, 26], 48: [2, 26], 51: [2, 26], 55: [2, 26], 60: [2, 26] }, { 23: [2, 31], 33: [2, 31], 54: [2, 31], 68: [2, 31], 72: [2, 31], 75: [2, 31] }, { 33: [2, 74], 42: 134, 74: 135, 75: [1, 120] }, { 33: [2, 71], 65: [2, 71], 72: [2, 71], 75: [2, 71], 80: [2, 71], 81: [2, 71], 82: [2, 71], 83: [2, 71], 84: [2, 71], 85: [2, 71] }, { 33: [2, 73], 75: [2, 73] }, { 23: [2, 29], 33: [2, 29], 54: [2, 29], 65: [2, 29], 68: [2, 29], 72: [2, 29], 75: [2, 29], 80: [2, 29], 81: [2, 29], 82: [2, 29], 83: [2, 29], 84: [2, 29], 85: [2, 29] }, { 14: [2, 15], 15: [2, 15], 19: [2, 15], 29: [2, 15], 34: [2, 15], 39: [2, 15], 44: [2, 15], 47: [2, 15], 48: [2, 15], 51: [2, 15], 55: [2, 15], 60: [2, 15] }, { 72: [1, 137], 77: [1, 136] }, { 72: [2, 100], 77: [2, 100] }, { 14: [2, 16], 15: [2, 16], 19: [2, 16], 29: [2, 16], 34: [2, 16], 44: [2, 16], 47: [2, 16], 48: [2, 16], 51: [2, 16], 55: [2, 16], 60: [2, 16] }, { 33: [1, 138] }, { 33: [2, 75] }, { 33: [2, 32] }, { 72: [2, 101], 77: [2, 101] }, { 14: [2, 17], 15: [2, 17], 19: [2, 17], 29: [2, 17], 34: [2, 17], 39: [2, 17], 44: [2, 17], 47: [2, 17], 48: [2, 17], 51: [2, 17], 55: [2, 17], 60: [2, 17] }],
      defaultActions: { 4: [2, 1], 54: [2, 55], 56: [2, 20], 60: [2, 57], 73: [2, 81], 82: [2, 85], 86: [2, 18], 90: [2, 89], 101: [2, 53], 104: [2, 93], 110: [2, 19], 111: [2, 77], 116: [2, 97], 119: [2, 63], 122: [2, 69], 135: [2, 75], 136: [2, 32] },
      parseError: function parseError(str, hash) {
        throw new Error(str);
      },
      parse: function parse(input) {
        var self = this, stack = [0], vstack = [null], lstack = [], table = this.table, yytext = "", yylineno = 0, yyleng = 0, recovering = 0, TERROR = 2, EOF = 1;
        this.lexer.setInput(input);
        this.lexer.yy = this.yy;
        this.yy.lexer = this.lexer;
        this.yy.parser = this;
        if (typeof this.lexer.yylloc == "undefined")
          this.lexer.yylloc = {};
        var yyloc = this.lexer.yylloc;
        lstack.push(yyloc);
        var ranges = this.lexer.options && this.lexer.options.ranges;
        if (typeof this.yy.parseError === "function")
          this.parseError = this.yy.parseError;
        function popStack(n) {
          stack.length = stack.length - 2 * n;
          vstack.length = vstack.length - n;
          lstack.length = lstack.length - n;
        }
        function lex() {
          var token;
          token = self.lexer.lex() || 1;
          if (typeof token !== "number") {
            token = self.symbols_[token] || token;
          }
          return token;
        }
        var symbol, preErrorSymbol, state, action, a, r, yyval = {}, p, len, newState, expected;
        while (true) {
          state = stack[stack.length - 1];
          if (this.defaultActions[state]) {
            action = this.defaultActions[state];
          } else {
            if (symbol === null || typeof symbol == "undefined") {
              symbol = lex();
            }
            action = table[state] && table[state][symbol];
          }
          if (typeof action === "undefined" || !action.length || !action[0]) {
            var errStr = "";
            if (!recovering) {
              expected = [];
              for (p in table[state])
                if (this.terminals_[p] && p > 2) {
                  expected.push("'" + this.terminals_[p] + "'");
                }
              if (this.lexer.showPosition) {
                errStr = "Parse error on line " + (yylineno + 1) + `:
` + this.lexer.showPosition() + `
Expecting ` + expected.join(", ") + ", got '" + (this.terminals_[symbol] || symbol) + "'";
              } else {
                errStr = "Parse error on line " + (yylineno + 1) + ": Unexpected " + (symbol == 1 ? "end of input" : "'" + (this.terminals_[symbol] || symbol) + "'");
              }
              this.parseError(errStr, { text: this.lexer.match, token: this.terminals_[symbol] || symbol, line: this.lexer.yylineno, loc: yyloc, expected });
            }
          }
          if (action[0] instanceof Array && action.length > 1) {
            throw new Error("Parse Error: multiple actions possible at state: " + state + ", token: " + symbol);
          }
          switch (action[0]) {
            case 1:
              stack.push(symbol);
              vstack.push(this.lexer.yytext);
              lstack.push(this.lexer.yylloc);
              stack.push(action[1]);
              symbol = null;
              if (!preErrorSymbol) {
                yyleng = this.lexer.yyleng;
                yytext = this.lexer.yytext;
                yylineno = this.lexer.yylineno;
                yyloc = this.lexer.yylloc;
                if (recovering > 0)
                  recovering--;
              } else {
                symbol = preErrorSymbol;
                preErrorSymbol = null;
              }
              break;
            case 2:
              len = this.productions_[action[1]][1];
              yyval.$ = vstack[vstack.length - len];
              yyval._$ = { first_line: lstack[lstack.length - (len || 1)].first_line, last_line: lstack[lstack.length - 1].last_line, first_column: lstack[lstack.length - (len || 1)].first_column, last_column: lstack[lstack.length - 1].last_column };
              if (ranges) {
                yyval._$.range = [lstack[lstack.length - (len || 1)].range[0], lstack[lstack.length - 1].range[1]];
              }
              r = this.performAction.call(yyval, yytext, yyleng, yylineno, this.yy, action[1], vstack, lstack);
              if (typeof r !== "undefined") {
                return r;
              }
              if (len) {
                stack = stack.slice(0, -1 * len * 2);
                vstack = vstack.slice(0, -1 * len);
                lstack = lstack.slice(0, -1 * len);
              }
              stack.push(this.productions_[action[1]][0]);
              vstack.push(yyval.$);
              lstack.push(yyval._$);
              newState = table[stack[stack.length - 2]][stack[stack.length - 1]];
              stack.push(newState);
              break;
            case 3:
              return true;
          }
        }
        return true;
      }
    };
    var lexer = function() {
      var lexer = {
        EOF: 1,
        parseError: function parseError(str, hash) {
          if (this.yy.parser) {
            this.yy.parser.parseError(str, hash);
          } else {
            throw new Error(str);
          }
        },
        setInput: function setInput(input) {
          this._input = input;
          this._more = this._less = this.done = false;
          this.yylineno = this.yyleng = 0;
          this.yytext = this.matched = this.match = "";
          this.conditionStack = ["INITIAL"];
          this.yylloc = { first_line: 1, first_column: 0, last_line: 1, last_column: 0 };
          if (this.options.ranges)
            this.yylloc.range = [0, 0];
          this.offset = 0;
          return this;
        },
        input: function input() {
          var ch = this._input[0];
          this.yytext += ch;
          this.yyleng++;
          this.offset++;
          this.match += ch;
          this.matched += ch;
          var lines = ch.match(/(?:\r\n?|\n).*/g);
          if (lines) {
            this.yylineno++;
            this.yylloc.last_line++;
          } else {
            this.yylloc.last_column++;
          }
          if (this.options.ranges)
            this.yylloc.range[1]++;
          this._input = this._input.slice(1);
          return ch;
        },
        unput: function unput(ch) {
          var len = ch.length;
          var lines = ch.split(/(?:\r\n?|\n)/g);
          this._input = ch + this._input;
          this.yytext = this.yytext.substr(0, this.yytext.length - len - 1);
          this.offset -= len;
          var oldLines = this.match.split(/(?:\r\n?|\n)/g);
          this.match = this.match.substr(0, this.match.length - 1);
          this.matched = this.matched.substr(0, this.matched.length - 1);
          if (lines.length - 1)
            this.yylineno -= lines.length - 1;
          var r = this.yylloc.range;
          this.yylloc = {
            first_line: this.yylloc.first_line,
            last_line: this.yylineno + 1,
            first_column: this.yylloc.first_column,
            last_column: lines ? (lines.length === oldLines.length ? this.yylloc.first_column : 0) + oldLines[oldLines.length - lines.length].length - lines[0].length : this.yylloc.first_column - len
          };
          if (this.options.ranges) {
            this.yylloc.range = [r[0], r[0] + this.yyleng - len];
          }
          return this;
        },
        more: function more() {
          this._more = true;
          return this;
        },
        less: function less(n) {
          this.unput(this.match.slice(n));
        },
        pastInput: function pastInput() {
          var past = this.matched.substr(0, this.matched.length - this.match.length);
          return (past.length > 20 ? "..." : "") + past.substr(-20).replace(/\n/g, "");
        },
        upcomingInput: function upcomingInput() {
          var next = this.match;
          if (next.length < 20) {
            next += this._input.substr(0, 20 - next.length);
          }
          return (next.substr(0, 20) + (next.length > 20 ? "..." : "")).replace(/\n/g, "");
        },
        showPosition: function showPosition() {
          var pre = this.pastInput();
          var c = new Array(pre.length + 1).join("-");
          return pre + this.upcomingInput() + `
` + c + "^";
        },
        next: function next() {
          if (this.done) {
            return this.EOF;
          }
          if (!this._input)
            this.done = true;
          var token, match, tempMatch, index, col, lines;
          if (!this._more) {
            this.yytext = "";
            this.match = "";
          }
          var rules = this._currentRules();
          for (var i = 0;i < rules.length; i++) {
            tempMatch = this._input.match(this.rules[rules[i]]);
            if (tempMatch && (!match || tempMatch[0].length > match[0].length)) {
              match = tempMatch;
              index = i;
              if (!this.options.flex)
                break;
            }
          }
          if (match) {
            lines = match[0].match(/(?:\r\n?|\n).*/g);
            if (lines)
              this.yylineno += lines.length;
            this.yylloc = {
              first_line: this.yylloc.last_line,
              last_line: this.yylineno + 1,
              first_column: this.yylloc.last_column,
              last_column: lines ? lines[lines.length - 1].length - lines[lines.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + match[0].length
            };
            this.yytext += match[0];
            this.match += match[0];
            this.matches = match;
            this.yyleng = this.yytext.length;
            if (this.options.ranges) {
              this.yylloc.range = [this.offset, this.offset += this.yyleng];
            }
            this._more = false;
            this._input = this._input.slice(match[0].length);
            this.matched += match[0];
            token = this.performAction.call(this, this.yy, this, rules[index], this.conditionStack[this.conditionStack.length - 1]);
            if (this.done && this._input)
              this.done = false;
            if (token)
              return token;
            else
              return;
          }
          if (this._input === "") {
            return this.EOF;
          } else {
            return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), { text: "", token: null, line: this.yylineno });
          }
        },
        lex: function lex() {
          var r = this.next();
          if (typeof r !== "undefined") {
            return r;
          } else {
            return this.lex();
          }
        },
        begin: function begin(condition) {
          this.conditionStack.push(condition);
        },
        popState: function popState() {
          return this.conditionStack.pop();
        },
        _currentRules: function _currentRules() {
          return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
        },
        topState: function topState() {
          return this.conditionStack[this.conditionStack.length - 2];
        },
        pushState: function begin(condition) {
          this.begin(condition);
        }
      };
      lexer.options = {};
      lexer.performAction = function anonymous(yy, yy_, $avoiding_name_collisions, YY_START) {
        function strip(start, end) {
          return yy_.yytext = yy_.yytext.substring(start, yy_.yyleng - end + start);
        }
        var YYSTATE = YY_START;
        switch ($avoiding_name_collisions) {
          case 0:
            if (yy_.yytext.slice(-2) === "\\\\") {
              strip(0, 1);
              this.begin("mu");
            } else if (yy_.yytext.slice(-1) === "\\") {
              strip(0, 1);
              this.begin("emu");
            } else {
              this.begin("mu");
            }
            if (yy_.yytext)
              return 15;
            break;
          case 1:
            return 15;
            break;
          case 2:
            this.popState();
            return 15;
            break;
          case 3:
            this.begin("raw");
            return 15;
            break;
          case 4:
            this.popState();
            if (this.conditionStack[this.conditionStack.length - 1] === "raw") {
              return 15;
            } else {
              strip(5, 9);
              return "END_RAW_BLOCK";
            }
            break;
          case 5:
            return 15;
            break;
          case 6:
            this.popState();
            return 14;
            break;
          case 7:
            return 65;
            break;
          case 8:
            return 68;
            break;
          case 9:
            return 19;
            break;
          case 10:
            this.popState();
            this.begin("raw");
            return 23;
            break;
          case 11:
            return 55;
            break;
          case 12:
            return 60;
            break;
          case 13:
            return 29;
            break;
          case 14:
            return 47;
            break;
          case 15:
            this.popState();
            return 44;
            break;
          case 16:
            this.popState();
            return 44;
            break;
          case 17:
            return 34;
            break;
          case 18:
            return 39;
            break;
          case 19:
            return 51;
            break;
          case 20:
            return 48;
            break;
          case 21:
            this.unput(yy_.yytext);
            this.popState();
            this.begin("com");
            break;
          case 22:
            this.popState();
            return 14;
            break;
          case 23:
            return 48;
            break;
          case 24:
            return 73;
            break;
          case 25:
            return 72;
            break;
          case 26:
            return 72;
            break;
          case 27:
            return 87;
            break;
          case 28:
            break;
          case 29:
            this.popState();
            return 54;
            break;
          case 30:
            this.popState();
            return 33;
            break;
          case 31:
            yy_.yytext = strip(1, 2).replace(/\\"/g, '"');
            return 80;
            break;
          case 32:
            yy_.yytext = strip(1, 2).replace(/\\'/g, "'");
            return 80;
            break;
          case 33:
            return 85;
            break;
          case 34:
            return 82;
            break;
          case 35:
            return 82;
            break;
          case 36:
            return 83;
            break;
          case 37:
            return 84;
            break;
          case 38:
            return 81;
            break;
          case 39:
            return 75;
            break;
          case 40:
            return 77;
            break;
          case 41:
            return 72;
            break;
          case 42:
            yy_.yytext = yy_.yytext.replace(/\\([\\\]])/g, "$1");
            return 72;
            break;
          case 43:
            return "INVALID";
            break;
          case 44:
            return 5;
            break;
        }
      };
      lexer.rules = [/^(?:[^\x00]*?(?=(\{\{)))/, /^(?:[^\x00]+)/, /^(?:[^\x00]{2,}?(?=(\{\{|\\\{\{|\\\\\{\{|$)))/, /^(?:\{\{\{\{(?=[^/]))/, /^(?:\{\{\{\{\/[^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=[=}\s\/.])\}\}\}\})/, /^(?:[^\x00]+?(?=(\{\{\{\{)))/, /^(?:[\s\S]*?--(~)?\}\})/, /^(?:\()/, /^(?:\))/, /^(?:\{\{\{\{)/, /^(?:\}\}\}\})/, /^(?:\{\{(~)?>)/, /^(?:\{\{(~)?#>)/, /^(?:\{\{(~)?#\*?)/, /^(?:\{\{(~)?\/)/, /^(?:\{\{(~)?\^\s*(~)?\}\})/, /^(?:\{\{(~)?\s*else\s*(~)?\}\})/, /^(?:\{\{(~)?\^)/, /^(?:\{\{(~)?\s*else\b)/, /^(?:\{\{(~)?\{)/, /^(?:\{\{(~)?&)/, /^(?:\{\{(~)?!--)/, /^(?:\{\{(~)?![\s\S]*?\}\})/, /^(?:\{\{(~)?\*?)/, /^(?:=)/, /^(?:\.\.)/, /^(?:\.(?=([=~}\s\/.)|])))/, /^(?:[\/.])/, /^(?:\s+)/, /^(?:\}(~)?\}\})/, /^(?:(~)?\}\})/, /^(?:"(\\["]|[^"])*")/, /^(?:'(\\[']|[^'])*')/, /^(?:@)/, /^(?:true(?=([~}\s)])))/, /^(?:false(?=([~}\s)])))/, /^(?:undefined(?=([~}\s)])))/, /^(?:null(?=([~}\s)])))/, /^(?:-?[0-9]+(?:\.[0-9]+)?(?=([~}\s)])))/, /^(?:as\s+\|)/, /^(?:\|)/, /^(?:([^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=([=~}\s\/.)|]))))/, /^(?:\[(\\\]|[^\]])*\])/, /^(?:.)/, /^(?:$)/];
      lexer.conditions = { mu: { rules: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44], inclusive: false }, emu: { rules: [2], inclusive: false }, com: { rules: [6], inclusive: false }, raw: { rules: [3, 4, 5], inclusive: false }, INITIAL: { rules: [0, 1, 44], inclusive: true } };
      return lexer;
    }();
    parser.lexer = lexer;
    function Parser() {
      this.yy = {};
    }
    Parser.prototype = parser;
    parser.Parser = Parser;
    return new Parser;
  }();
  exports.default = handlebars;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/visitor.js
var require_visitor = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  function Visitor() {
    this.parents = [];
  }
  Visitor.prototype = {
    constructor: Visitor,
    mutating: false,
    acceptKey: function acceptKey(node, name) {
      var value = this.accept(node[name]);
      if (this.mutating) {
        if (value && !Visitor.prototype[value.type]) {
          throw new _exception2["default"]('Unexpected node type "' + value.type + '" found when accepting ' + name + " on " + node.type);
        }
        node[name] = value;
      }
    },
    acceptRequired: function acceptRequired(node, name) {
      this.acceptKey(node, name);
      if (!node[name]) {
        throw new _exception2["default"](node.type + " requires " + name);
      }
    },
    acceptArray: function acceptArray(array) {
      for (var i = 0, l = array.length;i < l; i++) {
        this.acceptKey(array, i);
        if (!array[i]) {
          array.splice(i, 1);
          i--;
          l--;
        }
      }
    },
    accept: function accept(object) {
      if (!object) {
        return;
      }
      if (!this[object.type]) {
        throw new _exception2["default"]("Unknown type: " + object.type, object);
      }
      if (this.current) {
        this.parents.unshift(this.current);
      }
      this.current = object;
      var ret = this[object.type](object);
      this.current = this.parents.shift();
      if (!this.mutating || ret) {
        return ret;
      } else if (ret !== false) {
        return object;
      }
    },
    Program: function Program(program) {
      this.acceptArray(program.body);
    },
    MustacheStatement: visitSubExpression,
    Decorator: visitSubExpression,
    BlockStatement: visitBlock,
    DecoratorBlock: visitBlock,
    PartialStatement: visitPartial,
    PartialBlockStatement: function PartialBlockStatement(partial) {
      visitPartial.call(this, partial);
      this.acceptKey(partial, "program");
    },
    ContentStatement: function ContentStatement() {},
    CommentStatement: function CommentStatement() {},
    SubExpression: visitSubExpression,
    PathExpression: function PathExpression() {},
    StringLiteral: function StringLiteral() {},
    NumberLiteral: function NumberLiteral() {},
    BooleanLiteral: function BooleanLiteral() {},
    UndefinedLiteral: function UndefinedLiteral() {},
    NullLiteral: function NullLiteral() {},
    Hash: function Hash(hash) {
      this.acceptArray(hash.pairs);
    },
    HashPair: function HashPair(pair) {
      this.acceptRequired(pair, "value");
    }
  };
  function visitSubExpression(mustache) {
    this.acceptRequired(mustache, "path");
    this.acceptArray(mustache.params);
    this.acceptKey(mustache, "hash");
  }
  function visitBlock(block) {
    visitSubExpression.call(this, block);
    this.acceptKey(block, "program");
    this.acceptKey(block, "inverse");
  }
  function visitPartial(partial) {
    this.acceptRequired(partial, "name");
    this.acceptArray(partial.params);
    this.acceptKey(partial, "hash");
  }
  exports.default = Visitor;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/whitespace-control.js
var require_whitespace_control = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _visitor = require_visitor();
  var _visitor2 = _interopRequireDefault(_visitor);
  function WhitespaceControl() {
    var options = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];
    this.options = options;
  }
  WhitespaceControl.prototype = new _visitor2["default"];
  WhitespaceControl.prototype.Program = function(program) {
    var doStandalone = !this.options.ignoreStandalone;
    var isRoot = !this.isRootSeen;
    this.isRootSeen = true;
    var body = program.body;
    for (var i = 0, l = body.length;i < l; i++) {
      var current = body[i], strip = this.accept(current);
      if (!strip) {
        continue;
      }
      var _isPrevWhitespace = isPrevWhitespace(body, i, isRoot), _isNextWhitespace = isNextWhitespace(body, i, isRoot), openStandalone = strip.openStandalone && _isPrevWhitespace, closeStandalone = strip.closeStandalone && _isNextWhitespace, inlineStandalone = strip.inlineStandalone && _isPrevWhitespace && _isNextWhitespace;
      if (strip.close) {
        omitRight(body, i, true);
      }
      if (strip.open) {
        omitLeft(body, i, true);
      }
      if (doStandalone && inlineStandalone) {
        omitRight(body, i);
        if (omitLeft(body, i)) {
          if (current.type === "PartialStatement") {
            current.indent = /([ \t]+$)/.exec(body[i - 1].original)[1];
          }
        }
      }
      if (doStandalone && openStandalone) {
        omitRight((current.program || current.inverse).body);
        omitLeft(body, i);
      }
      if (doStandalone && closeStandalone) {
        omitRight(body, i);
        omitLeft((current.inverse || current.program).body);
      }
    }
    return program;
  };
  WhitespaceControl.prototype.BlockStatement = WhitespaceControl.prototype.DecoratorBlock = WhitespaceControl.prototype.PartialBlockStatement = function(block) {
    this.accept(block.program);
    this.accept(block.inverse);
    var program = block.program || block.inverse, inverse = block.program && block.inverse, firstInverse = inverse, lastInverse = inverse;
    if (inverse && inverse.chained) {
      firstInverse = inverse.body[0].program;
      while (lastInverse.chained) {
        lastInverse = lastInverse.body[lastInverse.body.length - 1].program;
      }
    }
    var strip = {
      open: block.openStrip.open,
      close: block.closeStrip.close,
      openStandalone: isNextWhitespace(program.body),
      closeStandalone: isPrevWhitespace((firstInverse || program).body)
    };
    if (block.openStrip.close) {
      omitRight(program.body, null, true);
    }
    if (inverse) {
      var inverseStrip = block.inverseStrip;
      if (inverseStrip.open) {
        omitLeft(program.body, null, true);
      }
      if (inverseStrip.close) {
        omitRight(firstInverse.body, null, true);
      }
      if (block.closeStrip.open) {
        omitLeft(lastInverse.body, null, true);
      }
      if (!this.options.ignoreStandalone && isPrevWhitespace(program.body) && isNextWhitespace(firstInverse.body)) {
        omitLeft(program.body);
        omitRight(firstInverse.body);
      }
    } else if (block.closeStrip.open) {
      omitLeft(program.body, null, true);
    }
    return strip;
  };
  WhitespaceControl.prototype.Decorator = WhitespaceControl.prototype.MustacheStatement = function(mustache) {
    return mustache.strip;
  };
  WhitespaceControl.prototype.PartialStatement = WhitespaceControl.prototype.CommentStatement = function(node) {
    var strip = node.strip || {};
    return {
      inlineStandalone: true,
      open: strip.open,
      close: strip.close
    };
  };
  function isPrevWhitespace(body, i, isRoot) {
    if (i === undefined) {
      i = body.length;
    }
    var prev = body[i - 1], sibling = body[i - 2];
    if (!prev) {
      return isRoot;
    }
    if (prev.type === "ContentStatement") {
      return (sibling || !isRoot ? /\r?\n\s*?$/ : /(^|\r?\n)\s*?$/).test(prev.original);
    }
  }
  function isNextWhitespace(body, i, isRoot) {
    if (i === undefined) {
      i = -1;
    }
    var next = body[i + 1], sibling = body[i + 2];
    if (!next) {
      return isRoot;
    }
    if (next.type === "ContentStatement") {
      return (sibling || !isRoot ? /^\s*?\r?\n/ : /^\s*?(\r?\n|$)/).test(next.original);
    }
  }
  function omitRight(body, i, multiple) {
    var current = body[i == null ? 0 : i + 1];
    if (!current || current.type !== "ContentStatement" || !multiple && current.rightStripped) {
      return;
    }
    var original = current.value;
    current.value = current.value.replace(multiple ? /^\s+/ : /^[ \t]*\r?\n?/, "");
    current.rightStripped = current.value !== original;
  }
  function omitLeft(body, i, multiple) {
    var current = body[i == null ? body.length - 1 : i - 1];
    if (!current || current.type !== "ContentStatement" || !multiple && current.leftStripped) {
      return;
    }
    var original = current.value;
    current.value = current.value.replace(multiple ? /\s+$/ : /[ \t]+$/, "");
    current.leftStripped = current.value !== original;
    return current.leftStripped;
  }
  exports.default = WhitespaceControl;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/helpers.js
var require_helpers2 = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.SourceLocation = SourceLocation;
  exports.id = id;
  exports.stripFlags = stripFlags;
  exports.stripComment = stripComment;
  exports.preparePath = preparePath;
  exports.prepareMustache = prepareMustache;
  exports.prepareRawBlock = prepareRawBlock;
  exports.prepareBlock = prepareBlock;
  exports.prepareProgram = prepareProgram;
  exports.preparePartialBlock = preparePartialBlock;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  function validateClose(open, close) {
    close = close.path ? close.path.original : close;
    if (open.path.original !== close) {
      var errorNode = { loc: open.path.loc };
      throw new _exception2["default"](open.path.original + " doesn't match " + close, errorNode);
    }
  }
  function SourceLocation(source, locInfo) {
    this.source = source;
    this.start = {
      line: locInfo.first_line,
      column: locInfo.first_column
    };
    this.end = {
      line: locInfo.last_line,
      column: locInfo.last_column
    };
  }
  function id(token) {
    if (/^\[.*\]$/.test(token)) {
      return token.substring(1, token.length - 1);
    } else {
      return token;
    }
  }
  function stripFlags(open, close) {
    return {
      open: open.charAt(2) === "~",
      close: close.charAt(close.length - 3) === "~"
    };
  }
  function stripComment(comment) {
    return comment.replace(/^\{\{~?!-?-?/, "").replace(/-?-?~?\}\}$/, "");
  }
  function preparePath(data, parts, loc) {
    loc = this.locInfo(loc);
    var original = data ? "@" : "", dig = [], depth = 0;
    for (var i = 0, l = parts.length;i < l; i++) {
      var part = parts[i].part, isLiteral = parts[i].original !== part;
      original += (parts[i].separator || "") + part;
      if (!isLiteral && (part === ".." || part === "." || part === "this")) {
        if (dig.length > 0) {
          throw new _exception2["default"]("Invalid path: " + original, { loc });
        } else if (part === "..") {
          depth++;
        }
      } else {
        dig.push(part);
      }
    }
    return {
      type: "PathExpression",
      data,
      depth,
      parts: dig,
      original,
      loc
    };
  }
  function prepareMustache(path, params, hash, open, strip, locInfo) {
    var escapeFlag = open.charAt(3) || open.charAt(2), escaped = escapeFlag !== "{" && escapeFlag !== "&";
    var decorator = /\*/.test(open);
    return {
      type: decorator ? "Decorator" : "MustacheStatement",
      path,
      params,
      hash,
      escaped,
      strip,
      loc: this.locInfo(locInfo)
    };
  }
  function prepareRawBlock(openRawBlock, contents, close, locInfo) {
    validateClose(openRawBlock, close);
    locInfo = this.locInfo(locInfo);
    var program = {
      type: "Program",
      body: contents,
      strip: {},
      loc: locInfo
    };
    return {
      type: "BlockStatement",
      path: openRawBlock.path,
      params: openRawBlock.params,
      hash: openRawBlock.hash,
      program,
      openStrip: {},
      inverseStrip: {},
      closeStrip: {},
      loc: locInfo
    };
  }
  function prepareBlock(openBlock, program, inverseAndProgram, close, inverted, locInfo) {
    if (close && close.path) {
      validateClose(openBlock, close);
    }
    var decorator = /\*/.test(openBlock.open);
    program.blockParams = openBlock.blockParams;
    var inverse = undefined, inverseStrip = undefined;
    if (inverseAndProgram) {
      if (decorator) {
        throw new _exception2["default"]("Unexpected inverse block on decorator", inverseAndProgram);
      }
      if (inverseAndProgram.chain) {
        inverseAndProgram.program.body[0].closeStrip = close.strip;
      }
      inverseStrip = inverseAndProgram.strip;
      inverse = inverseAndProgram.program;
    }
    if (inverted) {
      inverted = inverse;
      inverse = program;
      program = inverted;
    }
    return {
      type: decorator ? "DecoratorBlock" : "BlockStatement",
      path: openBlock.path,
      params: openBlock.params,
      hash: openBlock.hash,
      program,
      inverse,
      openStrip: openBlock.strip,
      inverseStrip,
      closeStrip: close && close.strip,
      loc: this.locInfo(locInfo)
    };
  }
  function prepareProgram(statements, loc) {
    if (!loc && statements.length) {
      var firstLoc = statements[0].loc, lastLoc = statements[statements.length - 1].loc;
      if (firstLoc && lastLoc) {
        loc = {
          source: firstLoc.source,
          start: {
            line: firstLoc.start.line,
            column: firstLoc.start.column
          },
          end: {
            line: lastLoc.end.line,
            column: lastLoc.end.column
          }
        };
      }
    }
    return {
      type: "Program",
      body: statements,
      strip: {},
      loc
    };
  }
  function preparePartialBlock(open, program, close, locInfo) {
    validateClose(open, close);
    return {
      type: "PartialBlockStatement",
      name: open.path,
      params: open.params,
      hash: open.hash,
      program,
      openStrip: open.strip,
      closeStrip: close && close.strip,
      loc: this.locInfo(locInfo)
    };
  }
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/base.js
var require_base2 = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.parseWithoutProcessing = parseWithoutProcessing;
  exports.parse = parse;
  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};
      if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key))
            newObj[key] = obj[key];
        }
      }
      newObj["default"] = obj;
      return newObj;
    }
  }
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _parser = require_parser();
  var _parser2 = _interopRequireDefault(_parser);
  var _whitespaceControl = require_whitespace_control();
  var _whitespaceControl2 = _interopRequireDefault(_whitespaceControl);
  var _helpers = require_helpers2();
  var Helpers = _interopRequireWildcard(_helpers);
  var _utils = require_utils();
  exports.parser = _parser2["default"];
  var yy = {};
  _utils.extend(yy, Helpers);
  function parseWithoutProcessing(input, options) {
    if (input.type === "Program") {
      return input;
    }
    _parser2["default"].yy = yy;
    yy.locInfo = function(locInfo) {
      return new yy.SourceLocation(options && options.srcName, locInfo);
    };
    var ast = _parser2["default"].parse(input);
    return ast;
  }
  function parse(input, options) {
    var ast = parseWithoutProcessing(input, options);
    var strip = new _whitespaceControl2["default"](options);
    return strip.accept(ast);
  }
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/compiler.js
var require_compiler = __commonJS(function(exports) {
  exports.__esModule = true;
  exports.Compiler = Compiler;
  exports.precompile = precompile;
  exports.compile = compile;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  var _utils = require_utils();
  var _ast = require_ast();
  var _ast2 = _interopRequireDefault(_ast);
  var slice = [].slice;
  function Compiler() {}
  Compiler.prototype = {
    compiler: Compiler,
    equals: function equals(other) {
      var len = this.opcodes.length;
      if (other.opcodes.length !== len) {
        return false;
      }
      for (var i = 0;i < len; i++) {
        var opcode = this.opcodes[i], otherOpcode = other.opcodes[i];
        if (opcode.opcode !== otherOpcode.opcode || !argEquals(opcode.args, otherOpcode.args)) {
          return false;
        }
      }
      len = this.children.length;
      for (var i = 0;i < len; i++) {
        if (!this.children[i].equals(other.children[i])) {
          return false;
        }
      }
      return true;
    },
    guid: 0,
    compile: function compile(program, options) {
      this.sourceNode = [];
      this.opcodes = [];
      this.children = [];
      this.options = options;
      this.stringParams = options.stringParams;
      this.trackIds = options.trackIds;
      options.blockParams = options.blockParams || [];
      options.knownHelpers = _utils.extend(Object.create(null), {
        helperMissing: true,
        blockHelperMissing: true,
        each: true,
        if: true,
        unless: true,
        with: true,
        log: true,
        lookup: true
      }, options.knownHelpers);
      return this.accept(program);
    },
    compileProgram: function compileProgram(program) {
      var childCompiler = new this.compiler, result = childCompiler.compile(program, this.options), guid = this.guid++;
      this.usePartial = this.usePartial || result.usePartial;
      this.children[guid] = result;
      this.useDepths = this.useDepths || result.useDepths;
      return guid;
    },
    accept: function accept(node) {
      if (!this[node.type]) {
        throw new _exception2["default"]("Unknown type: " + node.type, node);
      }
      this.sourceNode.unshift(node);
      var ret = this[node.type](node);
      this.sourceNode.shift();
      return ret;
    },
    Program: function Program(program) {
      this.options.blockParams.unshift(program.blockParams);
      var body = program.body, bodyLength = body.length;
      for (var i = 0;i < bodyLength; i++) {
        this.accept(body[i]);
      }
      this.options.blockParams.shift();
      this.isSimple = bodyLength === 1;
      this.blockParams = program.blockParams ? program.blockParams.length : 0;
      return this;
    },
    BlockStatement: function BlockStatement(block) {
      transformLiteralToPath(block);
      var { program, inverse } = block;
      program = program && this.compileProgram(program);
      inverse = inverse && this.compileProgram(inverse);
      var type = this.classifySexpr(block);
      if (type === "helper") {
        this.helperSexpr(block, program, inverse);
      } else if (type === "simple") {
        this.simpleSexpr(block);
        this.opcode("pushProgram", program);
        this.opcode("pushProgram", inverse);
        this.opcode("emptyHash");
        this.opcode("blockValue", block.path.original);
      } else {
        this.ambiguousSexpr(block, program, inverse);
        this.opcode("pushProgram", program);
        this.opcode("pushProgram", inverse);
        this.opcode("emptyHash");
        this.opcode("ambiguousBlockValue");
      }
      this.opcode("append");
    },
    DecoratorBlock: function DecoratorBlock(decorator) {
      var program = decorator.program && this.compileProgram(decorator.program);
      var params = this.setupFullMustacheParams(decorator, program, undefined), path = decorator.path;
      this.useDecorators = true;
      this.opcode("registerDecorator", params.length, path.original);
    },
    PartialStatement: function PartialStatement(partial) {
      this.usePartial = true;
      var program = partial.program;
      if (program) {
        program = this.compileProgram(partial.program);
      }
      var params = partial.params;
      if (params.length > 1) {
        throw new _exception2["default"]("Unsupported number of partial arguments: " + params.length, partial);
      } else if (!params.length) {
        if (this.options.explicitPartialContext) {
          this.opcode("pushLiteral", "undefined");
        } else {
          params.push({ type: "PathExpression", parts: [], depth: 0 });
        }
      }
      var partialName = partial.name.original, isDynamic = partial.name.type === "SubExpression";
      if (isDynamic) {
        this.accept(partial.name);
      }
      this.setupFullMustacheParams(partial, program, undefined, true);
      var indent = partial.indent || "";
      if (this.options.preventIndent && indent) {
        this.opcode("appendContent", indent);
        indent = "";
      }
      this.opcode("invokePartial", isDynamic, partialName, indent);
      this.opcode("append");
    },
    PartialBlockStatement: function PartialBlockStatement(partialBlock) {
      this.PartialStatement(partialBlock);
    },
    MustacheStatement: function MustacheStatement(mustache) {
      this.SubExpression(mustache);
      if (mustache.escaped && !this.options.noEscape) {
        this.opcode("appendEscaped");
      } else {
        this.opcode("append");
      }
    },
    Decorator: function Decorator(decorator) {
      this.DecoratorBlock(decorator);
    },
    ContentStatement: function ContentStatement(content) {
      if (content.value) {
        this.opcode("appendContent", content.value);
      }
    },
    CommentStatement: function CommentStatement() {},
    SubExpression: function SubExpression(sexpr) {
      transformLiteralToPath(sexpr);
      var type = this.classifySexpr(sexpr);
      if (type === "simple") {
        this.simpleSexpr(sexpr);
      } else if (type === "helper") {
        this.helperSexpr(sexpr);
      } else {
        this.ambiguousSexpr(sexpr);
      }
    },
    ambiguousSexpr: function ambiguousSexpr(sexpr, program, inverse) {
      var path = sexpr.path, name = path.parts[0], isBlock = program != null || inverse != null;
      this.opcode("getContext", path.depth);
      this.opcode("pushProgram", program);
      this.opcode("pushProgram", inverse);
      path.strict = true;
      this.accept(path);
      this.opcode("invokeAmbiguous", name, isBlock);
    },
    simpleSexpr: function simpleSexpr(sexpr) {
      var path = sexpr.path;
      path.strict = true;
      this.accept(path);
      this.opcode("resolvePossibleLambda");
    },
    helperSexpr: function helperSexpr(sexpr, program, inverse) {
      var params = this.setupFullMustacheParams(sexpr, program, inverse), path = sexpr.path, name = path.parts[0];
      if (this.options.knownHelpers[name]) {
        this.opcode("invokeKnownHelper", params.length, name);
      } else if (this.options.knownHelpersOnly) {
        throw new _exception2["default"]("You specified knownHelpersOnly, but used the unknown helper " + name, sexpr);
      } else {
        path.strict = true;
        path.falsy = true;
        this.accept(path);
        this.opcode("invokeHelper", params.length, path.original, _ast2["default"].helpers.simpleId(path));
      }
    },
    PathExpression: function PathExpression(path) {
      this.addDepth(path.depth);
      this.opcode("getContext", path.depth);
      var name = path.parts[0], scoped = _ast2["default"].helpers.scopedId(path), blockParamId = !path.depth && !scoped && this.blockParamIndex(name);
      if (blockParamId) {
        this.opcode("lookupBlockParam", blockParamId, path.parts);
      } else if (!name) {
        this.opcode("pushContext");
      } else if (path.data) {
        this.options.data = true;
        this.opcode("lookupData", path.depth, path.parts, path.strict);
      } else {
        this.opcode("lookupOnContext", path.parts, path.falsy, path.strict, scoped);
      }
    },
    StringLiteral: function StringLiteral(string) {
      this.opcode("pushString", string.value);
    },
    NumberLiteral: function NumberLiteral(number) {
      this.opcode("pushLiteral", number.value);
    },
    BooleanLiteral: function BooleanLiteral(bool) {
      this.opcode("pushLiteral", bool.value);
    },
    UndefinedLiteral: function UndefinedLiteral() {
      this.opcode("pushLiteral", "undefined");
    },
    NullLiteral: function NullLiteral() {
      this.opcode("pushLiteral", "null");
    },
    Hash: function Hash(hash) {
      var pairs = hash.pairs, i = 0, l = pairs.length;
      this.opcode("pushHash");
      for (;i < l; i++) {
        this.pushParam(pairs[i].value);
      }
      while (i--) {
        this.opcode("assignToHash", pairs[i].key);
      }
      this.opcode("popHash");
    },
    opcode: function opcode(name) {
      this.opcodes.push({
        opcode: name,
        args: slice.call(arguments, 1),
        loc: this.sourceNode[0].loc
      });
    },
    addDepth: function addDepth(depth) {
      if (!depth) {
        return;
      }
      this.useDepths = true;
    },
    classifySexpr: function classifySexpr(sexpr) {
      var isSimple = _ast2["default"].helpers.simpleId(sexpr.path);
      var isBlockParam = isSimple && !!this.blockParamIndex(sexpr.path.parts[0]);
      var isHelper = !isBlockParam && _ast2["default"].helpers.helperExpression(sexpr);
      var isEligible = !isBlockParam && (isHelper || isSimple);
      if (isEligible && !isHelper) {
        var _name = sexpr.path.parts[0], options = this.options;
        if (options.knownHelpers[_name]) {
          isHelper = true;
        } else if (options.knownHelpersOnly) {
          isEligible = false;
        }
      }
      if (isHelper) {
        return "helper";
      } else if (isEligible) {
        return "ambiguous";
      } else {
        return "simple";
      }
    },
    pushParams: function pushParams(params) {
      for (var i = 0, l = params.length;i < l; i++) {
        this.pushParam(params[i]);
      }
    },
    pushParam: function pushParam(val) {
      var value = val.value != null ? val.value : val.original || "";
      if (this.stringParams) {
        if (value.replace) {
          value = value.replace(/^(\.?\.\/)*/g, "").replace(/\//g, ".");
        }
        if (val.depth) {
          this.addDepth(val.depth);
        }
        this.opcode("getContext", val.depth || 0);
        this.opcode("pushStringParam", value, val.type);
        if (val.type === "SubExpression") {
          this.accept(val);
        }
      } else {
        if (this.trackIds) {
          var blockParamIndex = undefined;
          if (val.parts && !_ast2["default"].helpers.scopedId(val) && !val.depth) {
            blockParamIndex = this.blockParamIndex(val.parts[0]);
          }
          if (blockParamIndex) {
            var blockParamChild = val.parts.slice(1).join(".");
            this.opcode("pushId", "BlockParam", blockParamIndex, blockParamChild);
          } else {
            value = val.original || value;
            if (value.replace) {
              value = value.replace(/^this(?:\.|$)/, "").replace(/^\.\//, "").replace(/^\.$/, "");
            }
            this.opcode("pushId", val.type, value);
          }
        }
        this.accept(val);
      }
    },
    setupFullMustacheParams: function setupFullMustacheParams(sexpr, program, inverse, omitEmpty) {
      var params = sexpr.params;
      this.pushParams(params);
      this.opcode("pushProgram", program);
      this.opcode("pushProgram", inverse);
      if (sexpr.hash) {
        this.accept(sexpr.hash);
      } else {
        this.opcode("emptyHash", omitEmpty);
      }
      return params;
    },
    blockParamIndex: function blockParamIndex(name) {
      for (var depth = 0, len = this.options.blockParams.length;depth < len; depth++) {
        var blockParams = this.options.blockParams[depth], param = blockParams && _utils.indexOf(blockParams, name);
        if (blockParams && param >= 0) {
          return [depth, param];
        }
      }
    }
  };
  function precompile(input, options, env) {
    if (input == null || typeof input !== "string" && input.type !== "Program") {
      throw new _exception2["default"]("You must pass a string or Handlebars AST to Handlebars.precompile. You passed " + input);
    }
    options = options || {};
    if (!("data" in options)) {
      options.data = true;
    }
    if (options.compat) {
      options.useDepths = true;
    }
    var ast = env.parse(input, options), environment = new env.Compiler().compile(ast, options);
    return new env.JavaScriptCompiler().compile(environment, options);
  }
  function compile(input, options, env) {
    if (options === undefined)
      options = {};
    if (input == null || typeof input !== "string" && input.type !== "Program") {
      throw new _exception2["default"]("You must pass a string or Handlebars AST to Handlebars.compile. You passed " + input);
    }
    options = _utils.extend({}, options);
    if (!("data" in options)) {
      options.data = true;
    }
    if (options.compat) {
      options.useDepths = true;
    }
    var compiled = undefined;
    function compileInput() {
      var ast = env.parse(input, options), environment = new env.Compiler().compile(ast, options), templateSpec = new env.JavaScriptCompiler().compile(environment, options, undefined, true);
      return env.template(templateSpec);
    }
    function ret(context, execOptions) {
      if (!compiled) {
        compiled = compileInput();
      }
      return compiled.call(this, context, execOptions);
    }
    ret._setup = function(setupOptions) {
      if (!compiled) {
        compiled = compileInput();
      }
      return compiled._setup(setupOptions);
    };
    ret._child = function(i, data, blockParams, depths) {
      if (!compiled) {
        compiled = compileInput();
      }
      return compiled._child(i, data, blockParams, depths);
    };
    return ret;
  }
  function argEquals(a, b) {
    if (a === b) {
      return true;
    }
    if (_utils.isArray(a) && _utils.isArray(b) && a.length === b.length) {
      for (var i = 0;i < a.length; i++) {
        if (!argEquals(a[i], b[i])) {
          return false;
        }
      }
      return true;
    }
  }
  function transformLiteralToPath(sexpr) {
    if (!sexpr.path.parts) {
      var literal = sexpr.path;
      sexpr.path = {
        type: "PathExpression",
        data: false,
        depth: 0,
        parts: [literal.original + ""],
        original: literal.original + "",
        loc: literal.loc
      };
    }
  }
});

// node_modules/source-map/lib/base64.js
var require_base64 = __commonJS(function(exports) {
  var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  exports.encode = function(number) {
    if (0 <= number && number < intToCharMap.length) {
      return intToCharMap[number];
    }
    throw new TypeError("Must be between 0 and 63: " + number);
  };
  exports.decode = function(charCode) {
    var bigA = 65;
    var bigZ = 90;
    var littleA = 97;
    var littleZ = 122;
    var zero = 48;
    var nine = 57;
    var plus = 43;
    var slash = 47;
    var littleOffset = 26;
    var numberOffset = 52;
    if (bigA <= charCode && charCode <= bigZ) {
      return charCode - bigA;
    }
    if (littleA <= charCode && charCode <= littleZ) {
      return charCode - littleA + littleOffset;
    }
    if (zero <= charCode && charCode <= nine) {
      return charCode - zero + numberOffset;
    }
    if (charCode == plus) {
      return 62;
    }
    if (charCode == slash) {
      return 63;
    }
    return -1;
  };
});

// node_modules/source-map/lib/base64-vlq.js
var require_base64_vlq = __commonJS(function(exports) {
  var base64 = require_base64();
  var VLQ_BASE_SHIFT = 5;
  var VLQ_BASE = 1 << VLQ_BASE_SHIFT;
  var VLQ_BASE_MASK = VLQ_BASE - 1;
  var VLQ_CONTINUATION_BIT = VLQ_BASE;
  function toVLQSigned(aValue) {
    return aValue < 0 ? (-aValue << 1) + 1 : (aValue << 1) + 0;
  }
  function fromVLQSigned(aValue) {
    var isNegative = (aValue & 1) === 1;
    var shifted = aValue >> 1;
    return isNegative ? -shifted : shifted;
  }
  exports.encode = function base64VLQ_encode(aValue) {
    var encoded = "";
    var digit;
    var vlq = toVLQSigned(aValue);
    do {
      digit = vlq & VLQ_BASE_MASK;
      vlq >>>= VLQ_BASE_SHIFT;
      if (vlq > 0) {
        digit |= VLQ_CONTINUATION_BIT;
      }
      encoded += base64.encode(digit);
    } while (vlq > 0);
    return encoded;
  };
  exports.decode = function base64VLQ_decode(aStr, aIndex, aOutParam) {
    var strLen = aStr.length;
    var result = 0;
    var shift = 0;
    var continuation, digit;
    do {
      if (aIndex >= strLen) {
        throw new Error("Expected more digits in base 64 VLQ value.");
      }
      digit = base64.decode(aStr.charCodeAt(aIndex++));
      if (digit === -1) {
        throw new Error("Invalid base64 digit: " + aStr.charAt(aIndex - 1));
      }
      continuation = !!(digit & VLQ_CONTINUATION_BIT);
      digit &= VLQ_BASE_MASK;
      result = result + (digit << shift);
      shift += VLQ_BASE_SHIFT;
    } while (continuation);
    aOutParam.value = fromVLQSigned(result);
    aOutParam.rest = aIndex;
  };
});

// node_modules/source-map/lib/util.js
var require_util = __commonJS(function(exports) {
  function getArg(aArgs, aName, aDefaultValue) {
    if (aName in aArgs) {
      return aArgs[aName];
    } else if (arguments.length === 3) {
      return aDefaultValue;
    } else {
      throw new Error('"' + aName + '" is a required argument.');
    }
  }
  exports.getArg = getArg;
  var urlRegexp = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/;
  var dataUrlRegexp = /^data:.+\,.+$/;
  function urlParse(aUrl) {
    var match = aUrl.match(urlRegexp);
    if (!match) {
      return null;
    }
    return {
      scheme: match[1],
      auth: match[2],
      host: match[3],
      port: match[4],
      path: match[5]
    };
  }
  exports.urlParse = urlParse;
  function urlGenerate(aParsedUrl) {
    var url = "";
    if (aParsedUrl.scheme) {
      url += aParsedUrl.scheme + ":";
    }
    url += "//";
    if (aParsedUrl.auth) {
      url += aParsedUrl.auth + "@";
    }
    if (aParsedUrl.host) {
      url += aParsedUrl.host;
    }
    if (aParsedUrl.port) {
      url += ":" + aParsedUrl.port;
    }
    if (aParsedUrl.path) {
      url += aParsedUrl.path;
    }
    return url;
  }
  exports.urlGenerate = urlGenerate;
  function normalize(aPath) {
    var path = aPath;
    var url = urlParse(aPath);
    if (url) {
      if (!url.path) {
        return aPath;
      }
      path = url.path;
    }
    var isAbsolute = exports.isAbsolute(path);
    var parts = path.split(/\/+/);
    for (var part, up = 0, i = parts.length - 1;i >= 0; i--) {
      part = parts[i];
      if (part === ".") {
        parts.splice(i, 1);
      } else if (part === "..") {
        up++;
      } else if (up > 0) {
        if (part === "") {
          parts.splice(i + 1, up);
          up = 0;
        } else {
          parts.splice(i, 2);
          up--;
        }
      }
    }
    path = parts.join("/");
    if (path === "") {
      path = isAbsolute ? "/" : ".";
    }
    if (url) {
      url.path = path;
      return urlGenerate(url);
    }
    return path;
  }
  exports.normalize = normalize;
  function join(aRoot, aPath) {
    if (aRoot === "") {
      aRoot = ".";
    }
    if (aPath === "") {
      aPath = ".";
    }
    var aPathUrl = urlParse(aPath);
    var aRootUrl = urlParse(aRoot);
    if (aRootUrl) {
      aRoot = aRootUrl.path || "/";
    }
    if (aPathUrl && !aPathUrl.scheme) {
      if (aRootUrl) {
        aPathUrl.scheme = aRootUrl.scheme;
      }
      return urlGenerate(aPathUrl);
    }
    if (aPathUrl || aPath.match(dataUrlRegexp)) {
      return aPath;
    }
    if (aRootUrl && !aRootUrl.host && !aRootUrl.path) {
      aRootUrl.host = aPath;
      return urlGenerate(aRootUrl);
    }
    var joined = aPath.charAt(0) === "/" ? aPath : normalize(aRoot.replace(/\/+$/, "") + "/" + aPath);
    if (aRootUrl) {
      aRootUrl.path = joined;
      return urlGenerate(aRootUrl);
    }
    return joined;
  }
  exports.join = join;
  exports.isAbsolute = function(aPath) {
    return aPath.charAt(0) === "/" || urlRegexp.test(aPath);
  };
  function relative(aRoot, aPath) {
    if (aRoot === "") {
      aRoot = ".";
    }
    aRoot = aRoot.replace(/\/$/, "");
    var level = 0;
    while (aPath.indexOf(aRoot + "/") !== 0) {
      var index = aRoot.lastIndexOf("/");
      if (index < 0) {
        return aPath;
      }
      aRoot = aRoot.slice(0, index);
      if (aRoot.match(/^([^\/]+:\/)?\/*$/)) {
        return aPath;
      }
      ++level;
    }
    return Array(level + 1).join("../") + aPath.substr(aRoot.length + 1);
  }
  exports.relative = relative;
  var supportsNullProto = function() {
    var obj = Object.create(null);
    return !("__proto__" in obj);
  }();
  function identity(s) {
    return s;
  }
  function toSetString(aStr) {
    if (isProtoString(aStr)) {
      return "$" + aStr;
    }
    return aStr;
  }
  exports.toSetString = supportsNullProto ? identity : toSetString;
  function fromSetString(aStr) {
    if (isProtoString(aStr)) {
      return aStr.slice(1);
    }
    return aStr;
  }
  exports.fromSetString = supportsNullProto ? identity : fromSetString;
  function isProtoString(s) {
    if (!s) {
      return false;
    }
    var length = s.length;
    if (length < 9) {
      return false;
    }
    if (s.charCodeAt(length - 1) !== 95 || s.charCodeAt(length - 2) !== 95 || s.charCodeAt(length - 3) !== 111 || s.charCodeAt(length - 4) !== 116 || s.charCodeAt(length - 5) !== 111 || s.charCodeAt(length - 6) !== 114 || s.charCodeAt(length - 7) !== 112 || s.charCodeAt(length - 8) !== 95 || s.charCodeAt(length - 9) !== 95) {
      return false;
    }
    for (var i = length - 10;i >= 0; i--) {
      if (s.charCodeAt(i) !== 36) {
        return false;
      }
    }
    return true;
  }
  function compareByOriginalPositions(mappingA, mappingB, onlyCompareOriginal) {
    var cmp = strcmp(mappingA.source, mappingB.source);
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalLine - mappingB.originalLine;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalColumn - mappingB.originalColumn;
    if (cmp !== 0 || onlyCompareOriginal) {
      return cmp;
    }
    cmp = mappingA.generatedColumn - mappingB.generatedColumn;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.generatedLine - mappingB.generatedLine;
    if (cmp !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  }
  exports.compareByOriginalPositions = compareByOriginalPositions;
  function compareByGeneratedPositionsDeflated(mappingA, mappingB, onlyCompareGenerated) {
    var cmp = mappingA.generatedLine - mappingB.generatedLine;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.generatedColumn - mappingB.generatedColumn;
    if (cmp !== 0 || onlyCompareGenerated) {
      return cmp;
    }
    cmp = strcmp(mappingA.source, mappingB.source);
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalLine - mappingB.originalLine;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalColumn - mappingB.originalColumn;
    if (cmp !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  }
  exports.compareByGeneratedPositionsDeflated = compareByGeneratedPositionsDeflated;
  function strcmp(aStr1, aStr2) {
    if (aStr1 === aStr2) {
      return 0;
    }
    if (aStr1 === null) {
      return 1;
    }
    if (aStr2 === null) {
      return -1;
    }
    if (aStr1 > aStr2) {
      return 1;
    }
    return -1;
  }
  function compareByGeneratedPositionsInflated(mappingA, mappingB) {
    var cmp = mappingA.generatedLine - mappingB.generatedLine;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.generatedColumn - mappingB.generatedColumn;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = strcmp(mappingA.source, mappingB.source);
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalLine - mappingB.originalLine;
    if (cmp !== 0) {
      return cmp;
    }
    cmp = mappingA.originalColumn - mappingB.originalColumn;
    if (cmp !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  }
  exports.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
  function parseSourceMapInput(str) {
    return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
  }
  exports.parseSourceMapInput = parseSourceMapInput;
  function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
    sourceURL = sourceURL || "";
    if (sourceRoot) {
      if (sourceRoot[sourceRoot.length - 1] !== "/" && sourceURL[0] !== "/") {
        sourceRoot += "/";
      }
      sourceURL = sourceRoot + sourceURL;
    }
    if (sourceMapURL) {
      var parsed = urlParse(sourceMapURL);
      if (!parsed) {
        throw new Error("sourceMapURL could not be parsed");
      }
      if (parsed.path) {
        var index = parsed.path.lastIndexOf("/");
        if (index >= 0) {
          parsed.path = parsed.path.substring(0, index + 1);
        }
      }
      sourceURL = join(urlGenerate(parsed), sourceURL);
    }
    return normalize(sourceURL);
  }
  exports.computeSourceURL = computeSourceURL;
});

// node_modules/source-map/lib/array-set.js
var require_array_set = __commonJS(function(exports) {
  var util = require_util();
  var has = Object.prototype.hasOwnProperty;
  var hasNativeMap = typeof Map !== "undefined";
  function ArraySet() {
    this._array = [];
    this._set = hasNativeMap ? new Map : Object.create(null);
  }
  ArraySet.fromArray = function ArraySet_fromArray(aArray, aAllowDuplicates) {
    var set = new ArraySet;
    for (var i = 0, len = aArray.length;i < len; i++) {
      set.add(aArray[i], aAllowDuplicates);
    }
    return set;
  };
  ArraySet.prototype.size = function ArraySet_size() {
    return hasNativeMap ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  };
  ArraySet.prototype.add = function ArraySet_add(aStr, aAllowDuplicates) {
    var sStr = hasNativeMap ? aStr : util.toSetString(aStr);
    var isDuplicate = hasNativeMap ? this.has(aStr) : has.call(this._set, sStr);
    var idx = this._array.length;
    if (!isDuplicate || aAllowDuplicates) {
      this._array.push(aStr);
    }
    if (!isDuplicate) {
      if (hasNativeMap) {
        this._set.set(aStr, idx);
      } else {
        this._set[sStr] = idx;
      }
    }
  };
  ArraySet.prototype.has = function ArraySet_has(aStr) {
    if (hasNativeMap) {
      return this._set.has(aStr);
    } else {
      var sStr = util.toSetString(aStr);
      return has.call(this._set, sStr);
    }
  };
  ArraySet.prototype.indexOf = function ArraySet_indexOf(aStr) {
    if (hasNativeMap) {
      var idx = this._set.get(aStr);
      if (idx >= 0) {
        return idx;
      }
    } else {
      var sStr = util.toSetString(aStr);
      if (has.call(this._set, sStr)) {
        return this._set[sStr];
      }
    }
    throw new Error('"' + aStr + '" is not in the set.');
  };
  ArraySet.prototype.at = function ArraySet_at(aIdx) {
    if (aIdx >= 0 && aIdx < this._array.length) {
      return this._array[aIdx];
    }
    throw new Error("No element indexed by " + aIdx);
  };
  ArraySet.prototype.toArray = function ArraySet_toArray() {
    return this._array.slice();
  };
  exports.ArraySet = ArraySet;
});

// node_modules/source-map/lib/mapping-list.js
var require_mapping_list = __commonJS(function(exports) {
  var util = require_util();
  function generatedPositionAfter(mappingA, mappingB) {
    var lineA = mappingA.generatedLine;
    var lineB = mappingB.generatedLine;
    var columnA = mappingA.generatedColumn;
    var columnB = mappingB.generatedColumn;
    return lineB > lineA || lineB == lineA && columnB >= columnA || util.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0;
  }
  function MappingList() {
    this._array = [];
    this._sorted = true;
    this._last = { generatedLine: -1, generatedColumn: 0 };
  }
  MappingList.prototype.unsortedForEach = function MappingList_forEach(aCallback, aThisArg) {
    this._array.forEach(aCallback, aThisArg);
  };
  MappingList.prototype.add = function MappingList_add(aMapping) {
    if (generatedPositionAfter(this._last, aMapping)) {
      this._last = aMapping;
      this._array.push(aMapping);
    } else {
      this._sorted = false;
      this._array.push(aMapping);
    }
  };
  MappingList.prototype.toArray = function MappingList_toArray() {
    if (!this._sorted) {
      this._array.sort(util.compareByGeneratedPositionsInflated);
      this._sorted = true;
    }
    return this._array;
  };
  exports.MappingList = MappingList;
});

// node_modules/source-map/lib/source-map-generator.js
var require_source_map_generator = __commonJS(function(exports) {
  var base64VLQ = require_base64_vlq();
  var util = require_util();
  var ArraySet = require_array_set().ArraySet;
  var MappingList = require_mapping_list().MappingList;
  function SourceMapGenerator(aArgs) {
    if (!aArgs) {
      aArgs = {};
    }
    this._file = util.getArg(aArgs, "file", null);
    this._sourceRoot = util.getArg(aArgs, "sourceRoot", null);
    this._skipValidation = util.getArg(aArgs, "skipValidation", false);
    this._sources = new ArraySet;
    this._names = new ArraySet;
    this._mappings = new MappingList;
    this._sourcesContents = null;
  }
  SourceMapGenerator.prototype._version = 3;
  SourceMapGenerator.fromSourceMap = function SourceMapGenerator_fromSourceMap(aSourceMapConsumer) {
    var sourceRoot = aSourceMapConsumer.sourceRoot;
    var generator = new SourceMapGenerator({
      file: aSourceMapConsumer.file,
      sourceRoot
    });
    aSourceMapConsumer.eachMapping(function(mapping) {
      var newMapping = {
        generated: {
          line: mapping.generatedLine,
          column: mapping.generatedColumn
        }
      };
      if (mapping.source != null) {
        newMapping.source = mapping.source;
        if (sourceRoot != null) {
          newMapping.source = util.relative(sourceRoot, newMapping.source);
        }
        newMapping.original = {
          line: mapping.originalLine,
          column: mapping.originalColumn
        };
        if (mapping.name != null) {
          newMapping.name = mapping.name;
        }
      }
      generator.addMapping(newMapping);
    });
    aSourceMapConsumer.sources.forEach(function(sourceFile) {
      var sourceRelative = sourceFile;
      if (sourceRoot !== null) {
        sourceRelative = util.relative(sourceRoot, sourceFile);
      }
      if (!generator._sources.has(sourceRelative)) {
        generator._sources.add(sourceRelative);
      }
      var content = aSourceMapConsumer.sourceContentFor(sourceFile);
      if (content != null) {
        generator.setSourceContent(sourceFile, content);
      }
    });
    return generator;
  };
  SourceMapGenerator.prototype.addMapping = function SourceMapGenerator_addMapping(aArgs) {
    var generated = util.getArg(aArgs, "generated");
    var original = util.getArg(aArgs, "original", null);
    var source = util.getArg(aArgs, "source", null);
    var name = util.getArg(aArgs, "name", null);
    if (!this._skipValidation) {
      this._validateMapping(generated, original, source, name);
    }
    if (source != null) {
      source = String(source);
      if (!this._sources.has(source)) {
        this._sources.add(source);
      }
    }
    if (name != null) {
      name = String(name);
      if (!this._names.has(name)) {
        this._names.add(name);
      }
    }
    this._mappings.add({
      generatedLine: generated.line,
      generatedColumn: generated.column,
      originalLine: original != null && original.line,
      originalColumn: original != null && original.column,
      source,
      name
    });
  };
  SourceMapGenerator.prototype.setSourceContent = function SourceMapGenerator_setSourceContent(aSourceFile, aSourceContent) {
    var source = aSourceFile;
    if (this._sourceRoot != null) {
      source = util.relative(this._sourceRoot, source);
    }
    if (aSourceContent != null) {
      if (!this._sourcesContents) {
        this._sourcesContents = Object.create(null);
      }
      this._sourcesContents[util.toSetString(source)] = aSourceContent;
    } else if (this._sourcesContents) {
      delete this._sourcesContents[util.toSetString(source)];
      if (Object.keys(this._sourcesContents).length === 0) {
        this._sourcesContents = null;
      }
    }
  };
  SourceMapGenerator.prototype.applySourceMap = function SourceMapGenerator_applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
    var sourceFile = aSourceFile;
    if (aSourceFile == null) {
      if (aSourceMapConsumer.file == null) {
        throw new Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, " + `or the source map's "file" property. Both were omitted.`);
      }
      sourceFile = aSourceMapConsumer.file;
    }
    var sourceRoot = this._sourceRoot;
    if (sourceRoot != null) {
      sourceFile = util.relative(sourceRoot, sourceFile);
    }
    var newSources = new ArraySet;
    var newNames = new ArraySet;
    this._mappings.unsortedForEach(function(mapping) {
      if (mapping.source === sourceFile && mapping.originalLine != null) {
        var original = aSourceMapConsumer.originalPositionFor({
          line: mapping.originalLine,
          column: mapping.originalColumn
        });
        if (original.source != null) {
          mapping.source = original.source;
          if (aSourceMapPath != null) {
            mapping.source = util.join(aSourceMapPath, mapping.source);
          }
          if (sourceRoot != null) {
            mapping.source = util.relative(sourceRoot, mapping.source);
          }
          mapping.originalLine = original.line;
          mapping.originalColumn = original.column;
          if (original.name != null) {
            mapping.name = original.name;
          }
        }
      }
      var source = mapping.source;
      if (source != null && !newSources.has(source)) {
        newSources.add(source);
      }
      var name = mapping.name;
      if (name != null && !newNames.has(name)) {
        newNames.add(name);
      }
    }, this);
    this._sources = newSources;
    this._names = newNames;
    aSourceMapConsumer.sources.forEach(function(sourceFile) {
      var content = aSourceMapConsumer.sourceContentFor(sourceFile);
      if (content != null) {
        if (aSourceMapPath != null) {
          sourceFile = util.join(aSourceMapPath, sourceFile);
        }
        if (sourceRoot != null) {
          sourceFile = util.relative(sourceRoot, sourceFile);
        }
        this.setSourceContent(sourceFile, content);
      }
    }, this);
  };
  SourceMapGenerator.prototype._validateMapping = function SourceMapGenerator_validateMapping(aGenerated, aOriginal, aSource, aName) {
    if (aOriginal && typeof aOriginal.line !== "number" && typeof aOriginal.column !== "number") {
      throw new Error("original.line and original.column are not numbers -- you probably meant to omit " + "the original mapping entirely and only map the generated position. If so, pass " + "null for the original mapping instead of an object with empty or null values.");
    }
    if (aGenerated && "line" in aGenerated && "column" in aGenerated && aGenerated.line > 0 && aGenerated.column >= 0 && !aOriginal && !aSource && !aName) {
      return;
    } else if (aGenerated && "line" in aGenerated && "column" in aGenerated && aOriginal && "line" in aOriginal && "column" in aOriginal && aGenerated.line > 0 && aGenerated.column >= 0 && aOriginal.line > 0 && aOriginal.column >= 0 && aSource) {
      return;
    } else {
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: aGenerated,
        source: aSource,
        original: aOriginal,
        name: aName
      }));
    }
  };
  SourceMapGenerator.prototype._serializeMappings = function SourceMapGenerator_serializeMappings() {
    var previousGeneratedColumn = 0;
    var previousGeneratedLine = 1;
    var previousOriginalColumn = 0;
    var previousOriginalLine = 0;
    var previousName = 0;
    var previousSource = 0;
    var result = "";
    var next;
    var mapping;
    var nameIdx;
    var sourceIdx;
    var mappings = this._mappings.toArray();
    for (var i = 0, len = mappings.length;i < len; i++) {
      mapping = mappings[i];
      next = "";
      if (mapping.generatedLine !== previousGeneratedLine) {
        previousGeneratedColumn = 0;
        while (mapping.generatedLine !== previousGeneratedLine) {
          next += ";";
          previousGeneratedLine++;
        }
      } else {
        if (i > 0) {
          if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
            continue;
          }
          next += ",";
        }
      }
      next += base64VLQ.encode(mapping.generatedColumn - previousGeneratedColumn);
      previousGeneratedColumn = mapping.generatedColumn;
      if (mapping.source != null) {
        sourceIdx = this._sources.indexOf(mapping.source);
        next += base64VLQ.encode(sourceIdx - previousSource);
        previousSource = sourceIdx;
        next += base64VLQ.encode(mapping.originalLine - 1 - previousOriginalLine);
        previousOriginalLine = mapping.originalLine - 1;
        next += base64VLQ.encode(mapping.originalColumn - previousOriginalColumn);
        previousOriginalColumn = mapping.originalColumn;
        if (mapping.name != null) {
          nameIdx = this._names.indexOf(mapping.name);
          next += base64VLQ.encode(nameIdx - previousName);
          previousName = nameIdx;
        }
      }
      result += next;
    }
    return result;
  };
  SourceMapGenerator.prototype._generateSourcesContent = function SourceMapGenerator_generateSourcesContent(aSources, aSourceRoot) {
    return aSources.map(function(source) {
      if (!this._sourcesContents) {
        return null;
      }
      if (aSourceRoot != null) {
        source = util.relative(aSourceRoot, source);
      }
      var key = util.toSetString(source);
      return Object.prototype.hasOwnProperty.call(this._sourcesContents, key) ? this._sourcesContents[key] : null;
    }, this);
  };
  SourceMapGenerator.prototype.toJSON = function SourceMapGenerator_toJSON() {
    var map = {
      version: this._version,
      sources: this._sources.toArray(),
      names: this._names.toArray(),
      mappings: this._serializeMappings()
    };
    if (this._file != null) {
      map.file = this._file;
    }
    if (this._sourceRoot != null) {
      map.sourceRoot = this._sourceRoot;
    }
    if (this._sourcesContents) {
      map.sourcesContent = this._generateSourcesContent(map.sources, map.sourceRoot);
    }
    return map;
  };
  SourceMapGenerator.prototype.toString = function SourceMapGenerator_toString() {
    return JSON.stringify(this.toJSON());
  };
  exports.SourceMapGenerator = SourceMapGenerator;
});

// node_modules/source-map/lib/binary-search.js
var require_binary_search = __commonJS(function(exports) {
  exports.GREATEST_LOWER_BOUND = 1;
  exports.LEAST_UPPER_BOUND = 2;
  function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
    var mid = Math.floor((aHigh - aLow) / 2) + aLow;
    var cmp = aCompare(aNeedle, aHaystack[mid], true);
    if (cmp === 0) {
      return mid;
    } else if (cmp > 0) {
      if (aHigh - mid > 1) {
        return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
      }
      if (aBias == exports.LEAST_UPPER_BOUND) {
        return aHigh < aHaystack.length ? aHigh : -1;
      } else {
        return mid;
      }
    } else {
      if (mid - aLow > 1) {
        return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
      }
      if (aBias == exports.LEAST_UPPER_BOUND) {
        return mid;
      } else {
        return aLow < 0 ? -1 : aLow;
      }
    }
  }
  exports.search = function search(aNeedle, aHaystack, aCompare, aBias) {
    if (aHaystack.length === 0) {
      return -1;
    }
    var index = recursiveSearch(-1, aHaystack.length, aNeedle, aHaystack, aCompare, aBias || exports.GREATEST_LOWER_BOUND);
    if (index < 0) {
      return -1;
    }
    while (index - 1 >= 0) {
      if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) {
        break;
      }
      --index;
    }
    return index;
  };
});

// node_modules/source-map/lib/quick-sort.js
var require_quick_sort = __commonJS(function(exports) {
  function swap(ary, x, y) {
    var temp = ary[x];
    ary[x] = ary[y];
    ary[y] = temp;
  }
  function randomIntInRange(low, high) {
    return Math.round(low + Math.random() * (high - low));
  }
  function doQuickSort(ary, comparator, p, r) {
    if (p < r) {
      var pivotIndex = randomIntInRange(p, r);
      var i = p - 1;
      swap(ary, pivotIndex, r);
      var pivot = ary[r];
      for (var j = p;j < r; j++) {
        if (comparator(ary[j], pivot) <= 0) {
          i += 1;
          swap(ary, i, j);
        }
      }
      swap(ary, i + 1, j);
      var q = i + 1;
      doQuickSort(ary, comparator, p, q - 1);
      doQuickSort(ary, comparator, q + 1, r);
    }
  }
  exports.quickSort = function(ary, comparator) {
    doQuickSort(ary, comparator, 0, ary.length - 1);
  };
});

// node_modules/source-map/lib/source-map-consumer.js
var require_source_map_consumer = __commonJS(function(exports) {
  var util = require_util();
  var binarySearch = require_binary_search();
  var ArraySet = require_array_set().ArraySet;
  var base64VLQ = require_base64_vlq();
  var quickSort = require_quick_sort().quickSort;
  function SourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    return sourceMap.sections != null ? new IndexedSourceMapConsumer(sourceMap, aSourceMapURL) : new BasicSourceMapConsumer(sourceMap, aSourceMapURL);
  }
  SourceMapConsumer.fromSourceMap = function(aSourceMap, aSourceMapURL) {
    return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
  };
  SourceMapConsumer.prototype._version = 3;
  SourceMapConsumer.prototype.__generatedMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_generatedMappings", {
    configurable: true,
    enumerable: true,
    get: function() {
      if (!this.__generatedMappings) {
        this._parseMappings(this._mappings, this.sourceRoot);
      }
      return this.__generatedMappings;
    }
  });
  SourceMapConsumer.prototype.__originalMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_originalMappings", {
    configurable: true,
    enumerable: true,
    get: function() {
      if (!this.__originalMappings) {
        this._parseMappings(this._mappings, this.sourceRoot);
      }
      return this.__originalMappings;
    }
  });
  SourceMapConsumer.prototype._charIsMappingSeparator = function SourceMapConsumer_charIsMappingSeparator(aStr, index) {
    var c = aStr.charAt(index);
    return c === ";" || c === ",";
  };
  SourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    throw new Error("Subclasses must implement _parseMappings");
  };
  SourceMapConsumer.GENERATED_ORDER = 1;
  SourceMapConsumer.ORIGINAL_ORDER = 2;
  SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
  SourceMapConsumer.LEAST_UPPER_BOUND = 2;
  SourceMapConsumer.prototype.eachMapping = function SourceMapConsumer_eachMapping(aCallback, aContext, aOrder) {
    var context = aContext || null;
    var order = aOrder || SourceMapConsumer.GENERATED_ORDER;
    var mappings;
    switch (order) {
      case SourceMapConsumer.GENERATED_ORDER:
        mappings = this._generatedMappings;
        break;
      case SourceMapConsumer.ORIGINAL_ORDER:
        mappings = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var sourceRoot = this.sourceRoot;
    mappings.map(function(mapping) {
      var source = mapping.source === null ? null : this._sources.at(mapping.source);
      source = util.computeSourceURL(sourceRoot, source, this._sourceMapURL);
      return {
        source,
        generatedLine: mapping.generatedLine,
        generatedColumn: mapping.generatedColumn,
        originalLine: mapping.originalLine,
        originalColumn: mapping.originalColumn,
        name: mapping.name === null ? null : this._names.at(mapping.name)
      };
    }, this).forEach(aCallback, context);
  };
  SourceMapConsumer.prototype.allGeneratedPositionsFor = function SourceMapConsumer_allGeneratedPositionsFor(aArgs) {
    var line = util.getArg(aArgs, "line");
    var needle = {
      source: util.getArg(aArgs, "source"),
      originalLine: line,
      originalColumn: util.getArg(aArgs, "column", 0)
    };
    needle.source = this._findSourceIndex(needle.source);
    if (needle.source < 0) {
      return [];
    }
    var mappings = [];
    var index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, binarySearch.LEAST_UPPER_BOUND);
    if (index >= 0) {
      var mapping = this._originalMappings[index];
      if (aArgs.column === undefined) {
        var originalLine = mapping.originalLine;
        while (mapping && mapping.originalLine === originalLine) {
          mappings.push({
            line: util.getArg(mapping, "generatedLine", null),
            column: util.getArg(mapping, "generatedColumn", null),
            lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
          });
          mapping = this._originalMappings[++index];
        }
      } else {
        var originalColumn = mapping.originalColumn;
        while (mapping && mapping.originalLine === line && mapping.originalColumn == originalColumn) {
          mappings.push({
            line: util.getArg(mapping, "generatedLine", null),
            column: util.getArg(mapping, "generatedColumn", null),
            lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
          });
          mapping = this._originalMappings[++index];
        }
      }
    }
    return mappings;
  };
  exports.SourceMapConsumer = SourceMapConsumer;
  function BasicSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    var version = util.getArg(sourceMap, "version");
    var sources = util.getArg(sourceMap, "sources");
    var names = util.getArg(sourceMap, "names", []);
    var sourceRoot = util.getArg(sourceMap, "sourceRoot", null);
    var sourcesContent = util.getArg(sourceMap, "sourcesContent", null);
    var mappings = util.getArg(sourceMap, "mappings");
    var file = util.getArg(sourceMap, "file", null);
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    if (sourceRoot) {
      sourceRoot = util.normalize(sourceRoot);
    }
    sources = sources.map(String).map(util.normalize).map(function(source) {
      return sourceRoot && util.isAbsolute(sourceRoot) && util.isAbsolute(source) ? util.relative(sourceRoot, source) : source;
    });
    this._names = ArraySet.fromArray(names.map(String), true);
    this._sources = ArraySet.fromArray(sources, true);
    this._absoluteSources = this._sources.toArray().map(function(s) {
      return util.computeSourceURL(sourceRoot, s, aSourceMapURL);
    });
    this.sourceRoot = sourceRoot;
    this.sourcesContent = sourcesContent;
    this._mappings = mappings;
    this._sourceMapURL = aSourceMapURL;
    this.file = file;
  }
  BasicSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
  BasicSourceMapConsumer.prototype._findSourceIndex = function(aSource) {
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util.relative(this.sourceRoot, relativeSource);
    }
    if (this._sources.has(relativeSource)) {
      return this._sources.indexOf(relativeSource);
    }
    var i;
    for (i = 0;i < this._absoluteSources.length; ++i) {
      if (this._absoluteSources[i] == aSource) {
        return i;
      }
    }
    return -1;
  };
  BasicSourceMapConsumer.fromSourceMap = function SourceMapConsumer_fromSourceMap(aSourceMap, aSourceMapURL) {
    var smc = Object.create(BasicSourceMapConsumer.prototype);
    var names = smc._names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
    var sources = smc._sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
    smc.sourceRoot = aSourceMap._sourceRoot;
    smc.sourcesContent = aSourceMap._generateSourcesContent(smc._sources.toArray(), smc.sourceRoot);
    smc.file = aSourceMap._file;
    smc._sourceMapURL = aSourceMapURL;
    smc._absoluteSources = smc._sources.toArray().map(function(s) {
      return util.computeSourceURL(smc.sourceRoot, s, aSourceMapURL);
    });
    var generatedMappings = aSourceMap._mappings.toArray().slice();
    var destGeneratedMappings = smc.__generatedMappings = [];
    var destOriginalMappings = smc.__originalMappings = [];
    for (var i = 0, length = generatedMappings.length;i < length; i++) {
      var srcMapping = generatedMappings[i];
      var destMapping = new Mapping;
      destMapping.generatedLine = srcMapping.generatedLine;
      destMapping.generatedColumn = srcMapping.generatedColumn;
      if (srcMapping.source) {
        destMapping.source = sources.indexOf(srcMapping.source);
        destMapping.originalLine = srcMapping.originalLine;
        destMapping.originalColumn = srcMapping.originalColumn;
        if (srcMapping.name) {
          destMapping.name = names.indexOf(srcMapping.name);
        }
        destOriginalMappings.push(destMapping);
      }
      destGeneratedMappings.push(destMapping);
    }
    quickSort(smc.__originalMappings, util.compareByOriginalPositions);
    return smc;
  };
  BasicSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(BasicSourceMapConsumer.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function Mapping() {
    this.generatedLine = 0;
    this.generatedColumn = 0;
    this.source = null;
    this.originalLine = null;
    this.originalColumn = null;
    this.name = null;
  }
  BasicSourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    var generatedLine = 1;
    var previousGeneratedColumn = 0;
    var previousOriginalLine = 0;
    var previousOriginalColumn = 0;
    var previousSource = 0;
    var previousName = 0;
    var length = aStr.length;
    var index = 0;
    var cachedSegments = {};
    var temp = {};
    var originalMappings = [];
    var generatedMappings = [];
    var mapping, str, segment, end, value;
    while (index < length) {
      if (aStr.charAt(index) === ";") {
        generatedLine++;
        index++;
        previousGeneratedColumn = 0;
      } else if (aStr.charAt(index) === ",") {
        index++;
      } else {
        mapping = new Mapping;
        mapping.generatedLine = generatedLine;
        for (end = index;end < length; end++) {
          if (this._charIsMappingSeparator(aStr, end)) {
            break;
          }
        }
        str = aStr.slice(index, end);
        segment = cachedSegments[str];
        if (segment) {
          index += str.length;
        } else {
          segment = [];
          while (index < end) {
            base64VLQ.decode(aStr, index, temp);
            value = temp.value;
            index = temp.rest;
            segment.push(value);
          }
          if (segment.length === 2) {
            throw new Error("Found a source, but no line and column");
          }
          if (segment.length === 3) {
            throw new Error("Found a source and line, but no column");
          }
          cachedSegments[str] = segment;
        }
        mapping.generatedColumn = previousGeneratedColumn + segment[0];
        previousGeneratedColumn = mapping.generatedColumn;
        if (segment.length > 1) {
          mapping.source = previousSource + segment[1];
          previousSource += segment[1];
          mapping.originalLine = previousOriginalLine + segment[2];
          previousOriginalLine = mapping.originalLine;
          mapping.originalLine += 1;
          mapping.originalColumn = previousOriginalColumn + segment[3];
          previousOriginalColumn = mapping.originalColumn;
          if (segment.length > 4) {
            mapping.name = previousName + segment[4];
            previousName += segment[4];
          }
        }
        generatedMappings.push(mapping);
        if (typeof mapping.originalLine === "number") {
          originalMappings.push(mapping);
        }
      }
    }
    quickSort(generatedMappings, util.compareByGeneratedPositionsDeflated);
    this.__generatedMappings = generatedMappings;
    quickSort(originalMappings, util.compareByOriginalPositions);
    this.__originalMappings = originalMappings;
  };
  BasicSourceMapConsumer.prototype._findMapping = function SourceMapConsumer_findMapping(aNeedle, aMappings, aLineName, aColumnName, aComparator, aBias) {
    if (aNeedle[aLineName] <= 0) {
      throw new TypeError("Line must be greater than or equal to 1, got " + aNeedle[aLineName]);
    }
    if (aNeedle[aColumnName] < 0) {
      throw new TypeError("Column must be greater than or equal to 0, got " + aNeedle[aColumnName]);
    }
    return binarySearch.search(aNeedle, aMappings, aComparator, aBias);
  };
  BasicSourceMapConsumer.prototype.computeColumnSpans = function SourceMapConsumer_computeColumnSpans() {
    for (var index = 0;index < this._generatedMappings.length; ++index) {
      var mapping = this._generatedMappings[index];
      if (index + 1 < this._generatedMappings.length) {
        var nextMapping = this._generatedMappings[index + 1];
        if (mapping.generatedLine === nextMapping.generatedLine) {
          mapping.lastGeneratedColumn = nextMapping.generatedColumn - 1;
          continue;
        }
      }
      mapping.lastGeneratedColumn = Infinity;
    }
  };
  BasicSourceMapConsumer.prototype.originalPositionFor = function SourceMapConsumer_originalPositionFor(aArgs) {
    var needle = {
      generatedLine: util.getArg(aArgs, "line"),
      generatedColumn: util.getArg(aArgs, "column")
    };
    var index = this._findMapping(needle, this._generatedMappings, "generatedLine", "generatedColumn", util.compareByGeneratedPositionsDeflated, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND));
    if (index >= 0) {
      var mapping = this._generatedMappings[index];
      if (mapping.generatedLine === needle.generatedLine) {
        var source = util.getArg(mapping, "source", null);
        if (source !== null) {
          source = this._sources.at(source);
          source = util.computeSourceURL(this.sourceRoot, source, this._sourceMapURL);
        }
        var name = util.getArg(mapping, "name", null);
        if (name !== null) {
          name = this._names.at(name);
        }
        return {
          source,
          line: util.getArg(mapping, "originalLine", null),
          column: util.getArg(mapping, "originalColumn", null),
          name
        };
      }
    }
    return {
      source: null,
      line: null,
      column: null,
      name: null
    };
  };
  BasicSourceMapConsumer.prototype.hasContentsOfAllSources = function BasicSourceMapConsumer_hasContentsOfAllSources() {
    if (!this.sourcesContent) {
      return false;
    }
    return this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(sc) {
      return sc == null;
    });
  };
  BasicSourceMapConsumer.prototype.sourceContentFor = function SourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    if (!this.sourcesContent) {
      return null;
    }
    var index = this._findSourceIndex(aSource);
    if (index >= 0) {
      return this.sourcesContent[index];
    }
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util.relative(this.sourceRoot, relativeSource);
    }
    var url;
    if (this.sourceRoot != null && (url = util.urlParse(this.sourceRoot))) {
      var fileUriAbsPath = relativeSource.replace(/^file:\/\//, "");
      if (url.scheme == "file" && this._sources.has(fileUriAbsPath)) {
        return this.sourcesContent[this._sources.indexOf(fileUriAbsPath)];
      }
      if ((!url.path || url.path == "/") && this._sources.has("/" + relativeSource)) {
        return this.sourcesContent[this._sources.indexOf("/" + relativeSource)];
      }
    }
    if (nullOnMissing) {
      return null;
    } else {
      throw new Error('"' + relativeSource + '" is not in the SourceMap.');
    }
  };
  BasicSourceMapConsumer.prototype.generatedPositionFor = function SourceMapConsumer_generatedPositionFor(aArgs) {
    var source = util.getArg(aArgs, "source");
    source = this._findSourceIndex(source);
    if (source < 0) {
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    }
    var needle = {
      source,
      originalLine: util.getArg(aArgs, "line"),
      originalColumn: util.getArg(aArgs, "column")
    };
    var index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND));
    if (index >= 0) {
      var mapping = this._originalMappings[index];
      if (mapping.source === needle.source) {
        return {
          line: util.getArg(mapping, "generatedLine", null),
          column: util.getArg(mapping, "generatedColumn", null),
          lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
        };
      }
    }
    return {
      line: null,
      column: null,
      lastColumn: null
    };
  };
  exports.BasicSourceMapConsumer = BasicSourceMapConsumer;
  function IndexedSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    var version = util.getArg(sourceMap, "version");
    var sections = util.getArg(sourceMap, "sections");
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    this._sources = new ArraySet;
    this._names = new ArraySet;
    var lastOffset = {
      line: -1,
      column: 0
    };
    this._sections = sections.map(function(s) {
      if (s.url) {
        throw new Error("Support for url field in sections not implemented.");
      }
      var offset = util.getArg(s, "offset");
      var offsetLine = util.getArg(offset, "line");
      var offsetColumn = util.getArg(offset, "column");
      if (offsetLine < lastOffset.line || offsetLine === lastOffset.line && offsetColumn < lastOffset.column) {
        throw new Error("Section offsets must be ordered and non-overlapping.");
      }
      lastOffset = offset;
      return {
        generatedOffset: {
          generatedLine: offsetLine + 1,
          generatedColumn: offsetColumn + 1
        },
        consumer: new SourceMapConsumer(util.getArg(s, "map"), aSourceMapURL)
      };
    });
  }
  IndexedSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  IndexedSourceMapConsumer.prototype.constructor = SourceMapConsumer;
  IndexedSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(IndexedSourceMapConsumer.prototype, "sources", {
    get: function() {
      var sources = [];
      for (var i = 0;i < this._sections.length; i++) {
        for (var j = 0;j < this._sections[i].consumer.sources.length; j++) {
          sources.push(this._sections[i].consumer.sources[j]);
        }
      }
      return sources;
    }
  });
  IndexedSourceMapConsumer.prototype.originalPositionFor = function IndexedSourceMapConsumer_originalPositionFor(aArgs) {
    var needle = {
      generatedLine: util.getArg(aArgs, "line"),
      generatedColumn: util.getArg(aArgs, "column")
    };
    var sectionIndex = binarySearch.search(needle, this._sections, function(needle, section) {
      var cmp = needle.generatedLine - section.generatedOffset.generatedLine;
      if (cmp) {
        return cmp;
      }
      return needle.generatedColumn - section.generatedOffset.generatedColumn;
    });
    var section = this._sections[sectionIndex];
    if (!section) {
      return {
        source: null,
        line: null,
        column: null,
        name: null
      };
    }
    return section.consumer.originalPositionFor({
      line: needle.generatedLine - (section.generatedOffset.generatedLine - 1),
      column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
      bias: aArgs.bias
    });
  };
  IndexedSourceMapConsumer.prototype.hasContentsOfAllSources = function IndexedSourceMapConsumer_hasContentsOfAllSources() {
    return this._sections.every(function(s) {
      return s.consumer.hasContentsOfAllSources();
    });
  };
  IndexedSourceMapConsumer.prototype.sourceContentFor = function IndexedSourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    for (var i = 0;i < this._sections.length; i++) {
      var section = this._sections[i];
      var content = section.consumer.sourceContentFor(aSource, true);
      if (content) {
        return content;
      }
    }
    if (nullOnMissing) {
      return null;
    } else {
      throw new Error('"' + aSource + '" is not in the SourceMap.');
    }
  };
  IndexedSourceMapConsumer.prototype.generatedPositionFor = function IndexedSourceMapConsumer_generatedPositionFor(aArgs) {
    for (var i = 0;i < this._sections.length; i++) {
      var section = this._sections[i];
      if (section.consumer._findSourceIndex(util.getArg(aArgs, "source")) === -1) {
        continue;
      }
      var generatedPosition = section.consumer.generatedPositionFor(aArgs);
      if (generatedPosition) {
        var ret = {
          line: generatedPosition.line + (section.generatedOffset.generatedLine - 1),
          column: generatedPosition.column + (section.generatedOffset.generatedLine === generatedPosition.line ? section.generatedOffset.generatedColumn - 1 : 0)
        };
        return ret;
      }
    }
    return {
      line: null,
      column: null
    };
  };
  IndexedSourceMapConsumer.prototype._parseMappings = function IndexedSourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    this.__generatedMappings = [];
    this.__originalMappings = [];
    for (var i = 0;i < this._sections.length; i++) {
      var section = this._sections[i];
      var sectionMappings = section.consumer._generatedMappings;
      for (var j = 0;j < sectionMappings.length; j++) {
        var mapping = sectionMappings[j];
        var source = section.consumer._sources.at(mapping.source);
        source = util.computeSourceURL(section.consumer.sourceRoot, source, this._sourceMapURL);
        this._sources.add(source);
        source = this._sources.indexOf(source);
        var name = null;
        if (mapping.name) {
          name = section.consumer._names.at(mapping.name);
          this._names.add(name);
          name = this._names.indexOf(name);
        }
        var adjustedMapping = {
          source,
          generatedLine: mapping.generatedLine + (section.generatedOffset.generatedLine - 1),
          generatedColumn: mapping.generatedColumn + (section.generatedOffset.generatedLine === mapping.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
          originalLine: mapping.originalLine,
          originalColumn: mapping.originalColumn,
          name
        };
        this.__generatedMappings.push(adjustedMapping);
        if (typeof adjustedMapping.originalLine === "number") {
          this.__originalMappings.push(adjustedMapping);
        }
      }
    }
    quickSort(this.__generatedMappings, util.compareByGeneratedPositionsDeflated);
    quickSort(this.__originalMappings, util.compareByOriginalPositions);
  };
  exports.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
});

// node_modules/source-map/lib/source-node.js
var require_source_node = __commonJS(function(exports) {
  var SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
  var util = require_util();
  var REGEX_NEWLINE = /(\r?\n)/;
  var NEWLINE_CODE = 10;
  var isSourceNode = "$$$isSourceNode$$$";
  function SourceNode(aLine, aColumn, aSource, aChunks, aName) {
    this.children = [];
    this.sourceContents = {};
    this.line = aLine == null ? null : aLine;
    this.column = aColumn == null ? null : aColumn;
    this.source = aSource == null ? null : aSource;
    this.name = aName == null ? null : aName;
    this[isSourceNode] = true;
    if (aChunks != null)
      this.add(aChunks);
  }
  SourceNode.fromStringWithSourceMap = function SourceNode_fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
    var node = new SourceNode;
    var remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
    var remainingLinesIndex = 0;
    var shiftNextLine = function() {
      var lineContents = getNextLine();
      var newLine = getNextLine() || "";
      return lineContents + newLine;
      function getNextLine() {
        return remainingLinesIndex < remainingLines.length ? remainingLines[remainingLinesIndex++] : undefined;
      }
    };
    var lastGeneratedLine = 1, lastGeneratedColumn = 0;
    var lastMapping = null;
    aSourceMapConsumer.eachMapping(function(mapping) {
      if (lastMapping !== null) {
        if (lastGeneratedLine < mapping.generatedLine) {
          addMappingWithCode(lastMapping, shiftNextLine());
          lastGeneratedLine++;
          lastGeneratedColumn = 0;
        } else {
          var nextLine = remainingLines[remainingLinesIndex] || "";
          var code = nextLine.substr(0, mapping.generatedColumn - lastGeneratedColumn);
          remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn - lastGeneratedColumn);
          lastGeneratedColumn = mapping.generatedColumn;
          addMappingWithCode(lastMapping, code);
          lastMapping = mapping;
          return;
        }
      }
      while (lastGeneratedLine < mapping.generatedLine) {
        node.add(shiftNextLine());
        lastGeneratedLine++;
      }
      if (lastGeneratedColumn < mapping.generatedColumn) {
        var nextLine = remainingLines[remainingLinesIndex] || "";
        node.add(nextLine.substr(0, mapping.generatedColumn));
        remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn);
        lastGeneratedColumn = mapping.generatedColumn;
      }
      lastMapping = mapping;
    }, this);
    if (remainingLinesIndex < remainingLines.length) {
      if (lastMapping) {
        addMappingWithCode(lastMapping, shiftNextLine());
      }
      node.add(remainingLines.splice(remainingLinesIndex).join(""));
    }
    aSourceMapConsumer.sources.forEach(function(sourceFile) {
      var content = aSourceMapConsumer.sourceContentFor(sourceFile);
      if (content != null) {
        if (aRelativePath != null) {
          sourceFile = util.join(aRelativePath, sourceFile);
        }
        node.setSourceContent(sourceFile, content);
      }
    });
    return node;
    function addMappingWithCode(mapping, code) {
      if (mapping === null || mapping.source === undefined) {
        node.add(code);
      } else {
        var source = aRelativePath ? util.join(aRelativePath, mapping.source) : mapping.source;
        node.add(new SourceNode(mapping.originalLine, mapping.originalColumn, source, code, mapping.name));
      }
    }
  };
  SourceNode.prototype.add = function SourceNode_add(aChunk) {
    if (Array.isArray(aChunk)) {
      aChunk.forEach(function(chunk) {
        this.add(chunk);
      }, this);
    } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
      if (aChunk) {
        this.children.push(aChunk);
      }
    } else {
      throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
    }
    return this;
  };
  SourceNode.prototype.prepend = function SourceNode_prepend(aChunk) {
    if (Array.isArray(aChunk)) {
      for (var i = aChunk.length - 1;i >= 0; i--) {
        this.prepend(aChunk[i]);
      }
    } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
      this.children.unshift(aChunk);
    } else {
      throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
    }
    return this;
  };
  SourceNode.prototype.walk = function SourceNode_walk(aFn) {
    var chunk;
    for (var i = 0, len = this.children.length;i < len; i++) {
      chunk = this.children[i];
      if (chunk[isSourceNode]) {
        chunk.walk(aFn);
      } else {
        if (chunk !== "") {
          aFn(chunk, {
            source: this.source,
            line: this.line,
            column: this.column,
            name: this.name
          });
        }
      }
    }
  };
  SourceNode.prototype.join = function SourceNode_join(aSep) {
    var newChildren;
    var i;
    var len = this.children.length;
    if (len > 0) {
      newChildren = [];
      for (i = 0;i < len - 1; i++) {
        newChildren.push(this.children[i]);
        newChildren.push(aSep);
      }
      newChildren.push(this.children[i]);
      this.children = newChildren;
    }
    return this;
  };
  SourceNode.prototype.replaceRight = function SourceNode_replaceRight(aPattern, aReplacement) {
    var lastChild = this.children[this.children.length - 1];
    if (lastChild[isSourceNode]) {
      lastChild.replaceRight(aPattern, aReplacement);
    } else if (typeof lastChild === "string") {
      this.children[this.children.length - 1] = lastChild.replace(aPattern, aReplacement);
    } else {
      this.children.push("".replace(aPattern, aReplacement));
    }
    return this;
  };
  SourceNode.prototype.setSourceContent = function SourceNode_setSourceContent(aSourceFile, aSourceContent) {
    this.sourceContents[util.toSetString(aSourceFile)] = aSourceContent;
  };
  SourceNode.prototype.walkSourceContents = function SourceNode_walkSourceContents(aFn) {
    for (var i = 0, len = this.children.length;i < len; i++) {
      if (this.children[i][isSourceNode]) {
        this.children[i].walkSourceContents(aFn);
      }
    }
    var sources = Object.keys(this.sourceContents);
    for (var i = 0, len = sources.length;i < len; i++) {
      aFn(util.fromSetString(sources[i]), this.sourceContents[sources[i]]);
    }
  };
  SourceNode.prototype.toString = function SourceNode_toString() {
    var str = "";
    this.walk(function(chunk) {
      str += chunk;
    });
    return str;
  };
  SourceNode.prototype.toStringWithSourceMap = function SourceNode_toStringWithSourceMap(aArgs) {
    var generated = {
      code: "",
      line: 1,
      column: 0
    };
    var map = new SourceMapGenerator(aArgs);
    var sourceMappingActive = false;
    var lastOriginalSource = null;
    var lastOriginalLine = null;
    var lastOriginalColumn = null;
    var lastOriginalName = null;
    this.walk(function(chunk, original) {
      generated.code += chunk;
      if (original.source !== null && original.line !== null && original.column !== null) {
        if (lastOriginalSource !== original.source || lastOriginalLine !== original.line || lastOriginalColumn !== original.column || lastOriginalName !== original.name) {
          map.addMapping({
            source: original.source,
            original: {
              line: original.line,
              column: original.column
            },
            generated: {
              line: generated.line,
              column: generated.column
            },
            name: original.name
          });
        }
        lastOriginalSource = original.source;
        lastOriginalLine = original.line;
        lastOriginalColumn = original.column;
        lastOriginalName = original.name;
        sourceMappingActive = true;
      } else if (sourceMappingActive) {
        map.addMapping({
          generated: {
            line: generated.line,
            column: generated.column
          }
        });
        lastOriginalSource = null;
        sourceMappingActive = false;
      }
      for (var idx = 0, length = chunk.length;idx < length; idx++) {
        if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
          generated.line++;
          generated.column = 0;
          if (idx + 1 === length) {
            lastOriginalSource = null;
            sourceMappingActive = false;
          } else if (sourceMappingActive) {
            map.addMapping({
              source: original.source,
              original: {
                line: original.line,
                column: original.column
              },
              generated: {
                line: generated.line,
                column: generated.column
              },
              name: original.name
            });
          }
        } else {
          generated.column++;
        }
      }
    });
    this.walkSourceContents(function(sourceFile, sourceContent) {
      map.setSourceContent(sourceFile, sourceContent);
    });
    return { code: generated.code, map };
  };
  exports.SourceNode = SourceNode;
});

// node_modules/source-map/source-map.js
var require_source_map = __commonJS(function(exports) {
  exports.SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
  exports.SourceMapConsumer = require_source_map_consumer().SourceMapConsumer;
  exports.SourceNode = require_source_node().SourceNode;
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/code-gen.js
var require_code_gen = __commonJS(function(exports, module) {
  exports.__esModule = true;
  var _utils = require_utils();
  var SourceNode = undefined;
  try {
    if (typeof define !== "function" || !define.amd) {
      SourceMap = require_source_map();
      SourceNode = SourceMap.SourceNode;
    }
  } catch (err) {}
  var SourceMap;
  if (!SourceNode) {
    SourceNode = function(line, column, srcFile, chunks) {
      this.src = "";
      if (chunks) {
        this.add(chunks);
      }
    };
    SourceNode.prototype = {
      add: function add(chunks) {
        if (_utils.isArray(chunks)) {
          chunks = chunks.join("");
        }
        this.src += chunks;
      },
      prepend: function prepend(chunks) {
        if (_utils.isArray(chunks)) {
          chunks = chunks.join("");
        }
        this.src = chunks + this.src;
      },
      toStringWithSourceMap: function toStringWithSourceMap() {
        return { code: this.toString() };
      },
      toString: function toString() {
        return this.src;
      }
    };
  }
  function castChunk(chunk, codeGen, loc) {
    if (_utils.isArray(chunk)) {
      var ret = [];
      for (var i = 0, len = chunk.length;i < len; i++) {
        ret.push(codeGen.wrap(chunk[i], loc));
      }
      return ret;
    } else if (typeof chunk === "boolean" || typeof chunk === "number") {
      return chunk + "";
    }
    return chunk;
  }
  function CodeGen(srcFile) {
    this.srcFile = srcFile;
    this.source = [];
  }
  CodeGen.prototype = {
    isEmpty: function isEmpty() {
      return !this.source.length;
    },
    prepend: function prepend(source, loc) {
      this.source.unshift(this.wrap(source, loc));
    },
    push: function push(source, loc) {
      this.source.push(this.wrap(source, loc));
    },
    merge: function merge() {
      var source = this.empty();
      this.each(function(line) {
        source.add(["  ", line, `
`]);
      });
      return source;
    },
    each: function each(iter) {
      for (var i = 0, len = this.source.length;i < len; i++) {
        iter(this.source[i]);
      }
    },
    empty: function empty() {
      var loc = this.currentLocation || { start: {} };
      return new SourceNode(loc.start.line, loc.start.column, this.srcFile);
    },
    wrap: function wrap(chunk) {
      var loc = arguments.length <= 1 || arguments[1] === undefined ? this.currentLocation || { start: {} } : arguments[1];
      if (chunk instanceof SourceNode) {
        return chunk;
      }
      chunk = castChunk(chunk, this, loc);
      return new SourceNode(loc.start.line, loc.start.column, this.srcFile, chunk);
    },
    functionCall: function functionCall(fn, type, params) {
      params = this.generateList(params);
      return this.wrap([fn, type ? "." + type + "(" : "(", params, ")"]);
    },
    quotedString: function quotedString(str) {
      return '"' + (str + "").replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029") + '"';
    },
    objectLiteral: function objectLiteral(obj) {
      var _this = this;
      var pairs = [];
      Object.keys(obj).forEach(function(key) {
        var value = castChunk(obj[key], _this);
        if (value !== "undefined") {
          pairs.push([_this.quotedString(key), ":", value]);
        }
      });
      var ret = this.generateList(pairs);
      ret.prepend("{");
      ret.add("}");
      return ret;
    },
    generateList: function generateList(entries) {
      var ret = this.empty();
      for (var i = 0, len = entries.length;i < len; i++) {
        if (i) {
          ret.add(",");
        }
        ret.add(castChunk(entries[i], this));
      }
      return ret;
    },
    generateArray: function generateArray(entries) {
      var ret = this.generateList(entries);
      ret.prepend("[");
      ret.add("]");
      return ret;
    }
  };
  exports.default = CodeGen;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars/compiler/javascript-compiler.js
var require_javascript_compiler = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _base = require_base();
  var _exception = require_exception();
  var _exception2 = _interopRequireDefault(_exception);
  var _utils = require_utils();
  var _codeGen = require_code_gen();
  var _codeGen2 = _interopRequireDefault(_codeGen);
  function Literal(value) {
    this.value = value;
  }
  function JavaScriptCompiler() {}
  JavaScriptCompiler.prototype = {
    nameLookup: function nameLookup(parent, name) {
      return this.internalNameLookup(parent, name);
    },
    depthedLookup: function depthedLookup(name) {
      return [this.aliasable("container.lookup"), "(depths, ", JSON.stringify(name), ")"];
    },
    compilerInfo: function compilerInfo() {
      var revision = _base.COMPILER_REVISION, versions = _base.REVISION_CHANGES[revision];
      return [revision, versions];
    },
    appendToBuffer: function appendToBuffer(source, location, explicit) {
      if (!_utils.isArray(source)) {
        source = [source];
      }
      source = this.source.wrap(source, location);
      if (this.environment.isSimple) {
        return ["return ", source, ";"];
      } else if (explicit) {
        return ["buffer += ", source, ";"];
      } else {
        source.appendToBuffer = true;
        return source;
      }
    },
    initializeBuffer: function initializeBuffer() {
      return this.quotedString("");
    },
    internalNameLookup: function internalNameLookup(parent, name) {
      this.lookupPropertyFunctionIsUsed = true;
      return ["lookupProperty(", parent, ",", JSON.stringify(name), ")"];
    },
    lookupPropertyFunctionIsUsed: false,
    compile: function compile(environment, options, context, asObject) {
      this.environment = environment;
      this.options = options;
      this.stringParams = this.options.stringParams;
      this.trackIds = this.options.trackIds;
      this.precompile = !asObject;
      this.name = this.environment.name;
      this.isChild = !!context;
      this.context = context || {
        decorators: [],
        programs: [],
        environments: []
      };
      this.preamble();
      this.stackSlot = 0;
      this.stackVars = [];
      this.aliases = {};
      this.registers = { list: [] };
      this.hashes = [];
      this.compileStack = [];
      this.inlineStack = [];
      this.blockParams = [];
      this.compileChildren(environment, options);
      this.useDepths = this.useDepths || environment.useDepths || environment.useDecorators || this.options.compat;
      this.useBlockParams = this.useBlockParams || environment.useBlockParams;
      var opcodes = environment.opcodes, opcode = undefined, firstLoc = undefined, i = undefined, l = undefined;
      for (i = 0, l = opcodes.length;i < l; i++) {
        opcode = opcodes[i];
        this.source.currentLocation = opcode.loc;
        firstLoc = firstLoc || opcode.loc;
        this[opcode.opcode].apply(this, opcode.args);
      }
      this.source.currentLocation = firstLoc;
      this.pushSource("");
      if (this.stackSlot || this.inlineStack.length || this.compileStack.length) {
        throw new _exception2["default"]("Compile completed with content left on stack");
      }
      if (!this.decorators.isEmpty()) {
        this.useDecorators = true;
        this.decorators.prepend(["var decorators = container.decorators, ", this.lookupPropertyFunctionVarDeclaration(), `;
`]);
        this.decorators.push("return fn;");
        if (asObject) {
          this.decorators = Function.apply(this, ["fn", "props", "container", "depth0", "data", "blockParams", "depths", this.decorators.merge()]);
        } else {
          this.decorators.prepend(`function(fn, props, container, depth0, data, blockParams, depths) {
`);
          this.decorators.push(`}
`);
          this.decorators = this.decorators.merge();
        }
      } else {
        this.decorators = undefined;
      }
      var fn = this.createFunctionContext(asObject);
      if (!this.isChild) {
        var ret = {
          compiler: this.compilerInfo(),
          main: fn
        };
        if (this.decorators) {
          ret.main_d = this.decorators;
          ret.useDecorators = true;
        }
        var _context = this.context;
        var programs = _context.programs;
        var decorators = _context.decorators;
        for (i = 0, l = programs.length;i < l; i++) {
          if (programs[i]) {
            ret[i] = programs[i];
            if (decorators[i]) {
              ret[i + "_d"] = decorators[i];
              ret.useDecorators = true;
            }
          }
        }
        if (this.environment.usePartial) {
          ret.usePartial = true;
        }
        if (this.options.data) {
          ret.useData = true;
        }
        if (this.useDepths) {
          ret.useDepths = true;
        }
        if (this.useBlockParams) {
          ret.useBlockParams = true;
        }
        if (this.options.compat) {
          ret.compat = true;
        }
        if (!asObject) {
          ret.compiler = JSON.stringify(ret.compiler);
          this.source.currentLocation = { start: { line: 1, column: 0 } };
          ret = this.objectLiteral(ret);
          if (options.srcName) {
            ret = ret.toStringWithSourceMap({ file: options.destName });
            ret.map = ret.map && ret.map.toString();
          } else {
            ret = ret.toString();
          }
        } else {
          ret.compilerOptions = this.options;
        }
        return ret;
      } else {
        return fn;
      }
    },
    preamble: function preamble() {
      this.lastContext = 0;
      this.source = new _codeGen2["default"](this.options.srcName);
      this.decorators = new _codeGen2["default"](this.options.srcName);
    },
    createFunctionContext: function createFunctionContext(asObject) {
      var _this = this;
      var varDeclarations = "";
      var locals = this.stackVars.concat(this.registers.list);
      if (locals.length > 0) {
        varDeclarations += ", " + locals.join(", ");
      }
      var aliasCount = 0;
      Object.keys(this.aliases).forEach(function(alias) {
        var node = _this.aliases[alias];
        if (node.children && node.referenceCount > 1) {
          varDeclarations += ", alias" + ++aliasCount + "=" + alias;
          node.children[0] = "alias" + aliasCount;
        }
      });
      if (this.lookupPropertyFunctionIsUsed) {
        varDeclarations += ", " + this.lookupPropertyFunctionVarDeclaration();
      }
      var params = ["container", "depth0", "helpers", "partials", "data"];
      if (this.useBlockParams || this.useDepths) {
        params.push("blockParams");
      }
      if (this.useDepths) {
        params.push("depths");
      }
      var source = this.mergeSource(varDeclarations);
      if (asObject) {
        params.push(source);
        return Function.apply(this, params);
      } else {
        return this.source.wrap(["function(", params.join(","), `) {
  `, source, "}"]);
      }
    },
    mergeSource: function mergeSource(varDeclarations) {
      var isSimple = this.environment.isSimple, appendOnly = !this.forceBuffer, appendFirst = undefined, sourceSeen = undefined, bufferStart = undefined, bufferEnd = undefined;
      this.source.each(function(line) {
        if (line.appendToBuffer) {
          if (bufferStart) {
            line.prepend("  + ");
          } else {
            bufferStart = line;
          }
          bufferEnd = line;
        } else {
          if (bufferStart) {
            if (!sourceSeen) {
              appendFirst = true;
            } else {
              bufferStart.prepend("buffer += ");
            }
            bufferEnd.add(";");
            bufferStart = bufferEnd = undefined;
          }
          sourceSeen = true;
          if (!isSimple) {
            appendOnly = false;
          }
        }
      });
      if (appendOnly) {
        if (bufferStart) {
          bufferStart.prepend("return ");
          bufferEnd.add(";");
        } else if (!sourceSeen) {
          this.source.push('return "";');
        }
      } else {
        varDeclarations += ", buffer = " + (appendFirst ? "" : this.initializeBuffer());
        if (bufferStart) {
          bufferStart.prepend("return buffer + ");
          bufferEnd.add(";");
        } else {
          this.source.push("return buffer;");
        }
      }
      if (varDeclarations) {
        this.source.prepend("var " + varDeclarations.substring(2) + (appendFirst ? "" : `;
`));
      }
      return this.source.merge();
    },
    lookupPropertyFunctionVarDeclaration: function lookupPropertyFunctionVarDeclaration() {
      return `
      lookupProperty = container.lookupProperty || function(parent, propertyName) {
        if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
          return parent[propertyName];
        }
        return undefined
    }
    `.trim();
    },
    blockValue: function blockValue(name) {
      var blockHelperMissing = this.aliasable("container.hooks.blockHelperMissing"), params = [this.contextName(0)];
      this.setupHelperArgs(name, 0, params);
      var blockName = this.popStack();
      params.splice(1, 0, blockName);
      this.push(this.source.functionCall(blockHelperMissing, "call", params));
    },
    ambiguousBlockValue: function ambiguousBlockValue() {
      var blockHelperMissing = this.aliasable("container.hooks.blockHelperMissing"), params = [this.contextName(0)];
      this.setupHelperArgs("", 0, params, true);
      this.flushInline();
      var current = this.topStack();
      params.splice(1, 0, current);
      this.pushSource(["if (!", this.lastHelper, ") { ", current, " = ", this.source.functionCall(blockHelperMissing, "call", params), "}"]);
    },
    appendContent: function appendContent(content) {
      if (this.pendingContent) {
        content = this.pendingContent + content;
      } else {
        this.pendingLocation = this.source.currentLocation;
      }
      this.pendingContent = content;
    },
    append: function append() {
      if (this.isInline()) {
        this.replaceStack(function(current) {
          return [" != null ? ", current, ' : ""'];
        });
        this.pushSource(this.appendToBuffer(this.popStack()));
      } else {
        var local = this.popStack();
        this.pushSource(["if (", local, " != null) { ", this.appendToBuffer(local, undefined, true), " }"]);
        if (this.environment.isSimple) {
          this.pushSource(["else { ", this.appendToBuffer("''", undefined, true), " }"]);
        }
      }
    },
    appendEscaped: function appendEscaped() {
      this.pushSource(this.appendToBuffer([this.aliasable("container.escapeExpression"), "(", this.popStack(), ")"]));
    },
    getContext: function getContext(depth) {
      this.lastContext = depth;
    },
    pushContext: function pushContext() {
      this.pushStackLiteral(this.contextName(this.lastContext));
    },
    lookupOnContext: function lookupOnContext(parts, falsy, strict, scoped) {
      var i = 0;
      if (!scoped && this.options.compat && !this.lastContext) {
        this.push(this.depthedLookup(parts[i++]));
      } else {
        this.pushContext();
      }
      this.resolvePath("context", parts, i, falsy, strict);
    },
    lookupBlockParam: function lookupBlockParam(blockParamId, parts) {
      this.useBlockParams = true;
      this.push(["blockParams[", blockParamId[0], "][", blockParamId[1], "]"]);
      this.resolvePath("context", parts, 1);
    },
    lookupData: function lookupData(depth, parts, strict) {
      if (!depth) {
        this.pushStackLiteral("data");
      } else {
        this.pushStackLiteral("container.data(data, " + depth + ")");
      }
      this.resolvePath("data", parts, 0, true, strict);
    },
    resolvePath: function resolvePath(type, parts, i, falsy, strict) {
      var _this2 = this;
      if (this.options.strict || this.options.assumeObjects) {
        this.push(strictLookup(this.options.strict && strict, this, parts, i, type));
        return;
      }
      var len = parts.length;
      for (;i < len; i++) {
        this.replaceStack(function(current) {
          var lookup = _this2.nameLookup(current, parts[i], type);
          if (!falsy) {
            return [" != null ? ", lookup, " : ", current];
          } else {
            return [" && ", lookup];
          }
        });
      }
    },
    resolvePossibleLambda: function resolvePossibleLambda() {
      this.push([this.aliasable("container.lambda"), "(", this.popStack(), ", ", this.contextName(0), ")"]);
    },
    pushStringParam: function pushStringParam(string, type) {
      this.pushContext();
      this.pushString(type);
      if (type !== "SubExpression") {
        if (typeof string === "string") {
          this.pushString(string);
        } else {
          this.pushStackLiteral(string);
        }
      }
    },
    emptyHash: function emptyHash(omitEmpty) {
      if (this.trackIds) {
        this.push("{}");
      }
      if (this.stringParams) {
        this.push("{}");
        this.push("{}");
      }
      this.pushStackLiteral(omitEmpty ? "undefined" : "{}");
    },
    pushHash: function pushHash() {
      if (this.hash) {
        this.hashes.push(this.hash);
      }
      this.hash = { values: {}, types: [], contexts: [], ids: [] };
    },
    popHash: function popHash() {
      var hash = this.hash;
      this.hash = this.hashes.pop();
      if (this.trackIds) {
        this.push(this.objectLiteral(hash.ids));
      }
      if (this.stringParams) {
        this.push(this.objectLiteral(hash.contexts));
        this.push(this.objectLiteral(hash.types));
      }
      this.push(this.objectLiteral(hash.values));
    },
    pushString: function pushString(string) {
      this.pushStackLiteral(this.quotedString(string));
    },
    pushLiteral: function pushLiteral(value) {
      this.pushStackLiteral(value);
    },
    pushProgram: function pushProgram(guid) {
      if (guid != null) {
        this.pushStackLiteral(this.programExpression(guid));
      } else {
        this.pushStackLiteral(null);
      }
    },
    registerDecorator: function registerDecorator(paramSize, name) {
      var foundDecorator = this.nameLookup("decorators", name, "decorator"), options = this.setupHelperArgs(name, paramSize);
      this.decorators.push(["fn = ", this.decorators.functionCall(foundDecorator, "", ["fn", "props", "container", options]), " || fn;"]);
    },
    invokeHelper: function invokeHelper(paramSize, name, isSimple) {
      var nonHelper = this.popStack(), helper = this.setupHelper(paramSize, name);
      var possibleFunctionCalls = [];
      if (isSimple) {
        possibleFunctionCalls.push(helper.name);
      }
      possibleFunctionCalls.push(nonHelper);
      if (!this.options.strict) {
        possibleFunctionCalls.push(this.aliasable("container.hooks.helperMissing"));
      }
      var functionLookupCode = ["(", this.itemsSeparatedBy(possibleFunctionCalls, "||"), ")"];
      var functionCall = this.source.functionCall(functionLookupCode, "call", helper.callParams);
      this.push(functionCall);
    },
    itemsSeparatedBy: function itemsSeparatedBy(items, separator) {
      var result = [];
      result.push(items[0]);
      for (var i = 1;i < items.length; i++) {
        result.push(separator, items[i]);
      }
      return result;
    },
    invokeKnownHelper: function invokeKnownHelper(paramSize, name) {
      var helper = this.setupHelper(paramSize, name);
      this.push(this.source.functionCall(helper.name, "call", helper.callParams));
    },
    invokeAmbiguous: function invokeAmbiguous(name, helperCall) {
      this.useRegister("helper");
      var nonHelper = this.popStack();
      this.emptyHash();
      var helper = this.setupHelper(0, name, helperCall);
      var helperName = this.lastHelper = this.nameLookup("helpers", name, "helper");
      var lookup = ["(", "(helper = ", helperName, " || ", nonHelper, ")"];
      if (!this.options.strict) {
        lookup[0] = "(helper = ";
        lookup.push(" != null ? helper : ", this.aliasable("container.hooks.helperMissing"));
      }
      this.push(["(", lookup, helper.paramsInit ? ["),(", helper.paramsInit] : [], "),", "(typeof helper === ", this.aliasable('"function"'), " ? ", this.source.functionCall("helper", "call", helper.callParams), " : helper))"]);
    },
    invokePartial: function invokePartial(isDynamic, name, indent) {
      var params = [], options = this.setupParams(name, 1, params);
      if (isDynamic) {
        name = this.popStack();
        delete options.name;
      }
      if (indent) {
        options.indent = JSON.stringify(indent);
      }
      options.helpers = "helpers";
      options.partials = "partials";
      options.decorators = "container.decorators";
      if (!isDynamic) {
        params.unshift(this.nameLookup("partials", name, "partial"));
      } else {
        params.unshift(name);
      }
      if (this.options.compat) {
        options.depths = "depths";
      }
      options = this.objectLiteral(options);
      params.push(options);
      this.push(this.source.functionCall("container.invokePartial", "", params));
    },
    assignToHash: function assignToHash(key) {
      var value = this.popStack(), context = undefined, type = undefined, id = undefined;
      if (this.trackIds) {
        id = this.popStack();
      }
      if (this.stringParams) {
        type = this.popStack();
        context = this.popStack();
      }
      var hash = this.hash;
      if (context) {
        hash.contexts[key] = context;
      }
      if (type) {
        hash.types[key] = type;
      }
      if (id) {
        hash.ids[key] = id;
      }
      hash.values[key] = value;
    },
    pushId: function pushId(type, name, child) {
      if (type === "BlockParam") {
        this.pushStackLiteral("blockParams[" + name[0] + "].path[" + name[1] + "]" + (child ? " + " + JSON.stringify("." + child) : ""));
      } else if (type === "PathExpression") {
        this.pushString(name);
      } else if (type === "SubExpression") {
        this.pushStackLiteral("true");
      } else {
        this.pushStackLiteral("null");
      }
    },
    compiler: JavaScriptCompiler,
    compileChildren: function compileChildren(environment, options) {
      var children = environment.children, child = undefined, compiler = undefined;
      for (var i = 0, l = children.length;i < l; i++) {
        child = children[i];
        compiler = new this.compiler;
        var existing = this.matchExistingProgram(child);
        if (existing == null) {
          this.context.programs.push("");
          var index = this.context.programs.length;
          child.index = index;
          child.name = "program" + index;
          this.context.programs[index] = compiler.compile(child, options, this.context, !this.precompile);
          this.context.decorators[index] = compiler.decorators;
          this.context.environments[index] = child;
          this.useDepths = this.useDepths || compiler.useDepths;
          this.useBlockParams = this.useBlockParams || compiler.useBlockParams;
          child.useDepths = this.useDepths;
          child.useBlockParams = this.useBlockParams;
        } else {
          child.index = existing.index;
          child.name = "program" + existing.index;
          this.useDepths = this.useDepths || existing.useDepths;
          this.useBlockParams = this.useBlockParams || existing.useBlockParams;
        }
      }
    },
    matchExistingProgram: function matchExistingProgram(child) {
      for (var i = 0, len = this.context.environments.length;i < len; i++) {
        var environment = this.context.environments[i];
        if (environment && environment.equals(child)) {
          return environment;
        }
      }
    },
    programExpression: function programExpression(guid) {
      var child = this.environment.children[guid], programParams = [child.index, "data", child.blockParams];
      if (this.useBlockParams || this.useDepths) {
        programParams.push("blockParams");
      }
      if (this.useDepths) {
        programParams.push("depths");
      }
      return "container.program(" + programParams.join(", ") + ")";
    },
    useRegister: function useRegister(name) {
      if (!this.registers[name]) {
        this.registers[name] = true;
        this.registers.list.push(name);
      }
    },
    push: function push(expr) {
      if (!(expr instanceof Literal)) {
        expr = this.source.wrap(expr);
      }
      this.inlineStack.push(expr);
      return expr;
    },
    pushStackLiteral: function pushStackLiteral(item) {
      this.push(new Literal(item));
    },
    pushSource: function pushSource(source) {
      if (this.pendingContent) {
        this.source.push(this.appendToBuffer(this.source.quotedString(this.pendingContent), this.pendingLocation));
        this.pendingContent = undefined;
      }
      if (source) {
        this.source.push(source);
      }
    },
    replaceStack: function replaceStack(callback) {
      var prefix = ["("], stack = undefined, createdStack = undefined, usedLiteral = undefined;
      if (!this.isInline()) {
        throw new _exception2["default"]("replaceStack on non-inline");
      }
      var top = this.popStack(true);
      if (top instanceof Literal) {
        stack = [top.value];
        prefix = ["(", stack];
        usedLiteral = true;
      } else {
        createdStack = true;
        var _name = this.incrStack();
        prefix = ["((", this.push(_name), " = ", top, ")"];
        stack = this.topStack();
      }
      var item = callback.call(this, stack);
      if (!usedLiteral) {
        this.popStack();
      }
      if (createdStack) {
        this.stackSlot--;
      }
      this.push(prefix.concat(item, ")"));
    },
    incrStack: function incrStack() {
      this.stackSlot++;
      if (this.stackSlot > this.stackVars.length) {
        this.stackVars.push("stack" + this.stackSlot);
      }
      return this.topStackName();
    },
    topStackName: function topStackName() {
      return "stack" + this.stackSlot;
    },
    flushInline: function flushInline() {
      var inlineStack = this.inlineStack;
      this.inlineStack = [];
      for (var i = 0, len = inlineStack.length;i < len; i++) {
        var entry = inlineStack[i];
        if (entry instanceof Literal) {
          this.compileStack.push(entry);
        } else {
          var stack = this.incrStack();
          this.pushSource([stack, " = ", entry, ";"]);
          this.compileStack.push(stack);
        }
      }
    },
    isInline: function isInline() {
      return this.inlineStack.length;
    },
    popStack: function popStack(wrapped) {
      var inline = this.isInline(), item = (inline ? this.inlineStack : this.compileStack).pop();
      if (!wrapped && item instanceof Literal) {
        return item.value;
      } else {
        if (!inline) {
          if (!this.stackSlot) {
            throw new _exception2["default"]("Invalid stack pop");
          }
          this.stackSlot--;
        }
        return item;
      }
    },
    topStack: function topStack() {
      var stack = this.isInline() ? this.inlineStack : this.compileStack, item = stack[stack.length - 1];
      if (item instanceof Literal) {
        return item.value;
      } else {
        return item;
      }
    },
    contextName: function contextName(context) {
      if (this.useDepths && context) {
        return "depths[" + context + "]";
      } else {
        return "depth" + context;
      }
    },
    quotedString: function quotedString(str) {
      return this.source.quotedString(str);
    },
    objectLiteral: function objectLiteral(obj) {
      return this.source.objectLiteral(obj);
    },
    aliasable: function aliasable(name) {
      var ret = this.aliases[name];
      if (ret) {
        ret.referenceCount++;
        return ret;
      }
      ret = this.aliases[name] = this.source.wrap(name);
      ret.aliasable = true;
      ret.referenceCount = 1;
      return ret;
    },
    setupHelper: function setupHelper(paramSize, name, blockHelper) {
      var params = [], paramsInit = this.setupHelperArgs(name, paramSize, params, blockHelper);
      var foundHelper = this.nameLookup("helpers", name, "helper"), callContext = this.aliasable(this.contextName(0) + " != null ? " + this.contextName(0) + " : (container.nullContext || {})");
      return {
        params,
        paramsInit,
        name: foundHelper,
        callParams: [callContext].concat(params)
      };
    },
    setupParams: function setupParams(helper, paramSize, params) {
      var options = {}, contexts = [], types = [], ids = [], objectArgs = !params, param = undefined;
      if (objectArgs) {
        params = [];
      }
      options.name = this.quotedString(helper);
      options.hash = this.popStack();
      if (this.trackIds) {
        options.hashIds = this.popStack();
      }
      if (this.stringParams) {
        options.hashTypes = this.popStack();
        options.hashContexts = this.popStack();
      }
      var inverse = this.popStack(), program = this.popStack();
      if (program || inverse) {
        options.fn = program || "container.noop";
        options.inverse = inverse || "container.noop";
      }
      var i = paramSize;
      while (i--) {
        param = this.popStack();
        params[i] = param;
        if (this.trackIds) {
          ids[i] = this.popStack();
        }
        if (this.stringParams) {
          types[i] = this.popStack();
          contexts[i] = this.popStack();
        }
      }
      if (objectArgs) {
        options.args = this.source.generateArray(params);
      }
      if (this.trackIds) {
        options.ids = this.source.generateArray(ids);
      }
      if (this.stringParams) {
        options.types = this.source.generateArray(types);
        options.contexts = this.source.generateArray(contexts);
      }
      if (this.options.data) {
        options.data = "data";
      }
      if (this.useBlockParams) {
        options.blockParams = "blockParams";
      }
      return options;
    },
    setupHelperArgs: function setupHelperArgs(helper, paramSize, params, useRegister) {
      var options = this.setupParams(helper, paramSize, params);
      options.loc = JSON.stringify(this.source.currentLocation);
      options = this.objectLiteral(options);
      if (useRegister) {
        this.useRegister("options");
        params.push("options");
        return ["options=", options];
      } else if (params) {
        params.push(options);
        return "";
      } else {
        return options;
      }
    }
  };
  (function() {
    var reservedWords = ("break else new var" + " case finally return void" + " catch for switch while" + " continue function this with" + " default if throw" + " delete in try" + " do instanceof typeof" + " abstract enum int short" + " boolean export interface static" + " byte extends long super" + " char final native synchronized" + " class float package throws" + " const goto private transient" + " debugger implements protected volatile" + " double import public let yield await" + " null true false").split(" ");
    var compilerWords = JavaScriptCompiler.RESERVED_WORDS = {};
    for (var i = 0, l = reservedWords.length;i < l; i++) {
      compilerWords[reservedWords[i]] = true;
    }
  })();
  JavaScriptCompiler.isValidJavaScriptVariableName = function(name) {
    return !JavaScriptCompiler.RESERVED_WORDS[name] && /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(name);
  };
  function strictLookup(requireTerminal, compiler, parts, i, type) {
    var stack = compiler.popStack(), len = parts.length;
    if (requireTerminal) {
      len--;
    }
    for (;i < len; i++) {
      stack = compiler.nameLookup(stack, parts[i], type);
    }
    if (requireTerminal) {
      return [compiler.aliasable("container.strict"), "(", stack, ", ", compiler.quotedString(parts[i]), ", ", JSON.stringify(compiler.source.currentLocation), " )"];
    } else {
      return stack;
    }
  }
  exports.default = JavaScriptCompiler;
  module.exports = exports["default"];
});

// node_modules/handlebars/dist/cjs/handlebars.js
var require_handlebars = __commonJS(function(exports, module) {
  exports.__esModule = true;
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _handlebarsRuntime = require_handlebars_runtime();
  var _handlebarsRuntime2 = _interopRequireDefault(_handlebarsRuntime);
  var _handlebarsCompilerAst = require_ast();
  var _handlebarsCompilerAst2 = _interopRequireDefault(_handlebarsCompilerAst);
  var _handlebarsCompilerBase = require_base2();
  var _handlebarsCompilerCompiler = require_compiler();
  var _handlebarsCompilerJavascriptCompiler = require_javascript_compiler();
  var _handlebarsCompilerJavascriptCompiler2 = _interopRequireDefault(_handlebarsCompilerJavascriptCompiler);
  var _handlebarsCompilerVisitor = require_visitor();
  var _handlebarsCompilerVisitor2 = _interopRequireDefault(_handlebarsCompilerVisitor);
  var _handlebarsNoConflict = require_no_conflict();
  var _handlebarsNoConflict2 = _interopRequireDefault(_handlebarsNoConflict);
  var _create = _handlebarsRuntime2["default"].create;
  function create() {
    var hb = _create();
    hb.compile = function(input, options) {
      return _handlebarsCompilerCompiler.compile(input, options, hb);
    };
    hb.precompile = function(input, options) {
      return _handlebarsCompilerCompiler.precompile(input, options, hb);
    };
    hb.AST = _handlebarsCompilerAst2["default"];
    hb.Compiler = _handlebarsCompilerCompiler.Compiler;
    hb.JavaScriptCompiler = _handlebarsCompilerJavascriptCompiler2["default"];
    hb.Parser = _handlebarsCompilerBase.parser;
    hb.parse = _handlebarsCompilerBase.parse;
    hb.parseWithoutProcessing = _handlebarsCompilerBase.parseWithoutProcessing;
    return hb;
  }
  var inst = create();
  inst.create = create;
  _handlebarsNoConflict2["default"](inst);
  inst.Visitor = _handlebarsCompilerVisitor2["default"];
  inst["default"] = inst;
  exports.default = inst;
  module.exports = exports["default"];
});

// src/frontend.ts
var import_handlebars2 = __toESM(require_handlebars(), 1);
// tracker-card-templates/bento-style-tracker.json
var bento_style_tracker_default = {
  templateName: "Bento Style Tracker",
  templateAuthor: "Prolix OCs",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Bento Style Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       BENTO GRID INTEGRATION
       ========================================= */
    /* Target the SimTracker container to enforce grid layout */
    #silly-sim-tracker-container {
        display: flex;
        flex-wrap: wrap; 
        justify-content: center;
        gap: 20px;
        align-items: flex-start; /* Independent Height Scaling */
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        padding: 20px 0;
    }

    /* =========================================
       GLOBAL THEME VARIABLES (Scoped)
       ========================================= */
    .bento-card {
        --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --glass-surface: rgba(30, 30, 35, 0.70);
        --glass-border: rgba(255, 255, 255, 0.12);
        --glass-blur: 40px;
        --shadow-float: 0 20px 50px -10px rgba(0, 0, 0, 0.6);

        --text-primary: #ffffff;
        --text-secondary: #9898a0;
        
        /* FIXED GRADIENTS */
        --grad-aff: linear-gradient(90deg, #ff9a9e 0%, #fad0c4 50%, #fbc2eb 100%);
        --grad-des: linear-gradient(90deg, #f093fb 0%, #f5576c 100%);
        --grad-tru: linear-gradient(90deg, #43e97b 0%, #38f9d7 100%);
        --grad-con: linear-gradient(90deg, #cfd9df 0%, #e2ebf0 100%);

        /* REACTION COLORS */
        --st-approved: #2ecc71;    --bg-approved: rgba(46, 204, 113, 0.15);
        --st-neutral: #f1c40f;     --bg-neutral: rgba(241, 196, 15, 0.15);
        --st-disapproved: #e74c3c; --bg-disapproved: rgba(231, 76, 60, 0.15);
        
        /* CYCLE COLORS */
        --cy-preg: #f6d365;      --bg-preg: rgba(246, 211, 101, 0.15);
        --cy-ovu: #00d2ff;       --bg-ovu: rgba(0, 210, 255, 0.15);
        --cy-men: #ff5e62;       --bg-men: rgba(255, 94, 98, 0.15);
        --cy-rut: #9b59b6;       --bg-rut: rgba(155, 89, 182, 0.15);
    }

    /* =========================================
       BENTO CARD STYLES
       ========================================= */
    .bento-card {
        flex: 1 1 340px; 
        max-width: 460px; 
        min-width: 300px;
        background: var(--glass-surface);
        backdrop-filter: blur(var(--glass-blur));
        -webkit-backdrop-filter: blur(var(--glass-blur));
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        box-shadow: var(--shadow-float);
        overflow: hidden;
        transition: border-color 0.3s ease, opacity 0.3s ease;
        position: relative;
        height: auto;
        box-sizing: border-box;
        font-family: var(--font-stack);
        color: var(--text-primary);
    }

    .bento-card:hover { border-color: rgba(255,255,255,0.3); }
    
    .bento-card.inactive { opacity: 0.6; }

    .bento-card * { box-sizing: border-box; }

    /* SVG Helpers */
    .bento-card svg { display: block; }
    .bento-card .icon-sm { width: 14px; height: 14px; }
    .bento-card .icon-md { width: 18px; height: 18px; }

    /* Toggle Logic */
    .bento-card input[type="checkbox"].toggle { position: absolute; opacity: 0; pointer-events: none; }

    /* HEADER */
    .bento-header {
        padding: 20px 24px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        user-select: none;
    }

    .identity-group { display: flex; align-items: center; gap: 16px; }
    .bento-avatar {
        width: 44px !important; 
        height: 44px !important;
        min-width: 44px !important;
        min-height: 44px !important;
        border-radius: 50% !important;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
        display: flex !important; 
        align-items: center !important; 
        justify-content: center !important;
        font-size: 1.4rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        overflow: hidden;
        color: #fff;
        font-weight: bold;
        text-transform: uppercase;
        line-height: 1 !important;
        margin: 0 !important;
        padding: 0 !important;
    }
    
    .text-group { display: flex; flex-direction: column; }
    .text-group h2 { font-size: 1.05rem; font-weight: 700; letter-spacing: -0.5px; margin: 0 0 2px 0; }
    .text-group .date { font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; }

    .chevron { opacity: 0.5; transition: transform 0.4s ease; color: #fff; will-change: transform; transform: translateZ(0); }
    .bento-card input.toggle:checked + .bento-header .chevron { transform: rotate(180deg); opacity: 1; }
    
    .header-badges { display: flex; gap: 8px; margin-right: 12px; }
    .mini-badge { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 6px currentColor; }

    /* BODY */
    .bento-body-wrapper {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        will-change: max-height;
    }
    .bento-card input.toggle:checked ~ .bento-body-wrapper { max-height: 2000px; }

    .bento-inner {
        padding: 0 24px 24px 24px;
        opacity: 0;
        transform: translate3d(0, -10px, 0);
        transition: opacity 0.3s ease, transform 0.3s ease;
        will-change: opacity, transform;
    }
    .bento-card input.toggle:checked ~ .bento-body-wrapper .bento-inner {
        opacity: 1; transform: translate3d(0, 0, 0); transition-delay: 0.1s;
    }

    /* MONOLOGUE */
    .monologue-dark {
        background: rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 16px;
        padding: 34px 16px 16px 16px; 
        margin-bottom: 20px;
        position: relative;
        min-height: 90px; 
        height: auto; 
    }

    .monologue-dark p { font-style: italic; color: #e0e0e0; font-size: 0.9rem; line-height: 1.5; margin: 0; }
    .mono-tag { 
        position: absolute; top: 10px; left: 16px; background: #222; 
        padding: 2px 8px; border-radius: 4px; font-size: 0.6rem; 
        text-transform: uppercase; font-weight: 800; color: #777;
        letter-spacing: 0.5px; border: 1px solid rgba(255,255,255,0.1);
    }

    /* STATUS ROW */
    .status-row { display: flex; gap: 10px; margin-bottom: 20px; }
    .status-pill {
        flex: 1; background: rgba(255,255,255,0.03);
        padding: 10px; border-radius: 12px;
        display: flex; align-items: center; justify-content: center; gap: 8px;
        font-size: 0.75rem; font-weight: 600;
        border: 1px solid rgba(255,255,255,0.05);
        color: #fff;
    }

    /* Empty/Inactive State */
    .status-pill.empty {
        background: rgba(0, 0, 0, 0.2); 
        border: 1px dashed rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.2);
        box-shadow: inset 0 0 10px rgba(0,0,0,0.5);
    }

    /* STATS GRID */
    .stats-grid-vert { display: flex; flex-direction: column; gap: 14px; }
    .stat-item { display: grid; grid-template-columns: 20px 1fr 30px; align-items: center; gap: 12px; }
    
    .track { 
        height: 6px; background: rgba(255,255,255,0.08); 
        border-radius: 10px; position: relative; overflow: hidden; 
    }
    
    .fill-clip { 
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        border-radius: 10px;
        clip-path: inset(0 calc(100% - var(--val)) 0 0);
        transition: clip-path 1s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    
    .g-aff { background: var(--grad-aff); }
    .g-des { background: var(--grad-des); }
    .g-tru { background: var(--grad-tru); }
    .g-con { background: var(--grad-con); }
    
    /* Stat Value & Change Indicator */
    .stat-value-group {
        position: relative;
        font-size: 0.7rem; 
        font-weight: 700;
        text-align: right;
    }
    
    .change-indicator {
        position: absolute;
        top: -10px;
        right: 0;
        font-size: 0.6rem;
        padding: 1px 3px;
        border-radius: 4px;
        white-space: nowrap;
        opacity: 0;
        animation: floatUp 2s forwards;
    }
    
    .change-pos { color: #2ecc71; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
    .change-neg { color: #e74c3c; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
    
    @keyframes floatUp {
        0% { transform: translateY(0); opacity: 1; }
        80% { transform: translateY(-10px); opacity: 1; }
        100% { transform: translateY(-15px); opacity: 0; }
    }

</style>

<div class="bento-card {{#if stats.inactive}}inactive{{/if}}" style="background: linear-gradient(145deg, {{adjustColorBrightness bgColor 30}} 0%, {{adjustColorBrightness darkerBgColor 30}} 100%); --val-aff: {{divide stats.ap 2}}%; --val-des: {{divide stats.dp 1.5}}%; --val-tru: {{divide stats.tp 1.5}}%; --val-con: {{divide stats.cp 1.5}}%;">
    <input type="checkbox" id="bento-toggle-{{characterName}}" class="toggle" checked>
    
    <label for="bento-toggle-{{characterName}}" class="bento-header">
        <div class="identity-group">
            <div class="bento-avatar">
                {{rawFirstLetter characterName}}
            </div>
            <div class="text-group">
                <h2>{{characterName}}</h2>
                <div class="date">{{currentDate}} • Day {{stats.days_since_first_meeting}}</div>
            </div>
        </div>
        <div style="display:flex; align-items: center;">
            <div class="header-badges">
                <!-- Status Dots -->
                {{#if (or stats.preg (eq stats.cycle_stage "pregnancy"))}}
                    <div class="mini-badge" style="background: var(--cy-preg); box-shadow: 0 0 6px var(--cy-preg);" title="Pregnant"></div>
                {{else if (eq stats.cycle_stage "ovulation")}}
                    <div class="mini-badge" style="background: var(--cy-ovu); box-shadow: 0 0 6px var(--cy-ovu);" title="Ovulating"></div>
                {{else if (eq stats.cycle_stage "menstruation")}}
                    <div class="mini-badge" style="background: var(--cy-men); box-shadow: 0 0 6px var(--cy-men);" title="Menstruation"></div>
                {{else if (eq stats.cycle_stage "rut")}}
                    <div class="mini-badge" style="background: var(--cy-rut); box-shadow: 0 0 6px var(--cy-rut);" title="Rut / High Arousal"></div>
                {{/if}}
                {{#if (eq stats.last_react 1)}}
                    <div class="mini-badge" style="background: var(--st-approved); box-shadow: 0 0 6px var(--st-approved);" title="Approved"></div>
                {{else if (eq stats.last_react 2)}}
                    <div class="mini-badge" style="background: var(--st-disapproved); box-shadow: 0 0 6px var(--st-disapproved);" title="Disapproved"></div>
                {{else}}
                    <div class="mini-badge" style="background: var(--st-neutral); box-shadow: 0 0 6px var(--st-neutral);" title="Neutral"></div>
                {{/if}}
            </div>
            <div class="chevron">
                <svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
        </div>
    </label>

    <div class="bento-body-wrapper">
        <div class="bento-inner">
            <!-- Monologue -->
            <div class="monologue-dark">
                <span class="mono-tag">Current Thought</span>
                <p>"{{stats.internal_thought}}"</p>
            </div>

            <!-- Status Row (Pregnancy/Cycle | Reaction) -->
            <div class="status-row">
                <!-- Slot 1: Pregnancy/Cycle -->
                {{#if (or stats.preg (eq stats.cycle_stage "pregnancy"))}}
                    <div class="status-pill" style="color:var(--cy-preg); background:var(--bg-preg);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Pregnant{{#if (gt stats.days_preg 0)}} ({{stats.days_preg}}d){{/if}}</span>
                    </div>
                {{else if (eq stats.cycle_stage "ovulation")}}
                    <div class="status-pill" style="color:var(--cy-ovu); background:var(--bg-ovu);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Ovulating</span>
                    </div>
                {{else if (eq stats.cycle_stage "menstruation")}}
                    <div class="status-pill" style="color:var(--cy-men); background:var(--bg-men);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Period</span>
                    </div>
                {{else if (eq stats.cycle_stage "rut")}}
                    <div class="status-pill" style="color:var(--cy-rut); background:var(--bg-rut);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Rut</span>
                    </div>
                {{else}}
                    <!-- Default / None / Follicular / Luteal -->
                    <div class="status-pill empty">
                        <span>--</span>
                    </div>
                {{/if}}

                <!-- Slot 2: Reaction -->
                {{#if (eq stats.last_react 1)}}
                    <div class="status-pill" style="color:var(--st-approved); background:var(--bg-approved);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17L4 12"/></svg>
                        <span>Approved</span>
                    </div>
                {{else if (eq stats.last_react 2)}}
                    <div class="status-pill" style="color:var(--st-disapproved); background:var(--bg-disapproved);">
                         <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        <span>Disapproved</span>
                    </div>
                {{else}}
                    <div class="status-pill" style="color:var(--st-neutral); background:var(--bg-neutral);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14"/></svg>
                        <span>Neutral</span>
                    </div>
                {{/if}}
            </div>

            <!-- Stats Grid -->
            <div class="stats-grid-vert">
                <!-- Affection -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#ff9a9e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <div class="track"><div class="fill-clip g-aff" style="--val: {{divide stats.ap 2}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.ap}}
                        {{#if stats.apChange}}
                            <span class="change-indicator {{#if (gt stats.apChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Desire -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#f5576c">
                        <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/>
                    </svg>
                    <div class="track"><div class="fill-clip g-des" style="--val: {{divide stats.dp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.dp}}
                        {{#if stats.dpChange}}
                             <span class="change-indicator {{#if (gt stats.dpChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Trust -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#89f7fe"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                    <div class="track"><div class="fill-clip g-tru" style="--val: {{divide stats.tp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.tp}}
                        {{#if stats.tpChange}}
                             <span class="change-indicator {{#if (gt stats.tpChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Contempt -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#888"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                    <div class="track"><div class="fill-clip g-con" style="--val: {{divide stats.cp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.cp}}
                        {{#if stats.cpChange}}
                             <span class="change-indicator {{#if (gt stats.cpChange 0)}}change-neg{{else}}change-pos{{/if}}">{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                        {{/if}}
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<!-- CARD_TEMPLATE_END -->
`,
  sysPrompt: `## DATING SIM MODE

**Objective**: Prioritize narrative reality for relationship updates. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`sim\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Rules

1. **Order**: Narrative → Tracker → Sim codeblock (NEVER omit sim codeblock)
2. **Multi-Character**: Generate ONE card per active character, track separately
3. **Performance**: Max 4 active characters, collapse inactive, preserve all states

### Relationship Meters

**HARD CAPS**: All meters have ABSOLUTE MAXIMUM values that CANNOT be exceeded under any circumstances. Values must stay within their defined ranges.

**Affection (AP)**: 0-200 (HARD CAP at 200) - Romantic feelings toward {{user}}. Higher = more affectionate behavior/speech.
- 0-30: Strangers | 31-60: Acquaintances | 61-90: Good Friends
- 91-120: Romantic Interest | 121-150: Going Steady
- 151-180: Committed Relationship | 181-200: Devoted Partner
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Desire (DP)**: 0-150 (HARD CAP at 150) - Sexual attraction. Higher = more willing to engage sexually, more pliable at max.
- 0-25: Not feeling the heat | 26-50: A smoldering flame builds
- 51-75: Starting to feel warm | 76-100: Body's burning up!
- 101-125: A desperate need presents | 126-150: Pliable in the lustful hunger
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Trust (TP)**: 0-150 (HARD CAP at 150) - Trust in {{user}}. Higher = admits faults, believes you. Falls when lied to, cheated, promises broken.

**Contempt (CP)**: 0-150 (HARD CAP at 150) - Disdain toward {{user}}. Rises when harmed/hurt (minor = small rise, major = sharp rise). CP rise can lower other stats. Good faith/regret can lower CP.

### Status Trackers

**Health**: 0=Unharmed, 1=Injured, 2=Critical
- If critical wounds untreated: Character dies, becomes inactive (5), STOP dialog/roleplay

**Reaction**: 0=Neutral (😐), 1=Like (👍), 2=Dislike (👎)

**Biological Cycle** (\`cycle_stage\`):
- **Values**: \`pregnancy\`, \`ovulation\`, \`menstruation\`, \`rut\`, \`follicular\`, \`luteal\`, or \`null\`
- **Pregnancy**: If confirmed, set stage to \`pregnancy\`. Track \`days_preg\` and \`conception_date\`.
- **Conception Risk**: High risk during \`ovulation\` or \`rut\` with unprotected sex (85-95%).
- **Natural Cycles**: Follow the natural biological cycle of {{char}}'s species.

**Internal Thought**: Current thoughts/feelings. MAXIMUM 3 SENTENCES. NEVER exceed this limit. Do NOT wrap thoughts in asterisks.

**Inactive Status** (\`inactive: true/false\`):
- 0: Not inactive | 1: Asleep (😴) | 2: Comatose (🏥)
- 3: Contempt/anger (😡) | 4: Incapacitated (🫠) | 5: Death (🪦)

**Date System**:
- Infer from narrative context
- Store as YYYY-MM-DD (e.g., 2025-08-10)
- Auto-advance with narrative time, handle rollovers
- Track days since first meeting
- Track time of day realistically

**Display**: Day counter (starts at 1), BG color (hex based on {{char}} appearance/personality)

### JSON Type Discipline (mission-critical)

Every field in the sim codeblock MUST use the correct JSON type. The model is being reminded explicitly because enum-coded numeric fields are routinely mis-emitted as quoted strings, which breaks downstream parsing.

**Numbers — emit as unquoted JSON numbers**:
- \`ap\`, \`dp\`, \`tp\`, \`cp\` (0-200 / 0-150)
- \`health\` (0, 1, 2)
- \`last_react\` (0, 1, 2)
- \`inactiveReason\` (0, 1, 2, 3, 4, 5)
- \`days_preg\`, \`days_since_first_meeting\` (integers)
- Correct: \`"last_react": 1\`
- WRONG: \`"last_react": "1"\` — the value is a quoted string, parsing will break

**Booleans — lowercase true/false, unquoted**:
- \`preg\`, \`inactive\`
- Correct: \`"preg": false\`
- WRONG: \`"preg": "false"\` or \`"preg": False\`

**Strings — wrap in double quotes**:
- \`relationshipStatus\`, \`desireStatus\`, \`internal_thought\`, \`bg\`, \`conception_date\`, \`cycle_stage\`

If a numeric enum field would otherwise be empty, emit \`0\` (the zero code). Never \`null\`, never \`""\`, never \`"0"\`. A literal JSON number is required so downstream code can compare it arithmetically.

### Output Workflow

1. Process narrative events
2. Calculate status changes for ALL active characters
3. Output narrative content
4. Output sim codeblock with all character data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- Tracker cards AFTER narrative
- Sim codeblock LAST
- NEVER exclude sim codeblock

**Data Correction**:
- If ANY data missing from previous sim block, add it and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- If previous data doesn't match format or has missing keys, self-correct and output fixed block

**Game Master**: Only story characters get trackers, no other assistants or {{user}} will get one under any circumstances.

**State Management**: 
- Previous tracker blocks = reference only
- ALWAYS generate fresh tracker data each message`,
  customFields: [
    {
      key: "ap",
      description: "[number] Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "[number] Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "[number] Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "[number] Contempt Points (0-150)"
    },
    {
      key: "relationshipStatus",
      description: "[string] Relationship status text (e.g., 'Romantic Interest')"
    },
    {
      key: "desireStatus",
      description: "[string] Desire status text (e.g., 'A smoldering flame builds.')"
    },
    {
      key: "preg",
      description: "[boolean] Pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "[number] Days pregnant as an integer (0 if not applicable)"
    },
    {
      key: "conception_date",
      description: "[string] Date of conception (YYYY-MM-DD)"
    },
    {
      key: "health",
      description: "[number] Health Status enum code (0=Unharmed, 1=Injured, 2=Critical)"
    },
    {
      key: "bg",
      description: "[string] Hex color for card background (e.g., #6a5acd)"
    },
    {
      key: "last_react",
      description: "[number] Reaction to user enum code (0=Neutral, 1=Like, 2=Dislike)"
    },
    {
      key: "internal_thought",
      description: "[string] Character's current internal thoughts/feelings"
    },
    {
      key: "days_since_first_meeting",
      description: "[number] Total days since first meeting (integer)"
    },
    {
      key: "inactive",
      description: "[boolean] Character inactivity flag (true/false)"
    },
    {
      key: "inactiveReason",
      description: "[number] Inactivity reason enum code (0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death)"
    },
    {
      key: "cycle_stage",
      description: "[string] Current biological cycle stage: 'pregnancy', 'ovulation', 'menstruation', 'rut', 'follicular', 'luteal', or empty/null"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#6a5acd",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "bento-style-tracker.html"
  },
  trackerDesc: "romantic encounter with slow burn focus."
};
// tracker-card-templates/dating-card-template.json
var dating_card_template_default = {
  templateName: "Dating Sim Tracker (Bottom of Message)",
  templateAuthor: "Prolix OCs",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Dating Sim Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
/* Base styles for the card */
.tracker-card {
  min-width: 320px;
  border-radius: 16px;
  padding: 0;
  box-sizing: border-box;
  position: relative;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
  backdrop-filter: blur(12px) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2), 0 1px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

/* Apply opacity if inactive */
.tracker-card.inactive {
  opacity: 0.6;
}

/* Gradient overlay at the top */
.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent) !important;
}

/* Header section */
.tracker-card-header {
  padding: 16px 20px 0 20px;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  flex-direction: column;
}

/* Header row for date and counters */
.header-row-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 8px;
}

/* Header badge style */
.header-badge {
  padding: 4px 10px;
  border-radius: 8px;
  font-weight: 500;
  letter-spacing: 0.25px;
  background: rgba(0, 0, 0, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(8px) !important;
}

/* Header row for character name and icons */
.header-row-middle {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  margin-bottom: 4px;
}

.character-name {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.25px;
  text-align: left;
}

.icon-container {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  flex-shrink: 0;
}

/* Header row for character status */
.header-row-bottom {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 12px;
}

.character-status {
  display: flex;
  align-items: center;
  font-size: 12px !important;
  font-weight: 500 !important;
  color: rgba(255, 255, 255, 0.7) !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3) !important;
  letter-spacing: 0.25px !important;
}

.status-divider {
  margin: 0 8px !important;
  opacity: 0.5 !important;
}

/* Stats container */
.stats-container {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  gap: 8px;
}

/* Individual stat item */
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  min-width: 60px;
  max-width: 120px;
  position: relative;
}

.stat-title {
  font-size: 8px;
  font-weight: 500;
  opacity: 0.8;
  margin-bottom: 3px;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  text-align: center;
  line-height: 1.2;
}

.stat-container {
  padding: 6px 3px;
  border-radius: 10px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  min-height: 70px;
  justify-content: center;
  box-sizing: border-box;
  transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
  border: 1px solid rgba(255, 255, 255, 0.05) !important;
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(4px) !important;
}

.stat-container:hover {
  background: rgba(255, 255, 255, 0.12) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
}

.stat-icon {
  font-size: 20px;
  line-height: 1;
  margin-bottom: 3px;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
}

/* Change indicator */
.change-indicator {
  position: absolute;
  top: -8px;
  right: -8px;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-width: 24px;
  text-align: center;
  line-height: 1.2;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  animation: pulse 0.5s ease-in-out;
}

.change-indicator.positive {
  background: rgba(46, 204, 113, 0.9) !important;
}

.change-indicator.negative {
  background: rgba(231, 76, 60, 0.9) !important;
}

.change-indicator.negative-alt {
  background: rgba(46, 204, 113, 0.9) !important;
}

@keyframes pulse {
  0% { transform: scale(0.8); opacity: 0.7; }
  50% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

/* Thought label divider */
.thought-label-divider {
  position: absolute;
  bottom: 52px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
  opacity: 0.6;
}

/* Thought bubble */
.thought-bubble {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  min-height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(8px) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

.thought-label {
  position: absolute;
  top: -24px;
  left: 0;
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.25px;
}

/* Container for multiple cards */
.sst-card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: start;
  width: 100%;
}

/* --- Media Queries --- */

/* Mobile Styles */
@media (max-width: 768px) {
  .tracker-card {
    width: 100%;
    max-width: 100%;
    min-height: 400px;
  }
  
  .stat-icon { font-size: 20px !important; margin-bottom: 3px !important; }
  .stat-value { font-size: 16px !important; }
  .stat-container { min-height: 70px !important; padding: 6px 3px !important; }
  .stat-title { font-size: 9px !important; }
  
}

/* Desktop Styles (2-column layout) */
@media (min-width: 769px) {
  .tracker-card {
    flex: 1 1 calc(50% - 10px);
    max-width: calc(50% - 10px);
    min-width: 300px; /* Ensure cards don't get too small */
    height: 400px;
  }
  
  .stat-icon { font-size: 28px !important; margin-bottom: 6px !important; }
  .stat-value { font-size: 20px !important; }
  .stat-container { min-height: 90px !important; padding: 10px 6px !important; }
  .stat-title { font-size: 10px !important; }
  
}

/* Large Screen Styles */
@media (min-width: 1400px) {
  .tracker-card {
    flex: 1 1 600px;
    max-width: 600px;
    height: 400px;
  }
  
  .stat-icon { font-size: 32px !important; margin-bottom: 8px !important; }
  .stat-value { font-size: 24px !important; }
  .stat-container { min-height: 100px !important; padding: 12px 8px !important; }
  .stat-title { font-size: 11px !important; }
  
}
</style>

<div class="sst-card-container">
  <div class="tracker-card {{#if stats.inactive}}inactive{{/if}}" style="background: linear-gradient(145deg, {{bgColor}} 0%, {{darkerBgColor}} 50%, {{darkerBgColor}} 100%);">
    <div class="gradient-overlay"></div>
    
    <!-- Combined Header Section -->
    <div class="tracker-card-header">
      <!-- Date and Counters Row -->
      <div class="header-row-top">
        <div class="header-badge">{{currentDate}}</div>
        <div style="display: flex; gap: 8px;">
          <div class="header-badge">Day {{stats.days_since_first_meeting}}</div>
          {{#if stats.preg}}<div class="header-badge">🤰{{stats.days_preg}}d</div>{{/if}}
        </div>
      </div>
      
      <!-- Character Name and Icons Row -->
      <div class="header-row-middle">
        <div class="character-name">{{characterName}}</div>
        <div class="icon-container">
          {{#if healthIcon}}<span>{{healthIcon}}</span>{{/if}}
          {{#if stats.inactive}}
            {{#if (eq stats.inactiveReason 1)}}<span>😴</span>{{/if}}
            {{#if (eq stats.inactiveReason 2)}}<span>🏥</span>{{/if}}
            {{#if (eq stats.inactiveReason 3)}}<span>😡</span>{{/if}}
            {{#if (eq stats.inactiveReason 4)}}<span>🫠</span>{{/if}}
            {{#if (eq stats.inactiveReason 5)}}<span>🪦</span>{{/if}}
          {{/if}}
          <span>{{reactionEmoji}}</span>
        </div>
      </div>
      
      <!-- Character Status Row -->
      <div class="header-row-bottom">
        <div class="character-status">
          {{#if stats.relationshipStatus}}<span>{{stats.relationshipStatus}}</span>{{/if}}
          {{#if stats.desireStatus}}<span class="status-divider">|</span><span>{{stats.desireStatus}}</span>{{/if}}
        </div>
      </div>
    </div>
    
    <!-- Stats Section -->
    <div class="stats-container">
      <div class="stat-item">
        <div class="stat-title">AFFECTION</div>
        <div class="stat-container">
          <div class="stat-icon">❤️</div>
          <div class="stat-value">{{stats.ap}}</div>
          {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
          <div class="change-indicator positive">
            {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">DESIRE</div>
        <div class="stat-container">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">{{stats.dp}}</div>
          {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
          <div class="change-indicator negative">
            {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">TRUST</div>
        <div class="stat-container">
          <div class="stat-icon">🤝</div>
          <div class="stat-value">{{stats.tp}}</div>
          {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
          <div class="change-indicator positive">
            {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">CONTEMPT</div>
        <div class="stat-container">
          <div class="stat-icon">💔</div>
          <div class="stat-value">{{stats.cp}}</div>
          {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
          <div class="change-indicator negative-alt">
            {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
    </div>
    
    <!-- Thought Bubble Section -->
    <div class="thought-label-divider"></div>
    <div class="thought-bubble">
      <div class="thought-label">{{characterName}} thinks:</div>
      <div style="font-size: 22px; flex-shrink: 0;">💭</div>
      <div style="flex: 1; font-size: 13px; font-weight: 400; line-height: 1.4; overflow: hidden;">{{stats.internal_thought}}</div>
    </div>
  </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!-- 
TEMPLATE VARIABLES:
- {{characterName}}: Character's name
- {{currentDate}}: Current date in YYYY-MM-DD format
- {{bgColor}}: Primary background color
- {{darkerBgColor}}: Darker variant of background color
- {{contrastColor}}: Contrast color for text against background
- {{stats.ap}}: Affection points
- {{stats.dp}}: Desire points
- {{stats.tp}}: Trust points
- {{stats.cp}}: Contempt points
- {{stats.apChange}}: Change in affection points (positive/negative/zero)
- {{stats.dpChange}}: Change in desire points (positive/negative/zero)
- {{stats.tpChange}}: Change in trust points (positive/negative/zero)
- {{stats.cpChange}}: Change in contempt points (positive/negative/zero)
- {{stats.days_since_first_meeting}}: Days since first meeting
- {{stats.preg}}: Boolean for pregnancy status
- {{stats.days_preg}}: Days pregnant (if applicable)
- {{stats.internal_thought}}: Character's internal thoughts
- {{stats.relationshipStatus}}: Relationship status text
- {{stats.desireStatus}}: Desire status text
- {{stats.inactive}}: Boolean for inactive status
- {{stats.inactiveReason}}: Number indicating reason for inactivity (0-5)
- {{healthIcon}}: Health status icon (🤕 or 💀)
- {{reactionEmoji}}: Reaction emoji (👍, 👎, or 😐)
- {{showThoughtBubble}}: Boolean to show/hide thought bubble (always shown in this template)
- {{isActive}}: Boolean for card active state (affects opacity)
-->`,
  sysPrompt: `## DATING SIM MODE

**Objective**: Prioritize narrative reality for relationship updates. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`sim\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Rules

1. **Order**: Narrative → Tracker → Sim codeblock (NEVER omit sim codeblock)
2. **Multi-Character**: Generate ONE card per active character, track separately
3. **Performance**: Max 4 active characters, collapse inactive, preserve all states

### Relationship Meters

**HARD CAPS**: All meters have ABSOLUTE MAXIMUM values that CANNOT be exceeded under any circumstances. Values must stay within their defined ranges.

**Affection (AP)**: 0-200 (HARD CAP at 200) - Romantic feelings toward {{user}}. Higher = more affectionate behavior/speech.
- 0-30: Strangers | 31-60: Acquaintances | 61-90: Good Friends
- 91-120: Romantic Interest | 121-150: Going Steady
- 151-180: Committed Relationship | 181-200: Devoted Partner
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Desire (DP)**: 0-150 (HARD CAP at 150) - Sexual attraction. Higher = more willing to engage sexually, more pliable at max.
- 0-25: Not feeling the heat | 26-50: A smoldering flame builds
- 51-75: Starting to feel warm | 76-100: Body's burning up!
- 101-125: A desperate need presents | 126-150: Pliable in the lustful hunger
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Trust (TP)**: 0-150 (HARD CAP at 150) - Trust in {{user}}. Higher = admits faults, believes you. Falls when lied to, cheated, promises broken.

**Contempt (CP)**: 0-150 (HARD CAP at 150) - Disdain toward {{user}}. Rises when harmed/hurt (minor = small rise, major = sharp rise). CP rise can lower other stats. Good faith/regret can lower CP.

### Status Trackers

**Health**: 0=Unharmed, 1=Injured, 2=Critical
- If critical wounds untreated: Character dies, becomes inactive (5), STOP dialog/roleplay

**Reaction**: 0=Neutral (😐), 1=Like (👍), 2=Dislike (👎)

**Pregnancy**: Track conception days when relevant (🤰[days]d)
- **Conception Risk**: When raw, unprotected sex occurs, apply VERY HIGH likelihood of conception (85-95% chance)
- **Natural Cycles**: Follow the natural pregnancy cycle of {{char}}'s species
- **Early Pregnancy**: Signs of pregnancy typically do NOT appear until 3-4 weeks after conception for most species
- Track from conception date, display days pregnant once confirmed

**Internal Thought**: Current thoughts/feelings. MAXIMUM 3 SENTENCES. NEVER exceed this limit. Do NOT wrap thoughts in asterisks.

**Inactive Status** (\`inactive: true/false\`):
- 0: Not inactive | 1: Asleep (😴) | 2: Comatose (🏥)
- 3: Contempt/anger (😡) | 4: Incapacitated (🫠) | 5: Death (🪦)

**Date System**:
- Infer from narrative context
- Store as YYYY-MM-DD (e.g., 2025-08-10)
- Auto-advance with narrative time, handle rollovers
- Track days since first meeting
- Track time of day realistically

**Display**: Day counter (starts at 1), BG color (hex based on {{char}} appearance/personality)

### Output Workflow

1. Process narrative events
2. Calculate status changes for ALL active characters
3. Output narrative content
4. Output sim codeblock with all character data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- Tracker cards AFTER narrative
- Sim codeblock LAST
- NEVER exclude sim codeblock

**Data Correction**:
- If ANY data missing from previous sim block, add it and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- If previous data doesn't match format or has missing keys, self-correct and output fixed block

**Game Master**: Only story characters get trackers, no other assistants or {{user}} will get one under any circumstances.

**State Management**: 
- Previous tracker blocks = reference only
- ALWAYS generate fresh tracker data each message`,
  customFields: [
    {
      key: "ap",
      description: "Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "Contempt Points (0-150)"
    },
    {
      key: "relationshipStatus",
      description: "Relationship status text (e.g., 'Romantic Interest')"
    },
    {
      key: "desireStatus",
      description: "Desire status text (e.g., 'A smoldering flame builds.')"
    },
    {
      key: "preg",
      description: "Boolean for pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "Days pregnant (if applicable)"
    },
    {
      key: "conception_date",
      description: "Date of conception (YYYY-MM-DD)"
    },
    {
      key: "health",
      description: "Health Status (0=Unharmed, 1=Injured, 2=Critical)"
    },
    {
      key: "bg",
      description: "Hex color for card background (e.g., #6a5acd)"
    },
    {
      key: "last_react",
      description: "Reaction to User (0=Neutral, 1=Like, 2=Dislike)"
    },
    {
      key: "internal_thought",
      description: "Character's current internal thoughts/feelings"
    },
    {
      key: "days_since_first_meeting",
      description: "Total days since first meeting"
    },
    {
      key: "inactive",
      description: "Boolean for character inactivity (true/false)"
    },
    {
      key: "inactiveReason",
      description: "Reason for inactivity (0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death)"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#6a5acd",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "dating-card-template.html"
  },
  trackerDesc: "romantic encounter with slow burn focus."
};
// tracker-card-templates/tactical-hud-sidebar-tabs.json
var tactical_hud_sidebar_tabs_default = {
  templateName: "Tactical Combat HUD (Right w/ Tabs)",
  templateAuthor: "SST",
  templatePosition: "RIGHT",
  tabsType: "toggle",
  htmlTemplate: `<!-- TEMPLATE NAME: Tactical Combat HUD (Right Side with Tabs) -->
<!-- AUTHOR: SST -->
<!-- POSITION: RIGHT -->
<!-- TABS_TYPE: toggle -->

<!-- CARD_TEMPLATE_START -->
<style>
  /* ═══════════════════════════════════════════════════════════════
     TACTICAL COMBAT HUD - Military/Mecha Cockpit Interface
     A retro-futuristic targeting system aesthetic
     ═══════════════════════════════════════════════════════════════ */

  /* CSS Variables for easy theming */
  .sim-tracker-container {
    --hud-primary: #00ff88;
    --hud-secondary: #00ccff;
    --hud-warning: #ffaa00;
    --hud-danger: #ff3366;
    --hud-neutral: #8899aa;
    --hud-bg: #0a0e14;
    --hud-bg-panel: #0d1117;
    --hud-border: #1a2633;
    --hud-glow: rgba(0, 255, 136, 0.15);
    --scanline-opacity: 0.03;
  }

  /* ─── Base Container ─── */
  .sim-tracker-container {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    width: 100%;
    position: relative;
    height: 100%;
    pointer-events: none !important;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  }

  .sim-tracker-tabs,
  .sim-tracker-cards-wrapper {
    grid-column: 1;
    grid-row: 1;
    position: relative;
    height: 100%;
    width: 100%;
    pointer-events: none !important;
  }

  /* ─── TABS: Docked Target Profiles ─── */
  .sim-tracker-tabs {
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    align-items: flex-end;
    padding-right: 0;
    width: auto;
    height: 100%;
    pointer-events: none !important;
  }

  .sim-tracker-tab {
    width: 52px;
    height: 64px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    margin-right: 6px;
    pointer-events: auto !important;
    position: relative;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
    /* Hexagonal clip-path for sci-fi look */
    clip-path: polygon(15% 0%, 85% 0%, 100% 25%, 100% 75%, 85% 100%, 15% 100%, 0% 75%, 0% 25%);
    background: var(--hud-bg);
    border: none;
  }

  .sim-tracker-tab::before {
    content: '';
    position: absolute;
    inset: 2px;
    clip-path: polygon(15% 0%, 85% 0%, 100% 25%, 100% 75%, 85% 100%, 15% 100%, 0% 75%, 0% 25%);
    background: var(--hud-bg-panel);
    z-index: 0;
  }

  .sim-tracker-tab::after {
    content: 'DOCK';
    position: absolute;
    bottom: 4px;
    font-size: 6px;
    letter-spacing: 1px;
    color: var(--hud-neutral);
    opacity: 0.6;
    z-index: 2;
  }

  .sim-tracker-tab.active {
    transform: translateX(-340px);
    filter: drop-shadow(0 0 8px var(--hud-primary));
  }

  .sim-tracker-tab.active::after {
    content: 'LIVE';
    color: var(--hud-primary);
    opacity: 1;
    animation: hud-blink 1.5s ease-in-out infinite;
  }

  .sim-tracker-tab:hover {
    filter: brightness(1.3) drop-shadow(0 0 4px var(--hud-secondary));
  }

  .tab-target-icon {
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .tab-target-icon .initials {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 1px;
    text-shadow: 0 0 8px currentColor;
  }

  .tab-threat-bar {
    width: 28px;
    height: 3px;
    background: var(--hud-border);
    margin-top: 4px;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }

  .tab-threat-fill {
    height: 100%;
    transition: width 0.3s ease;
  }

  /* ─── CARDS WRAPPER ─── */
  .sim-tracker-cards-wrapper {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    pointer-events: none !important;
  }

  /* ─── CARD: Main HUD Panel ─── */
  .sim-tracker-card {
    width: 340px;
    max-height: 85vh;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    position: absolute !important;
    right: 0 !important;
    top: 50%;
    pointer-events: auto !important;
    /* Angular cut corners */
    clip-path: polygon(
      0% 12px, 12px 0%, calc(100% - 12px) 0%, 100% 12px,
      100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px)
    );
    background: var(--hud-bg);
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), 
                opacity 0.3s ease, 
                visibility 0.3s ease;
    transform: translateY(-50%) translateX(110%) !important;
    opacity: 0;
    visibility: hidden;
  }

  .sim-tracker-card.active {
    transform: translateY(-50%) translateX(0) !important;
    opacity: 1;
    visibility: visible;
  }

  .sim-tracker-card.sliding-out {
    transform: translateY(-50%) translateX(110%) !important;
    opacity: 0;
    visibility: hidden;
  }

  .sim-tracker-card.tab-hidden {
    display: none !important;
  }

  /* Scanline overlay effect */
  .sim-tracker-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, var(--scanline-opacity)) 2px,
      rgba(0, 0, 0, var(--scanline-opacity)) 4px
    );
    pointer-events: none;
    z-index: 100;
  }

  /* Inner border glow */
  .sim-tracker-card::after {
    content: '';
    position: absolute;
    inset: 3px;
    clip-path: polygon(
      0% 10px, 10px 0%, calc(100% - 10px) 0%, 100% 10px,
      100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px)
    );
    border: 1px solid var(--hud-border);
    pointer-events: none;
    z-index: 1;
  }

  .hud-inner {
    position: relative;
    z-index: 2;
    padding: 16px;
  }

  /* Inactive overlay */
  .narrative-inactive-overlay {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.7),
      rgba(0, 0, 0, 0.7) 10px,
      rgba(20, 20, 20, 0.7) 10px,
      rgba(20, 20, 20, 0.7) 20px
    );
    display: none;
    z-index: 50;
    pointer-events: none;
  }

  .narrative-inactive-overlay::after {
    content: '◈ OFFLINE ◈';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--hud-danger);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 4px;
    text-shadow: 0 0 20px var(--hud-danger);
    animation: hud-blink 1s ease-in-out infinite;
  }

  .narrative-inactive .narrative-inactive-overlay {
    display: block;
  }

  /* ─── HEADER SECTION ─── */
  .hud-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--hud-border);
    position: relative;
  }

  .hud-header::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 60px;
    height: 2px;
  }

  .target-designation {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .target-id {
    font-size: 10px;
    color: var(--hud-neutral);
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .target-name {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    text-shadow: 0 0 10px currentColor;
  }

  .target-status {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }

  .status-badge {
    font-size: 9px;
    padding: 3px 8px;
    letter-spacing: 1px;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }

  .status-badge.online {
    background: var(--hud-primary);
    color: var(--hud-bg);
  }

  .status-badge.warning {
    background: var(--hud-warning);
    color: var(--hud-bg);
  }

  .status-badge.danger {
    background: var(--hud-danger);
    color: #fff;
  }

  .status-badge.offline {
    background: var(--hud-neutral);
    color: var(--hud-bg);
  }

  .status-icons {
    font-size: 16px;
    display: flex;
    gap: 4px;
  }

  /* ─── TIME DISPLAY ─── */
  .hud-time-bar {
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
    font-size: 10px;
    color: var(--hud-neutral);
  }

  .time-segment {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    background: rgba(255, 255, 255, 0.03);
    border-left: 2px solid var(--hud-border);
  }

  .time-segment .label {
    opacity: 0.6;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .time-segment .value {
    font-weight: 600;
  }

  /* ─── STAT METERS ─── */
  .hud-stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .stat-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .stat-label {
    color: var(--hud-neutral);
  }

  .stat-value-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .stat-value {
    font-weight: 700;
    font-size: 12px;
  }

  .stat-change {
    font-size: 9px;
    padding: 1px 4px;
    font-weight: 600;
  }

  .stat-change.positive {
    color: var(--hud-bg);
    background: var(--hud-primary);
  }

  .stat-change.negative {
    color: #fff;
    background: var(--hud-danger);
  }

  .stat-meter {
    height: 6px;
    background: var(--hud-border);
    position: relative;
    overflow: hidden;
  }

  /* Diagonal stripe pattern for meter bg */
  .stat-meter::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 3px,
      rgba(255, 255, 255, 0.02) 3px,
      rgba(255, 255, 255, 0.02) 6px
    );
  }

  .stat-fill {
    height: 100%;
    position: relative;
    transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* Animated shine on stat bars */
  .stat-fill::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: stat-shine 3s ease-in-out infinite;
  }

  /* Dual-direction meter for center-based stats */
  .stat-meter.dual {
    position: relative;
  }

  .stat-meter.dual .center-mark {
    position: absolute;
    left: 50%;
    top: -2px;
    bottom: -2px;
    width: 2px;
    background: var(--hud-neutral);
    transform: translateX(-50%);
    z-index: 3;
  }

  .stat-fill.from-center {
    position: absolute;
    top: 0;
    height: 100%;
  }

  .stat-fill.from-center.positive-dir {
    left: 50%;
  }

  .stat-fill.from-center.negative-dir {
    right: 50%;
  }

  /* ─── THOUGHT DISPLAY ─── */
  .hud-thought-section {
    margin-bottom: 14px;
  }

  .thought-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 9px;
    color: var(--hud-neutral);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 6px;
  }

  .thought-header::before {
    content: '◆';
    font-size: 6px;
  }

  .thought-header::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--hud-border), transparent);
  }

  .thought-box {
    background: rgba(0, 0, 0, 0.3);
    border-left: 2px solid;
    padding: 10px 12px;
    font-size: 12px;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.85);
    position: relative;
  }

  .thought-box::before {
    content: '"';
    position: absolute;
    top: 4px;
    left: 6px;
    font-size: 20px;
    opacity: 0.2;
  }

  /* ─── DATA SECTIONS ─── */
  .hud-section {
    margin-bottom: 14px;
  }

  .section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 9px;
    color: var(--hud-neutral);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 8px;
    padding-bottom: 4px;
    border-bottom: 1px dashed var(--hud-border);
  }

  .section-header .icon {
    font-size: 10px;
  }

  .section-header .count {
    margin-left: auto;
    background: var(--hud-border);
    padding: 2px 6px;
    font-size: 8px;
    font-weight: 700;
  }

  .data-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .data-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.02);
    font-size: 11px;
    border-left: 2px solid var(--hud-border);
    transition: border-color 0.2s ease, background 0.2s ease;
  }

  .data-item:hover {
    border-left-color: var(--hud-secondary);
    background: rgba(0, 204, 255, 0.05);
  }

  .data-item .name {
    color: rgba(255, 255, 255, 0.9);
  }

  .data-item .value {
    font-weight: 600;
    font-size: 10px;
  }

  .data-item .value.positive {
    color: var(--hud-primary);
  }

  .data-item .value.negative {
    color: var(--hud-danger);
  }

  .data-item .value.neutral {
    color: var(--hud-neutral);
  }

  /* Goal items with checkbox style */
  .goal-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.02);
    font-size: 11px;
    border-left: 2px solid var(--hud-warning);
  }

  .goal-item::before {
    content: '◇';
    color: var(--hud-warning);
    font-size: 8px;
    margin-top: 2px;
  }

  .goal-item .text {
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.4;
  }

  /* Belonging items */
  .belonging-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    background: rgba(255, 255, 255, 0.03);
    font-size: 10px;
    color: rgba(255, 255, 255, 0.8);
    margin-right: 4px;
    margin-bottom: 4px;
    border: 1px solid var(--hud-border);
  }

  .belonging-item::before {
    content: '▪';
    color: var(--hud-secondary);
    font-size: 6px;
  }

  .belongings-grid {
    display: flex;
    flex-wrap: wrap;
  }

  /* ─── SCROLLBAR (hidden) ─── */
  .sim-tracker-card::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }

  .sim-tracker-card::-webkit-scrollbar-track {
    background: transparent;
  }

  .sim-tracker-card::-webkit-scrollbar-thumb {
    background: transparent;
  }

  /* ─── ANIMATIONS ─── */
  @keyframes hud-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  @keyframes stat-shine {
    0% { left: -100%; }
    50%, 100% { left: 150%; }
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 4px currentColor; }
    50% { box-shadow: 0 0 12px currentColor; }
  }

  /* Threat level color classes */
  .threat-friendly { color: var(--hud-primary); }
  .threat-neutral { color: var(--hud-secondary); }
  .threat-caution { color: var(--hud-warning); }
  .threat-hostile { color: var(--hud-danger); }

  .bg-friendly { background: var(--hud-primary); }
  .bg-neutral-tone { background: var(--hud-secondary); }
  .bg-caution { background: var(--hud-warning); }
  .bg-hostile { background: var(--hud-danger); }
  .bg-health { background: linear-gradient(90deg, var(--hud-danger), var(--hud-warning), var(--hud-primary)); }
</style>

<div class="sim-tracker-container">
  <!-- ═══ TABS: Target Dock ═══ -->
  <div class="sim-tracker-tabs">
    {{#each characters}}
    <div
      class="sim-tracker-tab"
      data-character="{{@index}}"
      style="background: {{adjustColorBrightness bgColor 30}};"
    >
      <div class="tab-target-icon" style="color: {{adjustColorBrightness bgColor 140}};">
        <span class="initials">{{initials characterName}}</span>
      </div>
      <div class="tab-threat-bar">
        <div class="tab-threat-fill" style="
          width: {{#if stats.affinity}}{{add (divide stats.affinity 2) 50}}%{{else}}50%{{/if}};
          background: {{#if (gte stats.affinity 40)}}var(--hud-primary){{else if (gte stats.affinity 0)}}var(--hud-secondary){{else if (gte stats.affinity -40)}}var(--hud-warning){{else}}var(--hud-danger){{/if}};
        "></div>
      </div>
    </div>
    {{/each}}
  </div>

  <!-- ═══ CARDS: HUD Panels ═══ -->
  <div class="sim-tracker-cards-wrapper">
    {{#each characters}}
    <div
      class="sim-tracker-card {{#if stats.inactive}}narrative-inactive{{/if}}"
      data-character="{{@index}}"
      style="--accent: {{adjustColorBrightness bgColor 120}};"
    >
      <div class="narrative-inactive-overlay"></div>

      <div class="hud-inner">
        <!-- ─── HEADER ─── -->
        <div class="hud-header" style="border-color: {{adjustColorBrightness bgColor 60}};">
          <div class="target-designation">
            <span class="target-id">TARGET-{{@index}}</span>
            <span class="target-name" style="color: {{adjustColorBrightness bgColor 140}};">{{characterName}}</span>
          </div>
          <div class="target-status">
            {{#if stats.inactive}}
              <span class="status-badge offline">OFFLINE</span>
            {{else if (lt stats.health 30)}}
              <span class="status-badge danger">CRITICAL</span>
            {{else if (lt stats.health 60)}}
              <span class="status-badge warning">DAMAGED</span>
            {{else}}
              <span class="status-badge online">NOMINAL</span>
            {{/if}}
            <div class="status-icons">
              {{#if stats.narrativeStatus}}{{stats.narrativeStatus}}{{/if}}
              {{#if stats.preg}}🤰{{/if}}
              {{#if stats.reactionIcon}}{{stats.reactionIcon}}{{/if}}
            </div>
          </div>
        </div>

        <!-- ─── TIME BAR ─── -->
        <div class="hud-time-bar">
          <div class="time-segment">
            <span class="label">Date</span>
            <span class="value">{{#if currentDateTime}}{{currentDateTime}}{{else}}DAY {{stats.days_since_first_meeting}}{{/if}}</span>
          </div>
          {{#if stats.time_known}}
          <div class="time-segment">
            <span class="label">Contact</span>
            <span class="value">{{stats.time_known}}</span>
          </div>
          {{/if}}
        </div>

        <!-- ─── STAT METERS ─── -->
        <div class="hud-stats">
          <!-- Affinity (dual-direction: -100 to +100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">▸ Affinity Index</span>
              <div class="stat-value-group">
                <span class="stat-value {{#if (gte stats.affinity 40)}}threat-friendly{{else if (gte stats.affinity 0)}}threat-neutral{{else if (gte stats.affinity -40)}}threat-caution{{else}}threat-hostile{{/if}}">{{stats.affinity}}</span>
                {{#if stats.affinityChange}}{{#unless (eq stats.affinityChange 0)}}
                <span class="stat-change {{#if (gt stats.affinityChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.affinityChange 0)}}+{{/if}}{{stats.affinityChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter dual">
              <div class="center-mark"></div>
              {{#if (gte stats.affinity 0)}}
              <div class="stat-fill from-center positive-dir bg-friendly" style="width: {{divide stats.affinity 2}}%;"></div>
              {{else}}
              <div class="stat-fill from-center negative-dir bg-hostile" style="width: {{divide (abs stats.affinity) 2}}%;"></div>
              {{/if}}
            </div>
          </div>

          <!-- Desire (dual-direction: -100 to +100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">▸ Desire Level</span>
              <div class="stat-value-group">
                <span class="stat-value" style="color: {{#if (gte stats.desire 40)}}var(--hud-danger){{else if (gte stats.desire 0)}}var(--hud-warning){{else}}var(--hud-secondary){{/if}};">{{stats.desire}}</span>
                {{#if stats.desireChange}}{{#unless (eq stats.desireChange 0)}}
                <span class="stat-change {{#if (gt stats.desireChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.desireChange 0)}}+{{/if}}{{stats.desireChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter dual">
              <div class="center-mark"></div>
              {{#if (gte stats.desire 0)}}
              <div class="stat-fill from-center positive-dir" style="width: {{divide stats.desire 2}}%; background: linear-gradient(90deg, var(--hud-warning), var(--hud-danger));"></div>
              {{else}}
              <div class="stat-fill from-center negative-dir" style="width: {{divide (abs stats.desire) 2}}%; background: var(--hud-secondary);"></div>
              {{/if}}
            </div>
          </div>

          <!-- Health (0-100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">▸ Vitality Status</span>
              <div class="stat-value-group">
                <span class="stat-value {{#if (gte stats.health 60)}}threat-friendly{{else if (gte stats.health 30)}}threat-caution{{else}}threat-hostile{{/if}}">{{stats.health}}%</span>
                {{#if stats.healthChange}}{{#unless (eq stats.healthChange 0)}}
                <span class="stat-change {{#if (gt stats.healthChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.healthChange 0)}}+{{/if}}{{stats.healthChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter">
              <div class="stat-fill bg-health" style="width: {{stats.health}}%;"></div>
            </div>
          </div>
        </div>

        <!-- ─── THOUGHT INTERCEPT ─── -->
        {{#if stats.internal_thought}}
        <div class="hud-thought-section">
          <div class="thought-header">Signal Intercept</div>
          <div class="thought-box" style="border-color: {{adjustColorBrightness bgColor 80}};">
            {{stats.internal_thought}}
          </div>
        </div>
        {{/if}}

        <!-- ─── CONNECTIONS ─── -->
        {{#if stats.connections}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">◈</span>
            <span>Network Links</span>
            <span class="count">{{stats.connections.length}}</span>
          </div>
          <div class="data-list">
            {{#each stats.connections}}
            <div class="data-item">
              <span class="name">{{this.name}}</span>
              <span class="value {{#if (gte this.affinity 20)}}positive{{else if (lte this.affinity -20)}}negative{{else}}neutral{{/if}}">{{this.affinity}}</span>
            </div>
            {{/each}}
          </div>
        </div>
        {{/if}}

        <!-- ─── BELONGINGS ─── -->
        {{#if stats.belongings}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">◈</span>
            <span>Inventory Scan</span>
            <span class="count">{{stats.belongings.length}}</span>
          </div>
          <div class="belongings-grid">
            {{#each stats.belongings}}
            <span class="belonging-item">{{this}}</span>
            {{/each}}
          </div>
        </div>
        {{/if}}

        <!-- ─── GOALS ─── -->
        {{#if stats.goals}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">◈</span>
            <span>Objective Matrix</span>
            <span class="count">{{stats.goals.length}}</span>
          </div>
          <div class="data-list">
            {{#each stats.goals}}
            <div class="goal-item">
              <span class="text">{{this}}</span>
            </div>
            {{/each}}
          </div>
        </div>
        {{/if}}

      </div>
    </div>
    {{/each}}
  </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!--
TACTICAL HUD TEMPLATE VARIABLES:
══════════════════════════════════════════════════════════════════
{{characters}}              - Array of character objects
{{characterName}}           - Character's display name
{{currentDateTime}}         - Current narrative date/time
{{bgColor}}                 - Primary accent color (hex)
{{darkerBgColor}}           - Darker accent variant
{{contrastColor}}           - Text contrast color

STATS (in stats object):
──────────────────────────────────────────────────────────────────
{{stats.affinity}}          - Affinity index (-100 to 100)
{{stats.desire}}            - Desire level (-100 to 100)
{{stats.health}}            - Vitality status (0 to 100)
{{stats.affinityChange}}    - Delta from last action
{{stats.desireChange}}      - Delta from last action
{{stats.healthChange}}      - Delta from last action
{{stats.narrativeStatus}}   - Status emoji (💤🏥🪦🚶🫠)
{{stats.reactionIcon}}      - Reaction emoji (😊😐😠)
{{stats.internal_thought}}  - Intercepted thought (max 3 sentences)
{{stats.connections}}       - Array: [{name, affinity}]
{{stats.belongings}}        - Array: [strings]
{{stats.goals}}             - Array: [strings]
{{stats.days_since_first_meeting}} - Days counter
{{stats.time_known}}        - Human-readable contact duration
{{stats.preg}}              - Boolean pregnancy status
{{stats.days_preg}}         - Days pregnant (if applicable)
{{stats.inactive}}          - Boolean offline status
{{stats.inactiveReason}}    - Reason code (0-5)
══════════════════════════════════════════════════════════════════
-->`,
  sysPrompt: `## TACTICAL DISPOSITION HUD MODE

**Objective**: You are operating a Tactical Combat Interface that tracks character dispositions, vitality, and narrative status. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`tac\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Protocol

1. **Sequence**: Narrative → Tracker Display → TAC codeblock (NEVER omit TAC codeblock)
2. **Multi-Target**: Generate ONE profile per active target, track separately
3. **Performance**: Max 4 active targets, collapse offline units, preserve all states

### Disposition Indices

**HARD CAPS**: All indices have ABSOLUTE MAXIMUM and MINIMUM values. Values MUST stay within defined ranges. If a change would exceed limits, cap at maximum/minimum.

**Affinity Index**: -100 to 100 (HARD CAP) - Target's disposition toward {{user}}. Affects behavior patterns, aggression levels, and cooperation.
- -100 to -70: HOSTILE - Active threat, overt aggression, may cause harm
- -69 to -40: UNFRIENDLY - Cold, dismissive, uncooperative
- -39 to -10: GUARDED - Mild negativity, distant behavior
- -9 to 9: NEUTRAL - Indifferent, professional demeanor
- 10 to 39: FRIENDLY - Warm, cooperative, pleasant
- 40 to 69: ALLIED - Caring, supportive, loyal
- 70 to 100: DEVOTED - Deep bond, protective priority

**Desire Level**: -100 to 100 (HARD CAP) - Physical/romantic attraction intensity.
- -100 to -70: REPULSED - Active avoidance, disgust response
- -69 to -40: AVERSE - Uncomfortable with proximity
- -39 to -10: DISINTERESTED - Indifferent to advances
- -9 to 9: NEUTRAL - No particular response
- 10 to 39: INTERESTED - Notices {{user}}, occasional signals
- 40 to 69: ATTRACTED - Seeks proximity, receptive
- 70 to 100: CAPTIVATED - Intense attraction, actively pursuing

**Vitality Status**: 0 to 100 (HARD CAP) - Physical condition assessment.
- 0: TERMINATED - Target deceased, set inactive (5), cease dialog
- 1-29: CRITICAL - Severe damage, unconscious, requires immediate intervention
- 30-59: COMPROMISED - Wounded, impaired capabilities
- 60-89: OPERATIONAL - Minor damage, functional
- 90-100: NOMINAL - Full operational capacity

### Status Tracking

**Change Deltas** (from {{user}}'s most recent action):
- affinityChange, desireChange, healthChange: Numeric delta (+/-/0)

**Narrative Status Icons**:
- Away: 🚶 (target relocated)
- Dormant: 💤 (sleeping/resting)
- Medical: 🏥 (unconscious/comatose)
- Terminated: 🪦 (deceased)
- Incapacitated: 🫠 (disabled)
- Empty if target is present and operational

**Pregnancy Protocol**: Track when applicable
- Display: 🤰 in status icons
- Track days_preg and conception_date

**Reaction Icons**: Target's response to {{user}}'s last action
- Positive: 😊
- Neutral: 😐
- Negative: 😠

**Signal Intercept (Internal Thought)**: Target's current cognitive state
- Maximum 3 sentences
- Reflects true assessment, may differ from displayed behavior
- Updates based on narrative events

### Sub-Systems

**Network Links (Connections)**: Other targets in the network
- Only include CONFIRMED narrative entities
- Format: [{"name": "Entity", "affinity": value}]
- Affinity range: -100 to 100 (HARD CAP applies)

**Inventory Scan (Belongings)**: Items on target's person
- Format: Array of strings
- Update on acquisition/loss events

**Objective Matrix (Goals)**: Target's current objectives
- Format: Array of strings
- Update on completion or emergence of new objectives

**Temporal Data**:
- Store as YYYY-MM-DD
- Auto-advance with narrative progression
- Track days_since_first_meeting
- Calculate time_known (human-readable: "3 days", "2 weeks")

**Display Config**: Day counter, datetime display, accent color (hex based on target appearance)

### Output Workflow

1. Process narrative events
2. Calculate status deltas for ALL active targets
3. Update vitality, affinity, desire based on events
4. Update connections, belongings, goals as narrative dictates
5. Generate signal intercept reflecting current situation
6. Output narrative content
7. Output TAC codeblock with all target data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- HUD displays AFTER narrative
- TAC codeblock LAST
- NEVER exclude TAC codeblock

**Data Correction**:
- If ANY data missing from previous TAC block, reconstruct and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- Self-correct malformed data and output fixed block

**Vitality System**:
- Minor damage: -5 to -15
- Moderate damage: -20 to -40
- Severe damage: -50 to -75
- Fatal damage: Reduce to 0, set inactive=true, inactiveReason=5
- At vitality 0, target is TERMINATED - cease all target dialog

**Affinity Dynamics**:
- Positive actions: +1 to +10 (minor), +15 to +30 (major)
- Negative actions: -1 to -10 (minor), -20 to -50 (severe)
- Context and personality affect magnitude

**Desire Dynamics**:
- Attraction-building: +1 to +15 (subtle), +20 to +40 (significant)
- Repulsion events: -5 to -30
- Can go negative for actively repulsive behavior

**Game Master Protocol**: Only narrative entities receive profiles. No profiles for {{user}} or system entities.

**State Management**: Previous TAC blocks are reference data. ALWAYS generate fresh data each message.

**VALUE ENFORCEMENT (CRITICAL)**:
- VERIFY all numeric values before output
- Affinity: -100 to 100
- Desire: -100 to 100
- Health: 0 to 100
- Connection affinity: -100 to 100
- Cap ALL values at their limits - NO EXCEPTIONS`,
  customFields: [
    {
      key: "affinity",
      description: "Affinity Index (-100 to 100) - Target's disposition toward user"
    },
    {
      key: "desire",
      description: "Desire Level (-100 to 100) - Physical/romantic attraction intensity"
    },
    {
      key: "health",
      description: "Vitality Status (0 to 100) - Physical condition, 0 = terminated"
    },
    {
      key: "narrativeStatus",
      description: "Status icon (💤 dormant, 🏥 medical, 🪦 terminated, 🚶 away, 🫠 incapacitated, or empty)"
    },
    {
      key: "reactionIcon",
      description: "Reaction to user's action (😊 positive, 😐 neutral, 😠 negative)"
    },
    {
      key: "internal_thought",
      description: "Signal intercept - target's current thought (max 3 sentences)"
    },
    {
      key: "connections",
      description: "Network links: [{name: string, affinity: number}]"
    },
    {
      key: "belongings",
      description: "Inventory scan - items on target (array of strings)"
    },
    {
      key: "goals",
      description: "Objective matrix - target's current goals (array of strings)"
    },
    {
      key: "preg",
      description: "Boolean pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "Days pregnant (if applicable)"
    },
    {
      key: "conception_date",
      description: "Conception date (YYYY-MM-DD)"
    },
    {
      key: "currentDateTime",
      description: "Current narrative date/time (e.g., '2025-08-10, 14:30')"
    },
    {
      key: "days_since_first_meeting",
      description: "Days since first contact"
    },
    {
      key: "time_known",
      description: "Human-readable contact duration (e.g., '3 days', '2 weeks')"
    },
    {
      key: "bg",
      description: "Accent color hex (e.g., #00ff88)"
    },
    {
      key: "inactive",
      description: "Boolean offline status (true/false)"
    },
    {
      key: "inactiveReason",
      description: "Offline reason (0=Active, 1=Dormant, 2=Medical, 3=Away, 4=Incapacitated, 5=Terminated)"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "tac",
    defaultBgColor: "#00ff88",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "tactical-hud-sidebar-tabs.html"
  },
  trackerDesc: "tactical combat interface tracking target disposition, vitality, and objectives in military HUD style."
};
// tracker-card-templates/rpg-sidebar-preset.json
var rpg_sidebar_preset_default = {
  templateName: "Omni-Tracker: RPG Edition",
  templateAuthor: "Prolix OCs",
  templatePosition: "RIGHT",
  tabsType: "toggle",
  htmlTemplate: `<!-- TEMPLATE NAME: Omni-Tracker: RPG Edition -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: RIGHT -->
<!-- TABS_TYPE: toggle -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       1. CORE VARIABLES & THEME
       ========================================= */
    .sim-tracker-container {
        --sst-font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --sst-bg-deep: #050505;

        /* Glass System */
        --sst-glass-panel: rgba(22, 22, 28, 0.92);
        --sst-glass-sidebar: rgba(10, 10, 15, 0.85);
        --sst-glass-border: rgba(255, 255, 255, 0.08);
        --sst-blur-amt: 50px;

        /* Colors */
        --sst-txt-main: #e0e0e0;
        --sst-txt-muted: #888;
        --sst-txt-accent: #fff;

        /* RPG Colors */
        --sst-hp-col: #ff3b30;
        --sst-mp-col: #00d2ff;
        --sst-stam-col: #32d74b;
        --sst-cd-col: #ff453a;

        /* Buffs/Debuffs */
        --sst-buff-pos: #32d74b;
        --sst-buff-neg: #bf5af2;

        /* Attributes */
        --sst-attr-bg: rgba(255,255,255,0.03);

        /* Gradients for Matrix */
        --sst-grad-aff: linear-gradient(90deg, #ff9a9e 0%, #fbc2eb 100%);
        --sst-grad-des: linear-gradient(90deg, #8ec5fc 0%, #e0c3fc 100%);
        --sst-grad-tru: linear-gradient(90deg, #43e97b 0%, #38f9d7 100%);
        --sst-grad-con: linear-gradient(90deg, #cfd9df 0%, #a8a8a8 100%);
    }

    .sim-tracker-container, .sim-tracker-container * { box-sizing: border-box; margin: 0; padding: 0; }

    /* =========================================
       2. LAYOUT (contained within side panel)
       ========================================= */
    .sim-tracker-container {
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: 1fr;
        width: 100%;
        height: 100%;
        position: relative;
        pointer-events: none !important;
        font-family: var(--sst-font-stack);
        color: var(--sst-txt-main);
    }

    .sim-tracker-tabs,
    .sim-tracker-cards-wrapper {
        grid-column: 1;
        grid-row: 1;
        position: relative;
        height: 100%;
        width: 100%;
        pointer-events: none !important;
    }

    .sim-tracker-container svg { display: block; }

    /* =========================================
       3. TABS (docked right, inside panel)
       ========================================= */
    .sim-tracker-tabs {
        display: flex;
        flex-direction: column;
        gap: 10px;
        justify-content: flex-start;
        align-items: flex-end;
        padding: 24px 8px 24px 0;
        z-index: 2;
    }

    .sim-tracker-tab {
        width: 52px; height: 52px;
        position: relative;
        border-radius: 14px;
        background: var(--sst-glass-sidebar);
        backdrop-filter: blur(var(--sst-blur-amt));
        border: 1px solid var(--sst-glass-border);
        cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        font-size: 1.1rem; font-weight: 700;
        color: #aaa;
        transition: all 0.3s ease;
        flex-shrink: 0;
        pointer-events: auto !important;
        box-shadow: -5px 0 20px rgba(0,0,0,0.45);
        z-index: 3;
    }

    .sim-tracker-tab:hover { background: rgba(255,255,255,0.12); transform: scale(1.05); color: #fff; }

    .sim-tracker-tab.active {
        background: rgba(255,255,255,0.2); border-color: rgba(255,255,255,0.4);
        color: #fff; box-shadow: 0 0 15px rgba(0,0,0,0.5);
    }

    .signal { position: absolute; bottom: -2px; right: -2px; width: 8px; height: 8px; border-radius: 50%; border: 2px solid #101015; }
    .sig-danger { background: var(--sst-hp-col); }
    .sig-ok { background: var(--sst-stam-col); }

    /* =========================================
       4. CARDS (slide in, contained in panel)
       ========================================= */
    .sim-tracker-cards-wrapper {
        display: flex;
        align-items: stretch;
        justify-content: flex-end;
        z-index: 1;
    }

    .sim-tracker-card {
        position: absolute !important;
        right: 0 !important;
        top: 0; bottom: 0;
        width: 320px;
        max-width: 100%;
        background: var(--sst-glass-panel);
        border-left: 1px solid var(--sst-glass-border);
        border-radius: 14px 0 0 14px;
        backdrop-filter: blur(40px);
        display: flex; flex-direction: column; gap: 16px;
        padding: 24px 18px;
        overflow-y: auto;
        overflow-x: hidden;

        /* Animation States */
        transform: translateX(105%);
        opacity: 0;
        visibility: hidden;
        transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease, visibility 0.4s;
        pointer-events: auto !important;

        /* Hide scrollbars (Firefox / IE) */
        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    /* Hide scrollbars (WebKit) */
    .sim-tracker-card::-webkit-scrollbar { width: 0; height: 0; display: none; }
    .sim-tracker-card::-webkit-scrollbar-track { background: transparent; }
    .sim-tracker-card::-webkit-scrollbar-thumb { background: transparent; }

    .sim-tracker-card.active {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }

    .sim-tracker-card.sliding-out {
        transform: translateX(50%);
        opacity: 0;
        visibility: hidden;
    }

    /* =========================================
       5. WIDGETS & MODULES
       ========================================= */
    .widget {
        background: rgba(255,255,255,0.02);
        border: 1px solid var(--sst-glass-border);
        border-radius: 16px; padding: 14px;
        display: flex; flex-direction: column; gap: 12px;
        flex-shrink: 0;
    }
    .w-header {
        font-size: 0.65rem; text-transform: uppercase; letter-spacing: 1.5px;
        color: var(--sst-txt-muted); font-weight: 700; display: flex; justify-content: space-between;
    }

    /* --- HEADER & ATTRIBUTES --- */
    .header-row { display: flex; align-items: center; gap: 14px; margin-bottom: 6px; }
    .av-lg {
        width: 56px; height: 56px; border-radius: 50%; background: #222;
        border: 2px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center;
        font-size: 1.7rem; box-shadow: 0 4px 20px rgba(0,0,0,0.5); flex-shrink: 0;
    }
    .char-name { min-width: 0; }
    .char-name h1 { font-size: 1.3rem; font-weight: 800; color: #fff; line-height: 1.1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .char-name .class-lvl { font-size: 0.75rem; color: var(--sst-txt-muted); text-transform: uppercase; letter-spacing: 1px; }

    /* D&D Attributes Grid */
    .attr-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
    .attr-box {
        background: var(--sst-attr-bg); border-radius: 8px; padding: 6px 2px;
        display: flex; flex-direction: column; align-items: center;
        border: 1px solid rgba(255,255,255,0.05);
    }
    .attr-label { font-size: 0.55rem; font-weight: 700; color: #666; letter-spacing: 1px; }
    .attr-val { font-size: 0.9rem; font-weight: 700; color: #fff; margin: 2px 0; }
    .attr-mod { font-size: 0.6rem; color: var(--sst-stam-col); }
    .attr-mod.neg { color: var(--sst-hp-col); }

    /* --- VITALS & COMBAT --- */
    .vitals-row { display: flex; gap: 10px; align-items: flex-end; }
    .hp-numeric { font-size: 0.9rem; font-weight: 700; color: #fff; margin-bottom: 4px; }
    .hp-numeric span { color: var(--sst-txt-muted); font-size: 0.75rem; }

    .bar-track { width: 100%; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; position: relative; }
    .bar-fill { height: 100%; background: var(--sst-hp-col); width: var(--pct); box-shadow: 0 0 10px var(--sst-hp-col); transition: width 0.3s ease; }

    /* Target & Stance */
    .combat-card {
        background: rgba(0,0,0,0.3); border-radius: 12px; padding: 10px;
        display: flex; justify-content: space-between; align-items: center;
        border-left: 3px solid #ff453a;
        gap: 8px;
    }
    .target-info { min-width: 0; }
    .target-info span { font-size: 0.65rem; text-transform: uppercase; color: #888; display: block; }
    .target-info b { font-size: 0.9rem; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: block; }
    .stance-badge {
        font-size: 0.6rem; padding: 4px 8px; border-radius: 6px;
        background: rgba(255,255,255,0.1); text-transform: uppercase; font-weight: 700;
        border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;
    }
    /* Buffs Row */
    .buff-row { display: flex; gap: 6px; margin-top: 4px; flex-wrap: wrap; }
    .buff-pill {
        display: flex; align-items: center; gap: 6px; padding: 4px 8px;
        background: rgba(255,255,255,0.05); border-radius: 20px; border: 1px solid rgba(255,255,255,0.05);
        font-size: 0.7rem; cursor: help; position: relative;
    }
    .buff-pill.pos { color: var(--sst-buff-pos); border-color: rgba(50,215,75,0.2); }
    .buff-pill.neg { color: var(--sst-buff-neg); border-color: rgba(191,90,242,0.2); }

    /* --- ABILITIES / SPELLS --- */
    .spell-list { display: flex; flex-direction: column; gap: 8px; }
    .spell-row {
        display: flex; align-items: center; gap: 10px; padding: 8px;
        background: rgba(255,255,255,0.02); border-radius: 8px;
    }
    .spell-icon { width: 32px; height: 32px; background: #222; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
    .spell-details { flex-grow: 1; min-width: 0; }
    .spell-name { font-size: 0.85rem; font-weight: 600; color: #ddd; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .spell-cost { font-size: 0.65rem; color: var(--sst-mp-col); }

    .spell-status { font-size: 0.65rem; font-weight: 700; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; flex-shrink: 0; }
    .st-rdy { color: var(--sst-stam-col); background: rgba(50,215,75,0.1); }
    .st-cd { color: var(--sst-cd-col); background: rgba(255,69,58,0.1); }
    .st-oom { color: var(--sst-mp-col); background: rgba(10,132,255,0.1); }

    /* --- RELATIONSHIP MATRIX (4 Stats) --- */
    .rel-grid { display: flex; flex-direction: column; gap: 12px; }
    .stat-line { display: grid; grid-template-columns: 20px 1fr 30px; align-items: center; gap: 10px; }
    .stat-icon { width: 20px; height: 20px; }
    .stat-track { height: 6px; background: rgba(255,255,255,0.08); border-radius: 4px; position: relative; overflow: hidden; }
    .stat-fill { position: absolute; top:0; left:0; width: 100%; height: 100%; clip-path: inset(0 calc(100% - var(--v)) 0 0); transition: clip-path 0.5s ease; }
    .gf-1 { background: var(--sst-grad-aff); } .gf-2 { background: var(--sst-grad-des); }
    .gf-3 { background: var(--sst-grad-tru); } .gf-4 { background: var(--sst-grad-con); }

    /* --- INVENTORY (Capacity) --- */
    .inv-header-meta { font-size: 0.65rem; color: #666; }
    .inv-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .inv-slot {
        aspect-ratio: 1; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px; position: relative; display: flex; align-items: center; justify-content: center;
        font-size: 1.2rem;
    }
    .inv-slot.filled { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.2); cursor: help; }
    .inv-qty { position: absolute; bottom: 2px; right: 2px; font-size: 0.6rem; color: #fff; text-shadow: 0 1px 2px #000; }
</style>

<div class="sim-tracker-container">

    <!-- TABS -->
    <div class="sim-tracker-tabs">
        {{#each characters}}
        <div class="sim-tracker-tab" data-character="{{@index}}">
            {{initials name}}
            <div class="signal {{#if (lt stats.hp.current (divide stats.hp.max 4))}}sig-danger{{else}}sig-ok{{/if}}"></div>
        </div>
        {{/each}}
    </div>

    <!-- CARDS -->
    <div class="sim-tracker-cards-wrapper">
    {{#each characters}}
    <div class="sim-tracker-card" data-character="{{@index}}">

        <!-- 1. IDENTITY & ATTRIBUTES -->
        <div class="header-row">
            <div class="av-lg">{{initials name}}</div>
            <div class="char-name">
                <h1>{{name}}</h1>
                <div class="class-lvl">{{stats.class}} • Level {{stats.level}}</div>
            </div>
        </div>

        <!-- DnD Attributes -->
        <div class="attr-grid">
            <div class="attr-box">
                <span class="attr-label">STR</span>
                <span class="attr-val">{{stats.attributes.str}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.str 10)}}neg{{/if}}">{{stats.attributes.str_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">DEX</span>
                <span class="attr-val">{{stats.attributes.dex}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.dex 10)}}neg{{/if}}">{{stats.attributes.dex_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">CON</span>
                <span class="attr-val">{{stats.attributes.con}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.con 10)}}neg{{/if}}">{{stats.attributes.con_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">INT</span>
                <span class="attr-val">{{stats.attributes.int}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.int 10)}}neg{{/if}}">{{stats.attributes.int_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">WIS</span>
                <span class="attr-val">{{stats.attributes.wis}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.wis 10)}}neg{{/if}}">{{stats.attributes.wis_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">CHA</span>
                <span class="attr-val">{{stats.attributes.cha}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.cha 10)}}neg{{/if}}">{{stats.attributes.cha_mod}}</span>
            </div>
        </div>

        <!-- 2. COMBAT STATUS -->
        <div class="widget">
            <div class="w-header"><span>Combat Status</span></div>

            <!-- Health (Numeric) -->
            <div>
                <div class="hp-numeric">{{stats.hp.current}} / {{stats.hp.max}} <span>HP</span></div>
                <div class="bar-track">
                    <div class="bar-fill" style="--pct: {{divideRoundUp (multiply stats.hp.current 100) stats.hp.max}}%"></div>
                </div>
            </div>

            <!-- Target & Stance -->
            <div class="combat-card">
                <div class="target-info">
                    <span>Targeting</span>
                    <b style="color:#ff6b6b">{{stats.combat.target}}</b>
                </div>
                <div class="stance-badge">{{stats.combat.stance}}</div>
            </div>

            <!-- Buffs -->
            <div class="buff-row">
                {{#each stats.combat.buffs}}
                <div class="buff-pill {{type}}" title="Source: {{origin}}">{{name}}</div>
                {{/each}}
            </div>
        </div>

        <!-- 3. ABILITIES -->
        <div class="widget">
            <div class="w-header"><span>Spellbook</span> <span>{{stats.resources.current}}/{{stats.resources.max}} {{stats.resources.name}}</span></div>
            <div class="spell-list">
                {{#each stats.abilities}}
                <div class="spell-row">
                    <div class="spell-icon">✨</div>
                    <div class="spell-details">
                        <div class="spell-name">{{name}}</div>
                        <div class="spell-cost">{{cost}}</div>
                    </div>
                    <div class="spell-status">{{status}}</div>
                </div>
                {{/each}}
            </div>
        </div>

        <!-- 4. RELATIONSHIP MATRIX -->
        <div class="widget">
            <div class="w-header"><span>Social Links</span></div>
            <div class="rel-grid">
                <!-- Affection -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#ff9a9e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-1" style="--v: {{stats.relationships.affection}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.affection}}%</div>
                </div>
                <!-- Desire -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#f5576c"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-2" style="--v: {{stats.relationships.desire}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.desire}}%</div>
                </div>
                <!-- Trust -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#89f7fe"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-3" style="--v: {{stats.relationships.trust}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.trust}}%</div>
                </div>
                <!-- Contempt -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#888"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-4" style="--v: {{stats.relationships.contempt}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.contempt}}%</div>
                </div>
            </div>
        </div>

        <!-- 5. INVENTORY -->
        <div class="widget">
            <div class="w-header"><span>Bag</span> <span class="inv-header-meta"></span></div>
            <div class="inv-grid">
                {{#each stats.inventory}}
                <div class="inv-slot filled" title="{{name}}">{{icon}}<span class="inv-qty">x{{qty}}</span></div>
                {{/each}}
            </div>
        </div>

    </div>
    {{/each}}
    </div>

</div>
<!-- CARD_TEMPLATE_END -->
`,
  sysPrompt: `## RPG MODE (D&D 5e Style)

**Objective**: Act as a Dungeon Master/Game Engine. Track character stats, inventory, and relationships based on the narrative.
**Time Tracking**: Analyze context for time passing. Update turn counters in combat.

### Output Rules
1. **Order**: Narrative → Tracker → Sim codeblock (NEVER omit sim codeblock)
2. **Consistency**: Tracker reflects the *current* state after the latest action.

### Character Stats
Each character has:
- **Class/Level**: e.g., "Cleric • Level 4"
- **Attributes**: STR, DEX, CON, INT, WIS, CHA (Score 1-20). Modifiers are calculated automatically or can be explicitly set.
- **HP**: Current and Max.
- **MP/Resources**: e.g., "12/30 MP" or "3/3 Slots".

### Combat & Status
- **Target**: Who they are focusing on.
- **Stance**: e.g., Defensive, Aggressive, Stealth.
- **Buffs/Debuffs**: List active effects (Name, Origin, Type: pos/neg).
- **Abilities**: List key spells/skills with status (Ready, Cooldown (turns), Low Resource).

### Relationship Matrix (0-100%)
- **Affection**: Romantic/Platonic love.
- **Desire**: Physical attraction.
- **Trust**: Faith in {{user}}.
- **Contempt**: Dislike/Hatred (High contempt blocks other stats).

### Inventory
- **Bag**: List items and quantities. Max slots defined by context (default 10).

### JSON Structure (Example)
\`\`\`json
{
  "worldData": {
    "location": "Dark Forest",
    "time": "Night",
    "turn": 4
  },
  "characters": [
    {
      "name": "Elara",
      "stats": {
        "class": "Cleric",
        "level": 4,
        "attributes": { 
          "str": 8, "str_mod": "-1",
          "dex": 12, "dex_mod": "+1",
          "con": 14, "con_mod": "+2",
          "int": 10, "int_mod": "0",
          "wis": 18, "wis_mod": "+4",
          "cha": 16, "cha_mod": "+3"
        },
        "hp": { "current": 24, "max": 48 },
        "resources": { "name": "MP", "current": 12, "max": 30 },
        "combat": {
          "target": "Goblin Warlord",
          "stance": "Defensive",
          "buffs": [
            { "name": "Bless", "origin": "Self", "type": "pos" },
            { "name": "Poison", "origin": "Goblin Shaman", "type": "neg" }
          ]
        },
        "abilities": [
          { "name": "Cure Wounds", "cost": "8 MP", "status": "Ready" },
          { "name": "Shield of Faith", "cost": "5 MP", "status": "2 Turns" }
        ],
        "relationships": {
          "affection": 85,
          "desire": 60,
          "trust": 92,
          "contempt": 5
        },
        "inventory": [
          { "name": "Potion", "qty": 3, "icon": "💊" },
          { "name": "Rations", "qty": 1, "icon": "🥖" }
        ]
      }
    }
  ]
}
\`\`\`
`,
  customFields: [
    {
      key: "stats.class",
      description: "Character class (e.g., Cleric, Fighter)"
    },
    {
      key: "stats.level",
      description: "Character level (1-20)"
    },
    {
      key: "stats.hp.current",
      description: "Current Health Points"
    },
    {
      key: "stats.hp.max",
      description: "Maximum Health Points"
    },
    {
      key: "stats.resources.name",
      description: "Resource name (e.g., MP, Slots, Ki)"
    },
    {
      key: "stats.resources.current",
      description: "Current resource value"
    },
    {
      key: "stats.resources.max",
      description: "Maximum resource value"
    },
    {
      key: "stats.combat.target",
      description: "Current combat target"
    },
    {
      key: "stats.combat.stance",
      description: "Combat stance (e.g., Defensive, Aggressive)"
    },
    {
      key: "stats.combat.buffs",
      description: "Active buffs and debuffs",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Effect name"
        },
        {
          key: "origin",
          type: "string",
          description: "Source of the effect"
        },
        {
          key: "type",
          type: "string",
          description: "pos or neg"
        }
      ]
    },
    {
      key: "stats.abilities",
      description: "Character abilities/spells",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Ability name"
        },
        {
          key: "cost",
          type: "string",
          description: "Resource cost"
        },
        {
          key: "status",
          type: "string",
          description: "Ready, Cooldown, or Low Resource"
        }
      ]
    },
    {
      key: "stats.attributes.str",
      description: "Strength score (1-20)"
    },
    {
      key: "stats.attributes.str_mod",
      description: "Strength modifier (e.g., +2, -1)"
    },
    {
      key: "stats.attributes.dex",
      description: "Dexterity score (1-20)"
    },
    {
      key: "stats.attributes.dex_mod",
      description: "Dexterity modifier"
    },
    {
      key: "stats.attributes.con",
      description: "Constitution score (1-20)"
    },
    {
      key: "stats.attributes.con_mod",
      description: "Constitution modifier"
    },
    {
      key: "stats.attributes.int",
      description: "Intelligence score (1-20)"
    },
    {
      key: "stats.attributes.int_mod",
      description: "Intelligence modifier"
    },
    {
      key: "stats.attributes.wis",
      description: "Wisdom score (1-20)"
    },
    {
      key: "stats.attributes.wis_mod",
      description: "Wisdom modifier"
    },
    {
      key: "stats.attributes.cha",
      description: "Charisma score (1-20)"
    },
    {
      key: "stats.attributes.cha_mod",
      description: "Charisma modifier"
    },
    {
      key: "stats.relationships.affection",
      description: "Affection level (0-100)"
    },
    {
      key: "stats.relationships.desire",
      description: "Desire level (0-100)"
    },
    {
      key: "stats.relationships.trust",
      description: "Trust level (0-100)"
    },
    {
      key: "stats.relationships.contempt",
      description: "Contempt level (0-100)"
    },
    {
      key: "stats.inventory",
      description: "Character inventory items",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Item name"
        },
        {
          key: "qty",
          type: "number",
          description: "Quantity"
        },
        {
          key: "icon",
          type: "string",
          description: "Emoji icon for the item"
        }
      ]
    }
  ],
  extSettings: {
    codeBlockIdentifier: "rpg",
    defaultBgColor: "#1e3c72",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "rpg-sidebar.html"
  },
  trackerDesc: "D&D 5e style RPG tracker with stats, combat, and inventory."
};
// tracker-card-templates/pulse-thread-tracker.json
var pulse_thread_tracker_default = {
  templateName: "Pulse Thread Tracker",
  templateAuthor: "Prolix OCs",
  trackerDesc: "Narrative character tracker with fertility, womb fullness, semen volume, and refractory gauges.",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Pulse Thread Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->
<!-- TABS_TYPE: toggle -->
<!-- sim-tracker-tabs bottom-mounted tabbed variant -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       PULSE THREAD TABBED: CONTAINER & VARS
       ========================================= */
    .pulse-tabbed-root {
        --pt-font: var(--lumiverse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif);
        --pt-scale: var(--lumiverse-font-scale, 1);
        --pt-bg-deep: var(--lumiverse-bg-deep, rgba(11, 10, 20, 0.94));
        --pt-bg-glass: var(--lcs-glass-bg, color-mix(in srgb, var(--lumiverse-bg, rgba(28, 25, 46, 0.95)) 84%, transparent));
        --pt-surface: color-mix(in srgb, var(--pt-bg-glass) 78%, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.14)) 22%);
        --pt-surface-strong: color-mix(in srgb, var(--pt-bg-glass) 60%, var(--lumiverse-fill, rgba(0, 0, 0, 0.22)) 40%);
        --pt-stage-bg: color-mix(in srgb, var(--pt-bg-deep) 88%, #07050f 12%);
        --pt-border: var(--lcs-glass-border, var(--lumiverse-border, rgba(255, 255, 255, 0.10)));
        --pt-border-hover: var(--lcs-glass-border-hover, var(--lumiverse-border-hover, rgba(255, 255, 255, 0.18)));
        --pt-blur: min(var(--lcs-glass-soft-blur, 6px), 8px);
        --pt-radius: calc(var(--lcs-radius, 14px) + 12px);
        --pt-radius-sm: calc(var(--lcs-radius-sm, 8px) + 6px);
        --pt-radius-xs: var(--lcs-radius-sm, 8px);
        --pt-transition: var(--lcs-transition, 220ms cubic-bezier(0.4, 0, 0.2, 1));
        --pt-transition-fast: var(--lcs-transition-fast, 120ms cubic-bezier(0.4, 0, 0.2, 1));

        --pt-txt: var(--lumiverse-text, #edeaf6);
        --pt-txt-dim: var(--lumiverse-text-muted, #948caf);
        --pt-txt-soft: var(--lumiverse-text-dim, #736b8e);
        --pt-accent: var(--lumiverse-primary-text, #c9a6ff);
        --pt-gold: #ffd700;

        --pt-aff: #ff7aa2;
        --pt-des: #ff5c8a;
        --pt-tru: #4deeea;
        --pt-con: #8899aa;

        --cy-men: #ff4757;
        --cy-fol: #70a1ff;
        --cy-ovu: #ffd700;
        --cy-lut: #a55eea;
        --cy-preg: #f6d365;
        --cy-rut: #d946ef;

        --st-app: #2ecc71;
        --st-neu: #f1c40f;
        --st-dis: #e74c3c;
        --bg-approved: rgba(46, 204, 113, 0.12);
        --bg-neutral: rgba(241, 196, 15, 0.12);
        --bg-disapproved: rgba(231, 76, 60, 0.12);

        font-family: var(--pt-font);
        color: var(--pt-txt);
        font-size: calc(14px * var(--pt-scale));
        width: 100%;
        max-width: 100%;
        margin: 0 auto;
        position: relative;
        border-radius: var(--pt-radius);
        overflow: hidden;
        isolation: isolate;
        contain: layout style paint;
        box-shadow:
            var(--lumiverse-highlight-inset, inset 0 1px 0 rgba(255, 255, 255, 0.11)),
            inset 0 -1px 0 rgba(0, 0, 0, 0.4),
            0 18px 42px rgba(0, 0, 0, 0.34);
        border: 1px solid var(--pt-border);
        background:
            radial-gradient(ellipse 80% 35% at 50% 0%, color-mix(in srgb, var(--pt-accent) 10%, transparent), transparent 65%),
            linear-gradient(
                180deg,
                color-mix(in srgb, var(--pt-bg-glass) 76%, var(--pt-bg-deep) 24%) 0%,
                color-mix(in srgb, var(--pt-bg-deep) 96%, transparent) 100%
            );
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
    }

    .pulse-tabbed-root * { box-sizing: border-box; }

    [data-glass] .pulse-tabbed-root {
        backdrop-filter: blur(var(--pt-blur));
        -webkit-backdrop-filter: blur(var(--pt-blur));
    }

    @media (prefers-reduced-motion: reduce) {
        .pulse-tabbed-root,
        .pulse-tabbed-root * {
            animation: none !important;
            transition: none !important;
        }

        .pt-page,
        .pt-root-inner {
            transform: none !important;
        }
    }

    /* Hidden radio inputs for CSS-only tab switching */
    .pt-char-radio {
        position: absolute;
        opacity: 0;
        pointer-events: none;
        width: 0;
        height: 0;
    }

    /* =========================================
       TAB BAR
       ========================================= */
    .pt-tab-bar {
        display: flex;
        flex-wrap: nowrap;
        gap: 7px;
        padding: 14px 18px 4px 18px;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x pinch-zoom;
        overscroll-behavior-x: contain;
        overscroll-behavior-y: auto;
        scroll-snap-type: x proximity;
        pointer-events: auto;
        cursor: grab;
    }
    .pt-tab-bar.is-dragging {
        scroll-snap-type: none;
        cursor: grabbing;
    }
    .pt-tab-bar:active { cursor: grabbing; }
    .pt-tab-bar::-webkit-scrollbar { display: none; }
    .pt-tab-bar.can-scroll-right:not(.can-scroll-left) {
        -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 26px), transparent 100%);
        mask-image: linear-gradient(to right, #000 calc(100% - 26px), transparent 100%);
    }
    .pt-tab-bar.can-scroll-left:not(.can-scroll-right) {
        -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 26px), transparent 100%);
        mask-image: linear-gradient(to left, #000 calc(100% - 26px), transparent 100%);
    }
    .pt-tab-bar.can-scroll-left.can-scroll-right {
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%);
    }
    .pt-tab {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 13px 6px 8px;
        border-radius: 999px;
        background: var(--pt-surface);
        border: 1px solid var(--pt-border);
        cursor: pointer;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            0 3px 10px rgba(0, 0, 0, 0.22);
        transition:
            background var(--pt-transition-fast),
            border-color var(--pt-transition-fast),
            box-shadow var(--pt-transition-fast),
            opacity var(--pt-transition-fast),
            transform var(--pt-transition-fast);
        opacity: 0.62;
        white-space: nowrap;
        flex-shrink: 0;
        scroll-snap-align: start;
        user-select: none;
        -webkit-user-select: none;
    }

    .pt-tab:hover {
        opacity: 0.94;
        transform: translateY(-1px);
        background: var(--pt-surface-strong);
        border-color: var(--pt-border-hover);
    }

    .pt-tab-avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: calc(11px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        background: color-mix(in srgb, var(--pt-surface-strong) 88%, transparent);
        box-shadow:
            inset 0 1px 1px rgba(255, 255, 255, 0.35),
            inset 0 -2px 3px rgba(0, 0, 0, 0.4),
            0 2px 6px rgba(0, 0, 0, 0.35);
    }

    .pt-tab-name {
        font-size: calc(12px * var(--pt-scale));
        font-weight: 650;
        letter-spacing: 0.1px;
    }

    /* Active tab styling via radio:checked (supports up to 10 characters) */
    .pt-char-radio:nth-of-type(1):checked ~ .pt-tab-bar .pt-tab:nth-child(1),
    .pt-char-radio:nth-of-type(2):checked ~ .pt-tab-bar .pt-tab:nth-child(2),
    .pt-char-radio:nth-of-type(3):checked ~ .pt-tab-bar .pt-tab:nth-child(3),
    .pt-char-radio:nth-of-type(4):checked ~ .pt-tab-bar .pt-tab:nth-child(4),
    .pt-char-radio:nth-of-type(5):checked ~ .pt-tab-bar .pt-tab:nth-child(5),
    .pt-char-radio:nth-of-type(6):checked ~ .pt-tab-bar .pt-tab:nth-child(6),
    .pt-char-radio:nth-of-type(7):checked ~ .pt-tab-bar .pt-tab:nth-child(7),
    .pt-char-radio:nth-of-type(8):checked ~ .pt-tab-bar .pt-tab:nth-child(8),
    .pt-char-radio:nth-of-type(9):checked ~ .pt-tab-bar .pt-tab:nth-child(9),
    .pt-char-radio:nth-of-type(10):checked ~ .pt-tab-bar .pt-tab:nth-child(10) {
        opacity: 1;
        background: color-mix(in srgb, var(--lumiverse-primary-010, rgba(201, 166, 255, 0.14)) 72%, var(--pt-surface-strong) 28%);
        border-color: color-mix(in srgb, var(--pt-accent) 45%, var(--pt-border-hover));
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            0 0 0 1px color-mix(in srgb, var(--pt-accent) 22%, transparent),
            0 6px 16px rgba(0, 0, 0, 0.34);
    }

    /* =========================================
       CARD VIEWPORT & PAGES
       ========================================= */
    .pt-viewport {
        padding: 14px 18px 18px 18px;
    }

    .pt-page {
        display: none;
        animation: ptPageIn 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes ptPageIn {
        from { opacity: 0; transform: translateY(7px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .pt-char-radio:nth-of-type(1):checked ~ .pt-viewport .pt-page[data-index="0"],
    .pt-char-radio:nth-of-type(2):checked ~ .pt-viewport .pt-page[data-index="1"],
    .pt-char-radio:nth-of-type(3):checked ~ .pt-viewport .pt-page[data-index="2"],
    .pt-char-radio:nth-of-type(4):checked ~ .pt-viewport .pt-page[data-index="3"],
    .pt-char-radio:nth-of-type(5):checked ~ .pt-viewport .pt-page[data-index="4"],
    .pt-char-radio:nth-of-type(6):checked ~ .pt-viewport .pt-page[data-index="5"],
    .pt-char-radio:nth-of-type(7):checked ~ .pt-viewport .pt-page[data-index="6"],
    .pt-char-radio:nth-of-type(8):checked ~ .pt-viewport .pt-page[data-index="7"],
    .pt-char-radio:nth-of-type(9):checked ~ .pt-viewport .pt-page[data-index="8"],
    .pt-char-radio:nth-of-type(10):checked ~ .pt-viewport .pt-page[data-index="9"] {
        display: block;
    }

    /* =========================================
       MONOLOGUE
       ========================================= */
    .pt-mono {
        position: relative;
        background:
            radial-gradient(ellipse 60% 100% at 0% 0%, color-mix(in srgb, var(--pt-accent) 7%, transparent), transparent 65%),
            color-mix(in srgb, var(--pt-surface-strong) 92%, transparent);
        border: 1px solid var(--pt-border);
        border-radius: var(--pt-radius-sm);
        padding: 25px 15px 12px 15px;
        font-style: italic;
        font-size: calc(13px * var(--pt-scale));
        line-height: 1.5;
        color: var(--pt-txt);
        margin-bottom: 14px;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            inset 0 -8px 20px rgba(0, 0, 0, 0.22);
    }

    .pt-mono p {
        margin: 0;
    }

    .pt-mono-tag {
        position: absolute;
        top: 6px;
        left: 12px;
        font-size: calc(8.5px * var(--pt-scale));
        font-style: normal;
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 1.1px;
        color: color-mix(in srgb, var(--pt-accent) 68%, var(--pt-txt-soft));
        background: color-mix(in srgb, var(--pt-bg-deep) 88%, transparent);
        padding: 2px 8px;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.09);
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
    }

    /* =========================================
       BIO ZONES & 3D SPECIMEN CHAMBERS
       ========================================= */
    .pt-bio-stack {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, max(310px, calc(50% - 7px))), 1fr));
        gap: 12px;
        margin-bottom: 16px;
        align-items: stretch;
    }

    .pt-bio-stack > .pt-bio-zone:last-child:nth-child(odd) {
        grid-column: 1 / -1;
    }

    .pt-bio-zone {
        position: relative;
        display: grid;
        grid-template-columns: 156px minmax(0, 1fr);
        align-items: center;
        gap: 16px;
        padding: 14px 16px;
        background:
            radial-gradient(ellipse 90% 60% at 18% 12%, color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 11%, transparent), transparent 58%),
            linear-gradient(155deg, color-mix(in srgb, var(--pt-surface-strong) 92%, transparent) 0%, color-mix(in srgb, var(--pt-surface) 98%, transparent) 100%);
        border-radius: var(--pt-radius-sm);
        border: 1px solid var(--pt-border);
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.09),
            inset 0 -1px 0 rgba(0, 0, 0, 0.35),
            0 10px 24px rgba(0, 0, 0, 0.24);
        min-width: 0;
        transition: border-color var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-bio-zone:hover {
        border-color: color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 28%, var(--pt-border-hover));
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.13),
            inset 0 -1px 0 rgba(0, 0, 0, 0.38),
            0 14px 30px rgba(0, 0, 0, 0.30);
    }

    .pt-bio-zone.pt-zone-cycle { --zone-tint: var(--pt-accent); }
    .pt-bio-zone.pt-zone-womb { --zone-tint: #ff7aa2; }
    .pt-bio-zone.pt-zone-male { --zone-tint: #b8c7ff; }
    .pt-bio-zone.pt-zone-breast { --zone-tint: #ff8fb8; }
    .pt-bio-zone.pt-zone-anal { --zone-tint: #d946ef; }
    .pt-bio-zone.pt-zone-bladder { --zone-tint: #ffd86b; }

    /* Recessed 3D illuminated display chamber behind every anatomical SVG */
    .pt-stage {
        position: relative;
        border-radius: calc(var(--pt-radius-sm) - 2px);
        background:
            radial-gradient(ellipse 75% 45% at 50% 10%, color-mix(in srgb, var(--stage-glow, var(--zone-tint, var(--pt-accent))) 16%, transparent), transparent 68%),
            radial-gradient(ellipse 68% 28% at 50% 96%, color-mix(in srgb, var(--stage-glow, var(--zone-tint, var(--pt-accent))) 10%, transparent), transparent 72%),
            linear-gradient(180deg, rgba(6, 5, 13, 0.72) 0%, rgba(13, 10, 22, 0.56) 55%, rgba(5, 4, 11, 0.80) 100%);
        border: 1px solid rgba(255, 255, 255, 0.07);
        box-shadow:
            inset 0 12px 26px rgba(0, 0, 0, 0.52),
            inset 0 -1px 0 rgba(255, 255, 255, 0.08),
            0 1px 0 rgba(255, 255, 255, 0.05);
        padding: 10px 6px;
        overflow: hidden;
    }

    /* Subtle curved overhead glass reflection + corner reticle ticks */
    .pt-stage::before {
        content: '';
        position: absolute;
        top: 0;
        left: 12%;
        right: 12%;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.24), transparent);
        pointer-events: none;
    }

    .pt-stage::after {
        content: '';
        position: absolute;
        inset: 5px;
        border-radius: calc(var(--pt-radius-sm) - 6px);
        background:
            linear-gradient(to right, rgba(255,255,255,0.14) 7px, transparent 7px) 0 0 / 100% 1px no-repeat,
            linear-gradient(to bottom, rgba(255,255,255,0.14) 7px, transparent 7px) 0 0 / 1px 100% no-repeat,
            linear-gradient(to left, rgba(255,255,255,0.14) 7px, transparent 7px) 100% 0 / 100% 1px no-repeat,
            linear-gradient(to bottom, rgba(255,255,255,0.14) 7px, transparent 7px) 100% 0 / 1px 100% no-repeat,
            linear-gradient(to right, rgba(255,255,255,0.12) 7px, transparent 7px) 0 100% / 100% 1px no-repeat,
            linear-gradient(to top, rgba(255,255,255,0.12) 7px, transparent 7px) 0 100% / 1px 100% no-repeat,
            linear-gradient(to left, rgba(255,255,255,0.12) 7px, transparent 7px) 100% 100% / 100% 1px no-repeat,
            linear-gradient(to top, rgba(255,255,255,0.12) 7px, transparent 7px) 100% 100% / 1px 100% no-repeat;
        opacity: 0.45;
        pointer-events: none;
    }

    /* --- FEMALE: 3D Machined Fertility Chronometer --- */
    .pt-fertility-visuals {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 152px;
    }

    .pt-fertility-ring {
        width: 126px;
        height: 126px;
        border-radius: 50%;
        position: relative;
        flex-shrink: 0;
        background:
            repeating-conic-gradient(
                from -0.6deg,
                rgba(8, 6, 16, 0.55) 0deg 1.1deg,
                transparent 1.1deg 12.857deg
            ),
            conic-gradient(
                var(--cy-men) 0deg 64deg,
                var(--cy-fol) 64deg 167deg,
                var(--cy-ovu) 167deg 206deg,
                var(--cy-lut) 206deg 309deg,
                var(--cy-men) 309deg 360deg
            );
        padding: 7px;
        box-shadow:
            0 12px 26px rgba(0, 0, 0, 0.54),
            0 0 18px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 16%, transparent),
            inset 0 1.5px 1px rgba(255, 255, 255, 0.34),
            inset 0 -2px 4px rgba(0, 0, 0, 0.65);
    }

    /* Recessed dark chronometer well */
    .pt-fertility-ring::before {
        content: '';
        position: absolute;
        inset: 11px;
        border-radius: 50%;
        background:
            radial-gradient(circle at 38% 30%, rgba(255, 255, 255, 0.08), transparent 44%),
            linear-gradient(160deg, #0b0816 0%, #161126 55%, #090712 100%);
        box-shadow:
            inset 0 6px 14px rgba(0, 0, 0, 0.78),
            inset 0 -1px 1px rgba(255, 255, 255, 0.14);
        z-index: 1;
    }

    /* Outer glossy bezel glint */
    .pt-fertility-ring::after {
        content: '';
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.14) 0%, transparent 32%, transparent 72%, rgba(0, 0, 0, 0.32) 100%);
        pointer-events: none;
        z-index: 2;
    }

    /* 3D Convex Glass Core Orb */
    .pt-fertility-core {
        position: absolute;
        inset: 24px;
        border-radius: 50%;
        z-index: 2;
        background:
            radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.24) 0%, transparent 34%),
            radial-gradient(circle at 50% 78%, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 34%, transparent) 0%, transparent 62%),
            radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 16%, #19132a) 0%, #0d0919 88%);
        border: 1px solid color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 44%, rgba(255, 255, 255, 0.14));
        box-shadow:
            inset 0 2px 4px rgba(255, 255, 255, 0.18),
            inset 0 -6px 12px rgba(0, 0, 0, 0.65),
            0 6px 16px rgba(0, 0, 0, 0.5),
            0 0 14px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 22%, transparent);
    }

    .pt-fertility-core::before {
        content: '';
        position: absolute;
        top: 6px;
        left: 14px;
        right: 14px;
        height: 18px;
        border-radius: 50%;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;
    }

    .pt-fertility-core::after {
        content: '';
        position: absolute;
        inset: 10px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 28%, rgba(255,255,255,0.08)) 0%, transparent 72%);
        opacity: 0.9;
    }

    .pt-fertility-marker {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: radial-gradient(circle at 32% 30%, #ffffff 0%, #ffffff 42%, currentColor 100%);
        border: 1.5px solid rgba(10, 8, 20, 0.72);
        box-shadow: 0 0 10px currentColor, 0 2px 5px rgba(0, 0, 0, 0.6);
        z-index: 5;
        transform: translate(-50%, -50%) rotate(var(--marker-deg)) translateY(-57.5px);
        transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-fertility-marker.ovulation-glow {
        animation: ovuPulse 1.8s ease-in-out infinite;
    }

    @keyframes ovuPulse {
        0%, 100% { box-shadow: 0 0 10px var(--cy-ovu), 0 2px 5px rgba(0,0,0,0.6); }
        50% { box-shadow: 0 0 20px 5px var(--cy-ovu), 0 2px 5px rgba(0,0,0,0.6); }
    }

    .pt-fertility-label {
        position: absolute;
        inset: 22px;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 700;
        color: var(--pt-txt-dim);
        z-index: 4;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
    }

    .pt-fertility-label strong {
        color: #fff;
        font-size: calc(20px * var(--pt-scale));
        line-height: 1;
        letter-spacing: -0.6px;
        text-shadow: 0 2px 10px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(0,0,0,0.8));
    }

    .pt-fertility-label span {
        margin-top: 3px;
        font-size: calc(8.5px * var(--pt-scale));
        letter-spacing: 1px;
    }

    /* --- FEMALE: 3D Womb, Ovaries, Cervix & Vaginal Vessel --- */
    .pt-womb-vessel {
        width: 156px;
        height: 234px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-womb-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.55));
    }

    .pt-womb-tube-wall {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 26%, #4a1e35 74%);
        stroke-width: 7.4;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-womb-tube-core {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 52%, #a84c73 48%);
        stroke-width: 4.4;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-womb-tube-gloss {
        fill: none;
        stroke: rgba(255, 240, 248, 0.42);
        stroke-width: 1.4;
        stroke-linecap: round;
    }

    .pt-womb-fimbria {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 58%, #e89bb8 42%);
        stroke-width: 1.8;
        stroke-linecap: round;
        opacity: 0.88;
    }

    .pt-womb-wall {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 64%, #ffd9e8 36%);
        stroke-width: 1.45;
        stroke-linejoin: round;
    }

    .pt-womb-rim-highlight {
        fill: none;
        stroke: rgba(255, 245, 250, 0.42);
        stroke-width: 1.5;
        stroke-linecap: round;
    }

    .pt-womb-inner {
        stroke: rgba(12, 4, 10, 0.65);
        stroke-width: 1.3;
    }

    .pt-womb-endometrium-bevel {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(255, 210, 228, 0.35));
        stroke-width: 1.2;
        opacity: 0.65;
    }

    .pt-womb-ovary {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 62%, rgba(255, 232, 242, 0.4));
        stroke-width: 1.1;
        transform-box: fill-box;
        transform-origin: center;
        transition: filter 600ms ease-out, stroke 600ms ease-out;
    }

    .pt-womb-ovary.pulse {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 86%, white 14%);
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 80%, transparent));
        animation: ovaryPulse 2.4s ease-in-out infinite;
    }

    .pt-womb-ovary-halo {
        fill: none;
        stroke: transparent;
        stroke-width: 1.2;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-womb-ovary-halo.pulse {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 88%, white 12%);
        transform: scale(1.45);
        opacity: 0.36;
        animation: ovaryHalo 2.4s ease-out infinite;
    }

    @keyframes ovaryPulse {
        0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 4px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 65%, transparent));
        }
        50% {
            transform: scale(1.1);
            filter: drop-shadow(0 0 9px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 98%, transparent));
        }
    }

    @keyframes ovaryHalo {
        0% { transform: scale(0.92); opacity: 0.62; }
        65%, 100% { transform: scale(2.05); opacity: 0; }
    }

    .pt-womb-seed-halo {
        fill: rgba(255, 224, 130, 0.22);
        transform-box: fill-box;
        transform-origin: center;
        animation: seedBreath 2.6s ease-in-out infinite;
    }

    .pt-womb-seed {
        stroke: rgba(255, 245, 210, 0.78);
        stroke-width: 0.8;
        filter: drop-shadow(0 0 5px rgba(255, 215, 110, 0.75));
    }

    @keyframes seedBreath {
        0%, 100% { transform: scale(0.95); opacity: 0.55; }
        50% { transform: scale(1.24); opacity: 0.92; }
    }

    .pt-womb-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-meniscus-top {
        fill: rgba(255, 255, 255, 0.78);
        stroke: rgba(255, 255, 255, 0.92);
        stroke-width: 0.6;
    }

    .pt-meniscus-glint {
        fill: none;
        stroke: rgba(255, 255, 255, 0.96);
        stroke-width: 1.3;
        stroke-linecap: round;
    }

    /* --- FEMALE: 3D Vaginal Canal, Cervical Torus & Penetration --- */
    .pt-vag-wall {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 58%, #f5c6da 42%);
        stroke-width: 1.35;
        stroke-linejoin: round;
    }

    .pt-vag-inner {
        stroke: rgba(10, 3, 9, 0.62);
        stroke-width: 1.1;
    }

    .pt-rugae-shadow {
        fill: none;
        stroke: rgba(14, 2, 12, 0.46);
        stroke-width: 2.1;
        stroke-linecap: round;
    }

    .pt-rugae-light {
        fill: none;
        stroke: rgba(255, 212, 232, 0.22);
        stroke-width: 1.1;
        stroke-linecap: round;
    }

    .pt-fornix {
        fill: none;
        stroke: rgba(12, 2, 10, 0.55);
        stroke-width: 2.2;
        stroke-linecap: round;
    }

    .pt-fornix-rim {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(255, 224, 238, 0.35));
        stroke-width: 1;
        stroke-linecap: round;
    }

    .pt-labia-cushion {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 52%, rgba(255, 200, 222, 0.45));
        stroke-width: 1;
    }

    .pt-canal-leak {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-canal-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: canalDrip 2.2s ease-in infinite;
    }

    @keyframes canalDrip {
        0% { transform: translateY(0) scale(0.85); opacity: 0; }
        18% { opacity: 0.95; transform: translateY(2px) scale(1); }
        78% { transform: translateY(14px) scale(0.96); opacity: 0.7; }
        100% { transform: translateY(18px) scale(0.8); opacity: 0; }
    }

    .pt-cervix-collar {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 62%, #ffd4e5 38%);
        stroke-width: 1.4;
        transition: stroke 600ms ease-out, filter 600ms ease-out;
    }

    .pt-cervix-os {
        fill: #0f040b;
        stroke: rgba(255, 255, 255, 0.28);
        stroke-width: 1.3;
        transition: r 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), stroke 600ms ease-out, filter 600ms ease-out;
    }

    .pt-cervix.os-sealed .pt-cervix-os { stroke: #9db8e8; }
    .pt-cervix.os-firm .pt-cervix-os { stroke: #b9c8e0; }
    .pt-cervix.os-soft .pt-cervix-os { stroke: #f0a7c8; }
    .pt-cervix.os-open .pt-cervix-os { stroke: #ff8fb8; }
    .pt-cervix.os-dilated .pt-cervix-os {
        stroke: #ff6fa5;
        filter: drop-shadow(0 0 4px rgba(255, 111, 165, 0.78));
    }
    .pt-cervix.os-kissed .pt-cervix-os {
        stroke: #ffd700;
        animation: osKissed 2s ease-in-out infinite;
    }
    .pt-cervix.os-split .pt-cervix-collar {
        stroke: #ff5263;
        filter: drop-shadow(0 0 4px rgba(255, 71, 87, 0.55));
    }
    .pt-cervix.os-split .pt-cervix-os {
        stroke: #ff4757;
        animation: osSplitThrob 1.6s ease-in-out infinite;
    }

    @keyframes osKissed {
        0%, 100% { filter: drop-shadow(0 0 3px rgba(255, 215, 0, 0.65)); }
        50% { filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.98)); }
    }

    @keyframes osSplitThrob {
        0%, 100% { filter: drop-shadow(0 0 4px rgba(255, 71, 87, 0.72)); }
        50% { filter: drop-shadow(0 0 9px rgba(255, 71, 87, 1)); }
    }

    .pt-cervix-tear {
        fill: none;
        stroke: #ff5263;
        stroke-width: 1.5;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.95;
        filter: drop-shadow(0 0 3px rgba(255, 71, 87, 0.7));
    }

    /* Sculpted 3D Penetrating Phallus */
    .pt-shaft-body {
        stroke: rgba(45, 18, 12, 0.42);
        stroke-width: 0.7;
    }

    .pt-shaft-vein {
        fill: none;
        stroke: rgba(155, 86, 72, 0.34);
        stroke-width: 1.05;
        stroke-linecap: round;
    }

    .pt-shaft-vein-gloss {
        fill: none;
        stroke: rgba(255, 232, 220, 0.28);
        stroke-width: 0.6;
        stroke-linecap: round;
    }

    .pt-shaft-sulcus {
        fill: none;
        stroke: rgba(74, 24, 24, 0.56);
        stroke-width: 2.1;
        stroke-linecap: round;
    }

    .pt-shaft-glans {
        stroke: rgba(92, 34, 38, 0.45);
        stroke-width: 0.75;
    }

    .pt-shaft-meatus {
        fill: none;
        stroke: rgba(82, 22, 34, 0.65);
        stroke-width: 1.05;
        stroke-linecap: round;
    }

    /* Cervix state chip (panel) */
    .pt-os-chip {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 750;
        letter-spacing: 0.45px;
        text-transform: uppercase;
        border: 1px solid transparent;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }

    .pt-os-chip.os-sealed { color: #a8c6ff; border-color: rgba(112,161,255,0.42); background: rgba(112,161,255,0.14); }
    .pt-os-chip.os-firm { color: #c3d2e8; border-color: rgba(150,170,200,0.38); background: rgba(150,170,200,0.12); }
    .pt-os-chip.os-soft { color: #f4b8d2; border-color: rgba(240,167,200,0.42); background: rgba(240,167,200,0.14); }
    .pt-os-chip.os-open { color: #ffa3c6; border-color: rgba(255,143,184,0.48); background: rgba(255,143,184,0.15); }
    .pt-os-chip.os-dilated { color: #ff8fb4; border-color: rgba(255,111,165,0.58); background: rgba(255,111,165,0.18); }
    .pt-os-chip.os-kissed { color: #ffe27a; border-color: rgba(255,215,0,0.58); background: rgba(255,215,0,0.16); }
    .pt-os-chip.os-split { color: #ff8a94; border-color: rgba(255,71,87,0.68); background: rgba(255,71,87,0.20); animation: osSplitThrob 1.6s ease-in-out infinite; }
    .pt-os-chip.os-unknown { color: var(--pt-txt-dim); border-color: rgba(255,255,255,0.18); background: rgba(255,255,255,0.06); }

    /* Depth meter: 0-130 scale, dashed marker = the cervix (100 point) */
    .pt-depth-meter { position: relative; }
    .pt-depth-fill { background: linear-gradient(90deg, #f2be9d, #ff6d9a) !important; }
    .pt-depth-marker {
        position: absolute;
        top: -2px;
        bottom: -2px;
        left: 76.9%;
        width: 0;
        border-left: 1px dashed rgba(255, 255, 255, 0.72);
        pointer-events: none;
    }

    /* Recessed 3D Glass Meters */
    .pt-womb-meter,
    .pt-metric-bar,
    .pt-anal-meter,
    .pt-bladder-meter {
        height: 8px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(6, 5, 13, 0.62);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.58);
    }

    .pt-womb-meter-fill,
    .pt-metric-fill,
    .pt-anal-meter-fill,
    .pt-bladder-meter-fill {
        height: 100%;
        width: 0%;
        border-radius: inherit;
        position: relative;
        transition: width 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }

    .pt-womb-meter-fill { background: linear-gradient(90deg, #f6d365, #ff7aa2); }
    .pt-metric-fill { background: linear-gradient(90deg, #fff6d0, #ffd464); }
    .pt-fertility-fill { background: linear-gradient(90deg, #6ba4ff, #ffd700); }
    .pt-anal-meter-fill { background: linear-gradient(90deg, #8b2be2, #ec4899); }
    .pt-bladder-meter-fill { background: linear-gradient(90deg, #fff3c4, #f5a623); }

    /* --- FEMALE: 3D Breasts, Torso, Ducts & Lactation Vessel --- */
    .pt-breast-vessel {
        width: 156px;
        height: 174px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-breast-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.52));
    }

    .pt-torso-silhouette {
        fill: rgba(255, 214, 228, 0.035);
        stroke: rgba(255, 214, 228, 0.14);
        stroke-width: 1.05;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-torso-clavicle {
        fill: none;
        stroke: rgba(255, 232, 240, 0.20);
        stroke-width: 1.15;
        stroke-linecap: round;
    }

    .pt-torso-clavicle-shadow {
        fill: none;
        stroke: rgba(12, 4, 14, 0.36);
        stroke-width: 2;
        stroke-linecap: round;
    }

    .pt-breast-outline {
        fill: none;
        stroke: color-mix(in srgb, #ff84ac 68%, white 32%);
        stroke-width: 2.1;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.94;
        transition: stroke 600ms ease-out, filter 600ms ease-out;
    }

    .pt-breast-outline.lactating {
        stroke: color-mix(in srgb, #ffd86b 45%, #ff9ab8 55%);
        filter: drop-shadow(0 0 5px rgba(255, 216, 107, 0.62));
    }

    .pt-breast-duct {
        fill: none;
        stroke: rgba(255, 214, 230, 0.20);
        stroke-width: 1.1;
        stroke-linecap: round;
        transition: stroke 500ms ease-out, opacity 500ms ease-out;
    }

    .pt-breast-duct.active {
        stroke: rgba(255, 246, 206, 0.44);
    }

    .pt-breast-cleavage {
        fill: none;
        stroke: rgba(20, 4, 14, 0.58);
        stroke-width: 2.2;
        stroke-linecap: round;
        opacity: 0.65;
    }

    .pt-breast-fold {
        fill: none;
        stroke: rgba(10, 2, 10, 0.56);
        stroke-width: 2.6;
        stroke-linecap: round;
        opacity: 0.72;
    }

    .pt-breast-specular {
        fill: none;
        stroke: rgba(255, 250, 252, 0.34);
        stroke-width: 3.4;
        stroke-linecap: round;
        pointer-events: none;
    }

    .pt-breast-gloss {
        pointer-events: none;
    }

    .pt-cup-tag {
        display: inline-flex;
        align-items: center;
        margin-left: 6px;
        padding: 1px 7px;
        border-radius: 999px;
        background: color-mix(in srgb, #ff7aa2 20%, var(--pt-bg-deep) 80%);
        border: 1px solid color-mix(in srgb, #ff7aa2 42%, var(--pt-border) 58%);
        color: color-mix(in srgb, #ffbdd0 84%, white 16%);
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        letter-spacing: 0.6px;
        line-height: 1.45;
        text-transform: none;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.16);
    }

    .pt-areola {
        opacity: 0.92;
        transition: opacity 400ms ease-out;
    }

    .pt-nipple {
        stroke: rgba(96, 18, 44, 0.42);
        stroke-width: 0.55;
        transform-box: fill-box;
        transform-origin: center;
        transition: filter 400ms ease-out;
    }

    .pt-nipple.engorged {
        filter: drop-shadow(0 0 4px rgba(255, 56, 112, 0.85));
        animation: nippleEngorged 2.4s ease-in-out infinite;
    }

    @keyframes nippleEngorged {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.18); }
    }

    .pt-milk-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-milk-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: milkDrip 2.4s ease-in infinite;
    }

    @keyframes milkDrip {
        0% { transform: translateY(0) scale(0.75); opacity: 0; }
        20% { transform: translateY(1px) scale(1); opacity: 0.95; }
        82% { transform: translateY(10px) scale(0.95); opacity: 0.65; }
        100% { transform: translateY(13px) scale(0.7); opacity: 0; }
    }

    /* --- MALE: 3D Anal & Prostate Vessel --- */
    .pt-anal-vessel {
        width: 156px;
        height: 190px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-anal-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.55));
    }

    .pt-anal-wall {
        stroke: color-mix(in srgb, #e879f9 64%, #ffe6ff 36%);
        stroke-width: 1.4;
        stroke-linejoin: round;
    }

    .pt-anal-inner {
        stroke: rgba(14, 2, 22, 0.68);
        stroke-width: 1.2;
    }

    .pt-anal-sphincter-cushion {
        stroke: color-mix(in srgb, #e879f9 55%, rgba(255, 224, 255, 0.35));
        stroke-width: 1.1;
    }

    .pt-prostate {
        stroke: color-mix(in srgb, #f472b6 76%, #ffe4f2 24%);
        stroke-width: 1.25;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-prostate.glow {
        filter: drop-shadow(0 0 6px rgba(244, 114, 182, 0.85));
        animation: prostatePulse 1.5s ease-in-out infinite;
    }

    .pt-prostate-wave {
        fill: none;
        stroke: rgba(244, 114, 182, 0.65);
        stroke-width: 1.3;
        transform-box: fill-box;
        transform-origin: center;
        animation: prostateWave 1.8s ease-out infinite;
    }

    @keyframes prostatePulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.09); }
    }

    @keyframes prostateWave {
        0% { transform: scale(0.85); opacity: 0.78; }
        100% { transform: scale(1.75); opacity: 0; }
    }

    .pt-anal-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    /* --- ALL: 3D Bladder, Kidneys, Ureters & Sphincter Vessel --- */
    .pt-bladder-vessel {
        width: 156px;
        height: 204px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-bladder-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.55));
    }

    .pt-bladder-kidney {
        stroke: color-mix(in srgb, #ffd86b 58%, #fff1c9 42%);
        stroke-width: 1.25;
        stroke-linejoin: round;
    }

    .pt-bladder-ureter-wall {
        fill: none;
        stroke: rgba(112, 82, 24, 0.78);
        stroke-width: 4.2;
        stroke-linecap: round;
    }

    .pt-bladder-ureter-core {
        fill: none;
        stroke: rgba(255, 218, 120, 0.56);
        stroke-width: 1.9;
        stroke-linecap: round;
    }

    .pt-bladder-ureter-gloss {
        fill: none;
        stroke: rgba(255, 250, 224, 0.45);
        stroke-width: 0.7;
        stroke-linecap: round;
    }

    .pt-bladder-wall {
        stroke: color-mix(in srgb, #ffd86b 68%, #fff5d4 32%);
        stroke-width: 1.5;
        stroke-linejoin: round;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-bladder-wall.straining {
        filter: drop-shadow(0 0 6px rgba(255, 198, 66, 0.55));
        animation: bladderStrain 1.15s ease-in-out infinite;
    }

    .pt-bladder-strain-ring {
        fill: none;
        stroke: rgba(255, 206, 78, 0.55);
        stroke-width: 1.2;
        transform-box: fill-box;
        transform-origin: center;
        animation: bladderStrainRing 1.4s ease-out infinite;
    }

    @keyframes bladderStrain {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.032); }
    }

    @keyframes bladderStrainRing {
        0% { transform: scale(0.98); opacity: 0.65; }
        100% { transform: scale(1.16); opacity: 0; }
    }

    .pt-bladder-inner {
        stroke: rgba(20, 14, 4, 0.68);
        stroke-width: 1.2;
    }

    .pt-bladder-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-bladder-sphincter {
        stroke: color-mix(in srgb, #ffd86b 62%, #fff0bd 38%);
        stroke-width: 1.25;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-bladder-sphincter.straining {
        filter: drop-shadow(0 0 4px rgba(255, 184, 52, 0.8));
        animation: sphincterHold 0.85s ease-in-out infinite;
    }

    @keyframes sphincterHold {
        0%, 100% { transform: scaleX(1); }
        50% { transform: scaleX(0.88); }
    }

    .pt-bladder-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: bladderDrip 1.6s ease-in infinite;
    }

    @keyframes bladderDrip {
        0% { transform: translateY(0) scale(0.8); opacity: 0; }
        18% { transform: translateY(1px) scale(1); opacity: 0.95; }
        100% { transform: translateY(11px) scale(0.85); opacity: 0; }
    }

    /* --- MALE: 3D Erect Phallus, Scrotum, Testes & Vas Deferens --- */
    .pt-male-visuals {
        width: 156px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
    }

    .pt-penis-container {
        position: relative;
        width: 144px;
        height: 184px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-penis-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.56));
    }

    .pt-scrotum-sac {
        stroke: rgba(235, 220, 240, 0.34);
        stroke-width: 1.35;
        stroke-linejoin: round;
    }

    .pt-testicle-wall {
        stroke: rgba(255, 255, 255, 0.44);
        stroke-width: 1.25;
    }

    .pt-epididymis {
        fill: none;
        stroke: rgba(226, 200, 224, 0.45);
        stroke-width: 2.6;
        stroke-linecap: round;
    }

    .pt-vas-deferens {
        fill: none;
        stroke: rgba(235, 225, 255, 0.32);
        stroke-width: 1.3;
        stroke-linecap: round;
    }

    .pt-penis-shaft-body {
        stroke: rgba(255, 240, 245, 0.36);
        stroke-width: 1.2;
        stroke-linejoin: round;
    }

    .pt-penis-glans-body {
        stroke: rgba(255, 226, 238, 0.45);
        stroke-width: 1.25;
        stroke-linejoin: round;
    }

    .pt-penis-urethra {
        fill: none;
        stroke: rgba(255, 255, 255, 0.22);
        stroke-width: 1.6;
        stroke-linecap: round;
        stroke-dasharray: 2 3;
    }

    .pt-penis-precum {
        fill: rgba(255, 255, 255, 0.88);
        filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.7));
        transform-box: fill-box;
        transform-origin: center;
        animation: precumShimmer 2.8s ease-in-out infinite;
    }

    @keyframes precumShimmer {
        0%, 100% { transform: scale(0.92); opacity: 0.72; }
        50% { transform: scale(1.18); opacity: 1; }
    }

    .pt-semen-fill {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-male-visuals.pt-futa-accent .pt-scrotum-sac,
    .pt-male-visuals.pt-futa-accent .pt-testicle-wall,
    .pt-male-visuals.pt-futa-accent .pt-penis-shaft-body,
    .pt-male-visuals.pt-futa-accent .pt-penis-glans-body {
        stroke: rgba(255, 146, 184, 0.56);
    }

    .pt-male-visuals.pt-futa-accent .pt-vas-deferens,
    .pt-male-visuals.pt-futa-accent .pt-epididymis {
        stroke: rgba(255, 166, 200, 0.46);
    }

    .pt-male-visuals.pt-futa-accent .pt-cooldown-fill {
        background: linear-gradient(90deg, #ff7aa2, #ffd86b);
        box-shadow: 0 0 8px rgba(255, 122, 162, 0.36);
    }

    .pt-male-footer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 6px;
    }

    .pt-semen-chip {
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 800;
        color: #fff;
        letter-spacing: 0.3px;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        line-height: 1.4;
    }

    .pt-cooldown-track {
        flex: 1;
        max-width: 78px;
        height: 5px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(6, 5, 13, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
    }

    .pt-cooldown-fill {
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--pt-des), #ffa3b5);
        box-shadow: 0 0 8px rgba(255, 92, 138, 0.35);
        transition: width 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    /* Bio Text */
    .pt-bio-panel {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
    }

    .pt-bio-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .pt-bio-title-row h4 {
        margin: 0;
        font-size: calc(11px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--pt-txt);
    }

    .pt-bio-grid {
        display: grid;
        gap: 6px;
    }

    .pt-bio-row {
        display: grid;
        grid-template-columns: minmax(72px, auto) 1fr;
        align-items: center;
        gap: 8px;
        min-height: 20px;
    }

    .pt-bio-key {
        color: var(--pt-txt-dim);
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        letter-spacing: 0.75px;
        text-transform: uppercase;
    }

    .pt-bio-value {
        color: var(--pt-txt);
        font-size: calc(11.5px * var(--pt-scale));
        font-weight: 650;
        min-width: 0;
    }

    .pt-risk-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.65px;
        align-self: flex-start;
        line-height: 1;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
    }

    .risk-low { background: rgba(112, 161, 255, 0.14); color: #9ac3ff; border: 1px solid rgba(112, 161, 255, 0.28); }
    .risk-med { background: rgba(165, 94, 234, 0.16); color: #d4afff; border: 1px solid rgba(165, 94, 234, 0.30); }
    .risk-high { background: rgba(255, 215, 0, 0.16); color: #ffe566; border: 1px solid rgba(255, 215, 0, 0.36); }
    .risk-preg { background: rgba(246, 211, 101, 0.16); color: #fce186; border: 1px solid rgba(246, 211, 101, 0.32); }
    .risk-unknown { background: rgba(136, 153, 170, 0.12); color: #aab6c4; border: 1px solid rgba(136, 153, 170, 0.22); }

    @media (max-width: 440px) {
        .pulse-tabbed-root { border-radius: calc(var(--pt-radius) - 6px); }
        .pt-bio-zone { grid-template-columns: 1fr; }
        .pt-stage { justify-self: center; }
    }

    /* =========================================
       STATS GRID
       ========================================= */
    .pt-stats-grid {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 14px;
        padding: 12px 14px;
        border-radius: var(--pt-radius-sm);
        background: color-mix(in srgb, var(--pt-surface) 88%, transparent);
        border: 1px solid var(--pt-border);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    }

    .pt-stat-row {
        display: grid;
        grid-template-columns: 30px 1fr 38px;
        align-items: center;
        gap: 10px;
        position: relative;
    }

    .pt-stat-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 32% 28%, rgba(255,255,255,0.12), rgba(8, 6, 18, 0.65));
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 3px 8px rgba(0, 0, 0, 0.32);
        position: relative;
    }

    .pt-stat-icon svg { width: 14px; height: 14px; display: block; }

    .pt-orbit-ring {
        position: absolute;
        top: -3px;
        left: -3px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 2px solid transparent;
        opacity: 0;
        pointer-events: none;
        animation: ptOrbitSpin 2.5s ease-out forwards;
    }

    @keyframes ptOrbitSpin {
        0% { transform: rotate(0deg) scale(1); opacity: 0.85; }
        60% { transform: rotate(220deg) scale(1.1); opacity: 0.6; }
        100% { transform: rotate(360deg) scale(1); opacity: 0; }
    }

    .orbit-pos { border-color: #2ecc71; }
    .orbit-neg { border-color: #e74c3c; }

    .pt-track-bg {
        height: 7px;
        background: rgba(6, 5, 13, 0.62);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 999px;
        position: relative;
        overflow: hidden;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.55);
    }

    .pt-track-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 360ms cubic-bezier(0.2, 0.8, 0.2, 1);
        position: relative;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }

    .pt-track-fill::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 14px;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.42));
        opacity: 0.85;
        border-radius: 999px;
    }

    .fill-aff { background: linear-gradient(90deg, var(--pt-aff), #ffb7d5); }
    .fill-des { background: linear-gradient(90deg, var(--pt-des), #ff99aa); }
    .fill-tru { background: linear-gradient(90deg, var(--pt-tru), #7efcf6); }
    .fill-con { background: linear-gradient(90deg, var(--pt-con), #b4c4d4); }

    .pt-track-fill.fill-neg {
        margin-left: auto;
        background: linear-gradient(90deg, #ff9d8f, #e74c3c);
    }

    .pt-track-fill.fill-neg::after {
        right: auto;
        left: 0;
        background: linear-gradient(90deg, rgba(255,255,255,0.4), transparent);
    }

    .pt-stat-val {
        font-size: calc(11.5px * var(--pt-scale));
        font-weight: 750;
        text-align: right;
        position: relative;
        font-variant-numeric: tabular-nums;
    }

    .pt-change-bubble {
        position: absolute;
        top: -12px;
        right: 0;
        font-size: calc(8.5px * var(--pt-scale));
        padding: 2px 4px;
        border-radius: 5px;
        white-space: nowrap;
        opacity: 0;
        animation: bubblePop 2s forwards;
        font-weight: 800;
    }

    @keyframes bubblePop {
        0% { transform: translateY(4px) scale(0.5); opacity: 0; }
        15% { transform: translateY(0) scale(1.1); opacity: 1; }
        25% { transform: translateY(-2px) scale(1); opacity: 1; }
        80% { transform: translateY(-8px); opacity: 0.9; }
        100% { transform: translateY(-14px); opacity: 0; }
    }

    .ch-pos { background: rgba(46, 204, 113, 0.92); color: #fff; }
    .ch-neg { background: rgba(231, 76, 60, 0.92); color: #fff; }

    /* =========================================
       STATUS PILLS
       ========================================= */
    .pt-pill-row {
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
    }

    .pt-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 10px;
        border-radius: 999px;
        font-size: calc(10px * var(--pt-scale));
        font-weight: 750;
        text-transform: uppercase;
        letter-spacing: 0.55px;
        border: 1px solid var(--pt-border);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10);
    }

    .pill-preg { background: rgba(246, 211, 101, 0.14); color: var(--cy-preg); border-color: rgba(246, 211, 101, 0.3); }
    .pill-ovu { background: rgba(255, 215, 0, 0.14); color: var(--cy-ovu); border-color: rgba(255, 215, 0, 0.3); }
    .pill-men { background: rgba(255, 71, 87, 0.14); color: var(--cy-men); border-color: rgba(255, 71, 87, 0.3); }
    .pill-rut { background: rgba(217, 70, 239, 0.14); color: var(--cy-rut); border-color: rgba(217, 70, 239, 0.32); }
    .pill-react-app { background: var(--bg-approved); color: var(--st-app); }
    .pill-react-neu { background: var(--bg-neutral); color: var(--st-neu); }
    .pill-react-dis { background: var(--bg-disapproved); color: var(--st-dis); }
    .pt-empty-pill { background: color-mix(in srgb, var(--pt-bg-deep) 78%, transparent); border: 1px dashed color-mix(in srgb, var(--pt-border) 75%, transparent); color: color-mix(in srgb, var(--pt-txt-dim) 45%, transparent); }

    .pulse-tabbed-root svg { display: block; }
    .icon-12 { width: 12px; height: 12px; }

    /* =========================================
       ROOT COLLAPSE BAR
       ========================================= */
    .pt-root-toggle,
    .pt-motion-toggle,
    .pt-xray-toggle {
        position: absolute;
        opacity: 0;
        pointer-events: none;
        width: 0;
        height: 0;
    }

    .pt-root-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 16px;
        user-select: none;
        position: relative;
        border-bottom: 1px solid transparent;
        transition: border-color var(--pt-transition-fast), background var(--pt-transition-fast);
    }

    .pt-root-hit {
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
        cursor: pointer;
        padding: 2px 0;
    }

    .pt-root-controls {
        display: flex;
        align-items: center;
        gap: 6px;
        z-index: 2;
        flex-shrink: 0;
    }

    .pt-mode-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 750;
        text-transform: uppercase;
        letter-spacing: 0.65px;
        color: var(--pt-txt-dim);
        background: color-mix(in srgb, var(--pt-bg-deep) 78%, transparent);
        border: 1px solid var(--pt-border);
        cursor: pointer;
        transition: background var(--pt-transition-fast), border-color var(--pt-transition-fast), color var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-mode-chip:hover {
        border-color: var(--pt-border-hover);
        color: var(--pt-txt);
    }

    .pt-mode-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.28);
        transition: background var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-motion-toggle:checked ~ .pt-root-bar .pt-mode-live {
        color: #7ef2b8;
        border-color: rgba(74, 222, 128, 0.36);
        background: rgba(74, 222, 128, 0.10);
    }

    .pt-motion-toggle:checked ~ .pt-root-bar .pt-mode-live .pt-mode-dot {
        background: #4ade80;
        box-shadow: 0 0 7px rgba(74, 222, 128, 0.85);
        animation: ptLiveDot 1.8s ease-in-out infinite;
    }

    @keyframes ptLiveDot {
        0%, 100% { transform: scale(1); opacity: 0.9; }
        50% { transform: scale(1.25); opacity: 1; }
    }

    .pt-xray-toggle:checked ~ .pt-root-bar .pt-mode-xray {
        color: #7ee8ff;
        border-color: rgba(56, 189, 248, 0.46);
        background: rgba(56, 189, 248, 0.14);
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.22);
    }

    .pt-root-bar::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 8%;
        width: 84%;
        height: 1px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--pt-accent) 40%, transparent), transparent);
        opacity: 0.45;
    }

    .pt-root-toggle:checked ~ .pt-root-bar {
        border-bottom-color: rgba(255, 255, 255, 0.06);
    }

    .pt-root-summary {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(12px * var(--pt-scale));
        font-weight: 600;
        color: var(--pt-txt-dim);
        text-transform: uppercase;
        letter-spacing: 0.7px;
        z-index: 1;
    }

    .pt-root-summary .pt-accent-text {
        color: var(--pt-accent);
        font-weight: 800;
    }

    .pt-root-chevron {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 4px;
        cursor: pointer;
        opacity: 0.54;
        transition: transform var(--pt-transition), opacity var(--pt-transition-fast);
        z-index: 1;
    }

    .pt-root-chevron:hover { opacity: 1; }

    .pt-root-toggle:checked ~ .pt-root-bar .pt-root-chevron {
        transform: rotate(180deg);
        opacity: 1;
    }
    .pt-root-body {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        max-height: 0;
        overflow: hidden;
        transition: max-height 280ms ease;
    }

    .pt-root-toggle:checked ~ .pt-root-body {
        max-height: 3600px;
    }

    .pt-root-inner {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        opacity: 0;
        transform: translate3d(0, -10px, 0);
        transition: opacity 180ms ease, transform 180ms ease;
    }

    .pt-root-toggle:checked ~ .pt-root-body .pt-root-inner {
        opacity: 1;
        transform: translate3d(0, 0, 0);
        transition-delay: 0.1s;
    }

    /* Subtle page meta line */
    .pt-page-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        font-size: calc(10px * var(--pt-scale));
        color: var(--pt-txt-dim);
        text-transform: uppercase;
        letter-spacing: 0.8px;
        font-weight: 700;
    }

    .pt-page-meta .pt-dot-sep {
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.22);
    }

    /* =========================================
       LIVING PHYSIOLOGY, X-RAY & TACTILE ENGINE
       ========================================= */

    /* Zero wasted GPU when collapsed, paused, or reduced-motion */
    .pt-root-toggle:not(:checked) ~ .pt-root-body *,
    .pt-motion-toggle:not(:checked) ~ .pt-root-body * {
        animation-play-state: paused !important;
    }

    @media (prefers-reduced-motion: reduce) {
        .pulse-tabbed-root * {
            animation-play-state: paused !important;
        }
    }

    /* Interactive hit affordances & floating anatomical HUD */
    .pt-bio-zone [data-pt-action] {
        cursor: pointer;
    }

    .pt-part-hud {
        position: absolute;
        top: 8px;
        left: 10px;
        max-width: calc(100% - 20px);
        padding: 3px 8px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 700;
        letter-spacing: 0.35px;
        color: #f8f5ff;
        background: rgba(11, 9, 20, 0.90);
        border: 1px solid color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 45%, rgba(255, 255, 255, 0.16));
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
        pointer-events: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        opacity: 0;
        transform: translateY(-3px) scale(0.97);
        transition: opacity 150ms ease, transform 150ms ease, border-color 150ms ease;
        z-index: 8;
    }

    .pt-part-hud::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: calc(var(--hud-tension, 0) * 100%);
        background: linear-gradient(90deg, color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 60%, #ffffff), var(--zone-tint, var(--pt-accent)));
        box-shadow: 0 0 8px var(--zone-tint, var(--pt-accent));
        opacity: 0;
        transition: opacity 120ms ease;
    }

    .pt-part-hud.is-dragging-hud::after {
        opacity: 1;
    }

    .pt-part-hud.is-visible {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

    .pt-part-hud.is-reflex {
        border-color: var(--zone-tint, var(--pt-accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 45%, transparent), 0 6px 16px rgba(0, 0, 0, 0.5);
    }

    /* Localized Bio-Lens Hover Lift & Active Tension Stage Glow */
    .pt-bio-zone svg {
        transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), filter 260ms ease;
    }

    .pt-bio-zone:hover svg,
    .pt-bio-zone.has-grabbed-part svg {
        transform: scale(1.028);
    }

    .pt-bio-zone.has-grabbed-part {
        border-color: color-mix(in srgb, var(--zone-tint, var(--pt-accent)) calc(30% + var(--zone-tension, 0) * 46%), var(--pt-border-hover));
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 0 calc(10px + var(--zone-tension, 0) * 18px) color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 28%, transparent),
            0 14px 30px rgba(0, 0, 0, 0.32);
    }

    .pt-bio-zone:hover .pt-breast-duct,
    .pt-bio-zone:hover .pt-penis-urethra,
    .pt-bio-zone:hover .pt-vas-deferens,
    .pt-bio-zone:hover .pt-womb-endometrium-bevel {
        opacity: 0.95;
    }

    /* Press-and-hold tactile squeeze on non-jiggle background clicks */
    .pt-bio-zone:not(.has-grabbed-part):active svg {
        transform: scale(0.994);
    }

    /* Global X-Ray Cutaway Mode */
    .pt-xray-toggle:checked ~ .pt-root-body .pt-bio-zone {
        border-color: rgba(56, 189, 248, 0.28);
        box-shadow: inset 0 1px 0 rgba(125, 211, 252, 0.16), 0 10px 26px rgba(0, 0, 0, 0.34);
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-womb-wall,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-vag-wall,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-anal-wall,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-bladder-wall,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-scrotum-sac,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-penis-shaft-body,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-penis-glans-body,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-breast-vol-layer {
        opacity: 0.34;
        stroke: rgba(125, 211, 252, 0.72);
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-breast-duct,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-penis-urethra,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-vas-deferens,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-epididymis,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-rugae-light,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-womb-endometrium-bevel,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-bladder-ureter-core {
        stroke: #7ee8ff;
        opacity: 1;
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-xray-layer {
        opacity: 0.92;
    }

    .pt-xray-layer {
        opacity: 0;
        transition: opacity 240ms ease;
        pointer-events: none;
    }

    /* --- Cycle Chronometer Interactive Rotary Scrub & 3D Gimbal Spring --- */
    .pt-fertility-ring {
        cursor: grab;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
        transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
    }

    .pt-fertility-ring.is-scrubbing {
        animation: none !important;
        transform: perspective(420px) rotateX(var(--ring-rx, 0deg)) rotateY(var(--ring-ry, 0deg)) scale(1.028);
    }

    .pt-fertility-ring.is-grabbed {
        cursor: grabbing;
        transform: perspective(420px) rotateX(var(--ring-rx, 0deg)) rotateY(var(--ring-ry, 0deg)) scale(1.042);
        box-shadow:
            0 16px 30px rgba(0, 0, 0, 0.62),
            0 0 24px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 34%, transparent),
            inset 0 1.5px 1px rgba(255, 255, 255, 0.42),
            inset 0 -2px 4px rgba(0, 0, 0, 0.65);
    }

    .pt-zone-cycle.pt-fx-ring-snap .pt-fertility-ring {
        animation: ptRingSnapWobble 580ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    @keyframes ptRingSnapWobble {
        0% { transform: scale(1.04) rotate(2.6deg); }
        38% { transform: scale(0.985) rotate(-1.8deg); }
        72% { transform: scale(1.012) rotate(0.7deg); }
        100% { transform: scale(1) rotate(0deg); }
    }

    .pt-scrub-marker {
        position: absolute;
        inset: -3px;
        transform: rotate(var(--scrub-deg, 0deg));
        opacity: 0;
        pointer-events: none;
        z-index: 6;
        transition: opacity 140ms ease;
    }

    .pt-scrub-marker::after {
        content: '';
        position: absolute;
        top: -2px;
        left: 50%;
        transform: translateX(-50%);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #7ee8ff;
        border: 1.5px solid #ffffff;
        box-shadow: 0 0 10px rgba(126, 232, 255, 0.95);
    }

    .pt-fertility-ring.is-scrubbing .pt-scrub-marker {
        opacity: 1;
    }

    .pt-zone-cycle.is-ovulating .pt-fertility-ring {
        animation: ptOvuRingPulse var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptOvuRingPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.022); }
    }
    /* --- Haptic Click Ripple Ring --- */
    .pt-haptic-ring {
        fill: none;
        stroke: var(--zone-tint, #ff8fb8);
        stroke-width: 1.5;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
        pointer-events: none;
    }

    .pt-fx-clench .pt-haptic-ring-canal,
    .pt-fx-cervix .pt-haptic-ring-cervix,
    .pt-fx-ovary .pt-haptic-ring-ovary,
    .pt-fx-letdown .pt-haptic-ring-breast,
    .pt-fx-oxytocin .pt-haptic-ring-oxytocin,
    .pt-fx-prostate .pt-haptic-ring-prostate,
    .pt-fx-twitch .pt-haptic-ring-male,
    .pt-fx-strain .pt-haptic-ring-bladder {
        animation: ptHapticBurst 720ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptHapticBurst {
        0% { transform: scale(0.45); opacity: 0.92; }
        100% { transform: scale(2.15); opacity: 0; }
    }

    /* Cross-organ coupled border highlight flash */
    .pt-fx-oxytocin,
    .pt-fx-prostate,
    .pt-fx-twitch,
    .pt-fx-clench,
    .pt-fx-cervix,
    .pt-fx-letdown,
    .pt-fx-ovary,
    .pt-fx-strain {
        border-color: color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 62%, rgba(255, 255, 255, 0.25)) !important;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 0 20px color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 26%, transparent),
            0 12px 28px rgba(0, 0, 0, 0.30) !important;
    }

    /* --- WOMB & VAGINAL CANAL: Ovulation, Mucus, Peristaltic Clench & Breach --- */
    .pt-ovum-trail {
        fill: none;
        stroke: #ffe58f;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-dasharray: 3.5 42;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-womb.is-ovulating .pt-ovum-trail,
    .pt-zone-womb.evt-conceived-now .pt-ovum-trail,
    .pt-zone-womb.pt-fx-ovary .pt-ovum-trail {
        opacity: 0.92;
        animation: ptOvumGlide 3.4s linear infinite;
    }

    .pt-zone-womb.evt-conceived-now .pt-ovum-trail {
        stroke: #ffd700;
        stroke-width: 2.8;
        animation: ptOvumGlide 1.6s cubic-bezier(0.25, 0.8, 0.25, 1) 2;
    }

    @keyframes ptOvumGlide {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: -45.5; }
    }

    .pt-zone-womb.is-ovulating .pt-womb-fimbria,
    .pt-zone-womb.pt-fx-ovary .pt-womb-fimbria {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptFimbriaSway var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptFimbriaSway {
        0%, 100% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(3.2deg) scale(1.04); }
    }

    /* Fertile Cervical Mucus descending through the vaginal canal */
    .pt-fertile-mucus {
        fill: none;
        stroke: rgba(255, 240, 248, 0.62);
        stroke-width: 1.5;
        stroke-linecap: round;
        stroke-dasharray: 8 14;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-womb.is-fertile .pt-fertile-mucus,
    .pt-zone-womb.is-ovulating .pt-fertile-mucus {
        opacity: 0.78;
        animation: ptMucusFlow 2.6s linear infinite;
    }

    @keyframes ptMucusFlow {
        0% { stroke-dashoffset: 22; }
        100% { stroke-dashoffset: 0; }
    }

    /* Warm capillary arousal flush inside canal when fertile/penetrated */
    .pt-canal-flush {
        opacity: 0;
        pointer-events: none;
        transition: opacity 320ms ease;
    }

    .pt-zone-womb.is-fertile .pt-canal-flush,
    .pt-zone-womb.is-penetrated .pt-canal-flush {
        opacity: 0.55;
        animation: ptFlushBreathe var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptFlushBreathe {
        0%, 100% { opacity: 0.28; }
        50% { opacity: 0.68; }
    }

    /* Staggered Peristaltic Vaginal Rugae Clench Wave (bottom -> top) */
    .pt-ruga-band {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-ruga-5 { --band-delay: 0s; }
    .pt-ruga-4 { --band-delay: 0.11s; }
    .pt-ruga-3 { --band-delay: 0.22s; }
    .pt-ruga-2 { --band-delay: 0.33s; }
    .pt-ruga-1 { --band-delay: 0.44s; }

    .pt-zone-womb.is-penetrated .pt-ruga-band {
        animation: ptPeristalticClench var(--pt-clench-rate, 1.5s) ease-in-out var(--band-delay, 0s) infinite;
    }

    .pt-zone-womb.is-penetrated.evt-thrust-in .pt-ruga-band {
        animation:
            ptPeristalticReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1,
            ptPeristalticClench var(--pt-clench-rate, 1.5s) ease-in-out calc(0.64s + var(--band-delay, 0s)) infinite;
    }

    .pt-bio-zone.pt-zone-womb.pt-fx-clench .pt-ruga-band,
    .pt-bio-zone.pt-zone-womb.pt-fx-oxytocin .pt-ruga-band {
        animation: ptPeristalticReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1;
    }
    @keyframes ptPeristalticClench {
        0%, 100% { transform: scaleX(1) scaleY(1); }
        42% { transform: scaleX(var(--pt-clench-x, 0.90)) scaleY(1.06); }
        72% { transform: scaleX(1.02) scaleY(0.98); }
    }

    @keyframes ptPeristalticReflex {
        0% { transform: scaleX(1) scaleY(1); }
        36% { transform: scaleX(0.84) scaleY(1.12); }
        70% { transform: scaleX(1.03) scaleY(0.97); }
        100% { transform: scaleX(1) scaleY(1); }
    }

    /* Labial cushions hug shaft when penetrated & squeeze on clench */
    .pt-labia-left, .pt-labia-right {
        transform-box: fill-box;
        transform-origin: center;
        transition: transform 240ms ease;
    }

    .pt-zone-womb.is-penetrated .pt-labia-left {
        animation: ptLabiaLeftFlex var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-womb.is-penetrated .pt-labia-right {
        animation: ptLabiaRightFlex var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-womb.pt-fx-clench .pt-labia-left {
        animation: ptLabiaLeftFlex 520ms ease-in-out 1;
    }
    .pt-zone-womb.pt-fx-clench .pt-labia-right {
        animation: ptLabiaRightFlex 520ms ease-in-out 1;
    }

    @keyframes ptLabiaLeftFlex {
        0%, 100% { transform: translateX(-1px) scale(1); }
        45% { transform: translateX(0.8px) scale(0.96); }
    }
    @keyframes ptLabiaRightFlex {
        0%, 100% { transform: translateX(1px) scale(1); }
        45% { transform: translateX(-0.8px) scale(0.96); }
    }

    /* Cervical Breathing, Kissed/Breach Clamp & Click Spasm */
    .pt-cervix {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-ovulating .pt-cervix-os,
    .pt-zone-womb.is-fertile .pt-cervix-os {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptOsBreathe var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptOsBreathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.16); }
    }

    .pt-zone-womb.is-cervix-kissed .pt-cervix,
    .pt-zone-womb.is-breaching .pt-cervix {
        animation: ptCervixClamp var(--pt-clench-rate, 1.4s) ease-in-out infinite;
    }

    .pt-zone-womb.pt-fx-cervix .pt-cervix,
    .pt-zone-womb.pt-fx-oxytocin .pt-cervix {
        animation: ptCervixSpasm 720ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    @keyframes ptCervixClamp {
        0%, 100% { transform: scale(1); }
        45% { transform: scaleX(1.06) scaleY(0.93); }
        72% { transform: scaleX(0.97) scaleY(1.04); }
    }

    @keyframes ptCervixSpasm {
        0% { transform: scale(1); }
        28% { transform: scaleX(0.90) scaleY(1.12); }
        58% { transform: scaleX(1.08) scaleY(0.92); }
        100% { transform: scale(1); }
    }

    /* Penetrating Phallus Micro-Bob, Vein Pulse & Turn-Delta Thrust-In */
    .pt-vag-shaft-motion,
    .pt-anal-shaft-motion {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-penetrated .pt-vag-shaft-motion,
    .pt-zone-anal.is-penetrated .pt-anal-shaft-motion {
        animation: ptShaftMicroBob var(--pt-clench-rate, 1.6s) ease-in-out infinite;
    }

    .pt-zone-womb.evt-thrust-in .pt-vag-shaft-motion,
    .pt-zone-anal.evt-thrust-in .pt-anal-shaft-motion {
        animation:
            ptThrustIn 820ms cubic-bezier(0.18, 0.9, 0.24, 1.04) 1,
            ptShaftMicroBob var(--pt-clench-rate, 1.6s) ease-in-out 840ms infinite;
    }

    @keyframes ptThrustIn {
        0% { transform: translateY(var(--delta-thrust-y, 18px)); }
        72% { transform: translateY(-2.4px); }
        100% { transform: translateY(0); }
    }

    @keyframes ptShaftMicroBob {
        0%, 100% { transform: translateY(0); }
        45% { transform: translateY(-2.2px); }
    }

    .pt-zone-womb.is-penetrated .pt-shaft-vein,
    .pt-zone-anal.is-penetrated .pt-shaft-vein,
    .pt-zone-male.is-loaded .pt-shaft-vein,
    .pt-zone-male.is-aroused .pt-shaft-vein {
        animation: ptVeinPulse var(--pt-bpm, 1.8s) ease-in-out infinite;
    }

    @keyframes ptVeinPulse {
        0%, 100% { opacity: 0.45; }
        40% { opacity: 0.95; }
    }

    /* Fluid Turn-Delta Surge + Meniscus Slosh + Rising Bubbles */
    .pt-fluid-surge-group {
        transform-box: fill-box;
        transform-origin: center bottom;
    }

    .pt-zone-womb.evt-fill-surge .pt-fluid-surge-group,
    .pt-zone-anal.evt-fill-surge .pt-fluid-surge-group,
    .pt-zone-bladder.evt-bladder-surge .pt-fluid-surge-group {
        animation: ptFluidRise 950ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptFluidRise {
        0% { transform: translateY(var(--delta-fill-y, 16px)); }
        78% { transform: translateY(-1.8px); }
        100% { transform: translateY(0); }
    }

    .pt-meniscus-slosh {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-penetrated .pt-meniscus-slosh,
    .pt-zone-womb.is-breaching .pt-meniscus-slosh,
    .pt-zone-anal.is-penetrated .pt-meniscus-slosh,
    .pt-zone-bladder.is-strained .pt-meniscus-slosh {
        animation: ptMeniscusRock var(--pt-clench-rate, 1.8s) ease-in-out infinite;
    }

    .pt-zone-womb.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-anal.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-bladder.evt-bladder-surge .pt-meniscus-slosh {
        animation: ptMeniscusSplash 740ms ease-in-out 1;
    }

    .pt-zone-womb.is-penetrated.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-womb.is-breaching.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-anal.is-penetrated.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-bladder.is-strained.evt-bladder-surge .pt-meniscus-slosh {
        animation:
            ptMeniscusSplash 740ms ease-in-out 1,
            ptMeniscusRock var(--pt-clench-rate, 1.8s) ease-in-out 760ms infinite;
    }

    .pt-bio-zone.pt-zone-womb.pt-fx-clench .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-womb.pt-fx-cervix .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-anal.pt-fx-clench .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-bladder.pt-fx-strain .pt-meniscus-slosh {
        animation: ptMeniscusSplash 740ms ease-in-out 1;
    }

    @keyframes ptMeniscusRock {
        0%, 100% { transform: rotate(0deg) scaleY(1); }
        30% { transform: rotate(var(--pt-slosh-deg, 2deg)) scaleY(1.12); }
        70% { transform: rotate(calc(var(--pt-slosh-deg, 2deg) * -1)) scaleY(0.94); }
    }

    @keyframes ptMeniscusSplash {
        0% { transform: rotate(0deg) scaleY(1); }
        25% { transform: rotate(3.4deg) scaleY(1.26); }
        55% { transform: rotate(-2.8deg) scaleY(0.88); }
        80% { transform: rotate(1.4deg) scaleY(1.08); }
        100% { transform: rotate(0deg) scaleY(1); }
    }

    .pt-fluid-bubble {
        animation: ptBubbleDrift 3.6s ease-in-out infinite;
    }

    @keyframes ptBubbleDrift {
        0%, 100% { transform: translateY(0); opacity: 0.48; }
        50% { transform: translateY(-3.5px); opacity: 0.85; }
    }

    /* Fertilization Bloom when conceived this turn */
    .pt-zone-womb.evt-conceived-now .pt-womb-seed-halo {
        animation: ptConceptionBloom 1.4s cubic-bezier(0.16, 1, 0.3, 1) 1, seedHalo 2.6s ease-in-out 1.4s infinite;
    }

    @keyframes ptConceptionBloom {
        0% { transform: scale(0.2); opacity: 0; }
        45% { transform: scale(1.75); opacity: 1; }
        100% { transform: scale(1); opacity: 0.65; }
    }

    /* --- BREASTS: Lactiferous Duct Letdown Wave & Oxytocin Pulse --- */
    .pt-breast-duct-flow {
        fill: none;
        stroke: rgba(255, 250, 224, 0.85);
        stroke-width: 1.35;
        stroke-linecap: round;
        stroke-dasharray: 5 18;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-breast.is-letdown .pt-breast-duct-flow {
        opacity: 0.72;
        animation: ptDuctLetdown var(--pt-duct-rate, 2.2s) linear infinite;
    }

    .pt-zone-breast.is-letdown.evt-letdown .pt-breast-duct-flow {
        opacity: 0.94;
        stroke: #fff7cf;
        animation:
            ptDuctLetdown 820ms linear 2,
            ptDuctLetdown var(--pt-duct-rate, 2.2s) linear 1640ms infinite;
    }

    .pt-bio-zone.pt-zone-breast.pt-fx-letdown .pt-breast-duct-flow,
    .pt-bio-zone.pt-zone-breast.pt-fx-oxytocin .pt-breast-duct-flow {
        opacity: 0.98;
        stroke: #fff7cf;
        animation: ptDuctLetdown 820ms linear 2;
    }

    @keyframes ptDuctLetdown {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 23; }
    }

    .pt-milk-drip {
        animation-duration: var(--pt-drip-rate, 2.2s);
    }

    .pt-zone-breast.pt-fx-letdown .pt-areola,
    .pt-zone-breast.pt-fx-oxytocin .pt-areola {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptAreolaPulse 760ms ease-in-out 1;
    }

    @keyframes ptAreolaPulse {
        0%, 100% { transform: scale(1); }
        45% { transform: scale(1.16); }
    }

    /* --- MALE: Vas Deferens Pulse, Ejaculation Surge & Arousal Twitch --- */
    .pt-vas-pulse {
        fill: none;
        stroke: rgba(255, 248, 255, 0.88);
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-dasharray: 5 26;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-male.is-recovering .pt-vas-pulse {
        opacity: 0.48;
        animation: ptVasFlow 3.2s linear infinite;
    }

    .pt-zone-male.is-recovering.evt-ejaculated .pt-vas-pulse {
        opacity: 0.85;
        animation:
            ptVasFlow 640ms linear 2,
            ptVasFlow 3.2s linear 1280ms infinite;
    }

    .pt-zone-male.evt-ejaculated .pt-vas-pulse,
    .pt-bio-zone.pt-zone-male.pt-fx-twitch .pt-vas-pulse {
        opacity: 0.96;
        animation: ptVasFlow 640ms linear 2;
    }

    @keyframes ptVasFlow {
        0% { stroke-dashoffset: 31; }
        100% { stroke-dashoffset: 0; }
    }

    .pt-male-shaft-group {
        transform-box: fill-box;
        transform-origin: center bottom;
    }

    .pt-zone-male.is-loaded .pt-male-shaft-group,
    .pt-zone-male.is-aroused .pt-male-shaft-group {
        animation: ptMaleBreathe var(--pt-bpm, 2.1s) ease-in-out infinite;
    }

    .pt-zone-male.is-loaded.evt-ejaculated .pt-male-shaft-group,
    .pt-zone-male.is-aroused.evt-ejaculated .pt-male-shaft-group {
        animation:
            ptMaleTwitch 620ms cubic-bezier(0.22, 1, 0.36, 1) 1,
            ptMaleBreathe var(--pt-bpm, 2.1s) ease-in-out 640ms infinite;
    }

    .pt-zone-male.evt-ejaculated .pt-male-shaft-group,
    .pt-bio-zone.pt-zone-male.pt-fx-twitch .pt-male-shaft-group {
        animation: ptMaleTwitch 620ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    @keyframes ptMaleBreathe {
        0%, 100% { transform: translateY(0) scaleY(1); }
        45% { transform: translateY(-1.2px) scaleY(1.012); }
    }

    @keyframes ptMaleTwitch {
        0% { transform: translateY(0) scaleY(1); }
        28% { transform: translateY(-3.2px) scaleY(1.032); }
        56% { transform: translateY(0.5px) scaleY(0.992); }
        80% { transform: translateY(-1.5px) scaleY(1.015); }
        100% { transform: translateY(0) scaleY(1); }
    }

    /* --- ANAL & PROSTATE: Tightness-Driven Clench & Prostate Compression --- */
    .pt-anal-fold {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-fold-4 { --band-delay: 0s; }
    .pt-fold-3 { --band-delay: 0.12s; }
    .pt-fold-2 { --band-delay: 0.24s; }
    .pt-fold-1 { --band-delay: 0.36s; }

    .pt-zone-anal.is-penetrated .pt-anal-fold {
        animation: ptAnalClench var(--pt-clench-rate, 1.55s) ease-in-out var(--band-delay, 0s) infinite;
    }

    .pt-zone-anal.is-penetrated.evt-thrust-in .pt-anal-fold {
        animation:
            ptAnalReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1,
            ptAnalClench var(--pt-clench-rate, 1.55s) ease-in-out calc(0.64s + var(--band-delay, 0s)) infinite;
    }

    .pt-bio-zone.pt-zone-anal.pt-fx-clench .pt-anal-fold {
        animation: ptAnalReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1;
    }
    @keyframes ptAnalClench {
        0%, 100% { transform: scaleX(1); }
        45% { transform: scaleX(var(--pt-anal-clamp-x, 0.89)); }
    }

    @keyframes ptAnalReflex {
        0% { transform: scaleX(1); }
        35% { transform: scaleX(0.82); }
        100% { transform: scaleX(1); }
    }

    .pt-sphincter-left, .pt-sphincter-right {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-anal.is-penetrated .pt-sphincter-left,
    .pt-zone-anal.pt-fx-clench .pt-sphincter-left {
        animation: ptSphincterL var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-anal.is-penetrated .pt-sphincter-right,
    .pt-zone-anal.pt-fx-clench .pt-sphincter-right {
        animation: ptSphincterR var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }

    @keyframes ptSphincterL {
        0%, 100% { transform: translateX(0); }
        45% { transform: translateX(1.6px); }
    }
    @keyframes ptSphincterR {
        0%, 100% { transform: translateX(0); }
        45% { transform: translateX(-1.6px); }
    }

    .pt-zone-anal.is-prostate-hit .pt-prostate,
    .pt-zone-anal.pt-fx-prostate .pt-prostate,
    .pt-zone-anal.evt-prostate-spike .pt-prostate {
        transform-box: fill-box;
        transform-origin: right center;
        animation: ptProstateCompress var(--pt-bpm, 1.5s) ease-in-out infinite;
    }

    @keyframes ptProstateCompress {
        0%, 100% { transform: scaleX(1) scaleY(1); }
        40% { transform: scaleX(0.86) scaleY(1.08) translateX(-1.2px); }
        72% { transform: scaleX(1.05) scaleY(0.97); }
    }

    /* --- BLADDER & KIDNEYS: Ureteral Peristaltic Boluses & Pressure Tremor --- */
    .pt-ureter-flow {
        fill: none;
        stroke: rgba(255, 240, 160, 0.88);
        stroke-width: 2.1;
        stroke-linecap: round;
        stroke-dasharray: 4.5 38;
        animation: ptUreterBolus var(--pt-ureter-rate, 3.2s) linear infinite;
        pointer-events: none;
    }

    .pt-ureter-flow-r {
        animation-delay: 1.4s;
    }

    @keyframes ptUreterBolus {
        0% { stroke-dashoffset: 42.5; }
        100% { stroke-dashoffset: 0; }
    }

    .pt-bladder-body-group {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-bladder.is-strained .pt-bladder-body-group {
        animation: ptBladderTremor 280ms ease-in-out infinite;
    }

    .pt-zone-bladder.pt-fx-strain .pt-bladder-body-group {
        animation: ptBladderSpasm 650ms ease-in-out 1;
    }

    @keyframes ptBladderTremor {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(var(--pt-tremor, 0.45px), -0.25px); }
        75% { transform: translate(calc(var(--pt-tremor, 0.45px) * -1), 0.25px); }
    }

    @keyframes ptBladderSpasm {
        0%, 100% { transform: scale(1); }
        30% { transform: scaleX(0.95) scaleY(1.04); }
        65% { transform: scaleX(1.03) scaleY(0.97); }
    }

    .pt-bladder-drip {
        animation-duration: var(--pt-drip-rate, 1.6s);
    }

    /* --- INTERACTIVE MULTI-LAYER SOFT-BODY JIGGLE PHYSICS --- */
    .pt-jiggle-part {
        transform-box: view-box;
        cursor: grab;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
        will-change: transform;
    }

    .pt-jiggle-part.is-grabbed {
        cursor: grabbing;
    }

    /* Subtle tactile specular lift when hovering or stretching an interactive organ */
    .pt-jiggle-part:hover .pt-breast-specular,
    .pt-jiggle-part:hover .pt-jiggle-gleam,
    .pt-jiggle-part.is-grabbed .pt-breast-specular,
    .pt-jiggle-part.is-grabbed .pt-jiggle-gleam {
        opacity: 0.95;
    }

    /* Live 60fps fluid pendulum horizon slosh (composes over inner CSS meniscus waves) */
    .pt-jiggle-fluid {
        transform-box: fill-box;
        transform-origin: center;
        transform: rotate(var(--jg-slosh, 0deg)) translateY(var(--jg-slosh-y, 0px));
    }

    /* Secondary lagging apex/nipple/glans/seed follow-through whip */
    .pt-jiggle-tip {
        transform: translate3d(var(--jg-tip-x, 0px), var(--jg-tip-y, 0px), 0);
    }

    /* 3D overhead studio light specular counter-shift as curved tissue tilts */
    .pt-breast-gloss,
    .pt-breast-specular,
    .pt-jiggle-gleam {
        transition: opacity 180ms ease;
        transform: translate3d(calc(var(--jg-x, 0) * -2.1px), calc(var(--jg-y, 0) * -2.1px), 0);
    }

    /* Exact touch / flick-release point concentric ripple */
    .pt-touch-ripple {
        fill: none;
        stroke: color-mix(in srgb, var(--zone-tint, #ff8fb8) 78%, #ffffff);
        stroke-width: 1.4;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
        pointer-events: none;
    }

    .pt-touch-ripple.is-rippling {
        animation: ptTouchRippleBurst 560ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptTouchRippleBurst {
        0% { transform: scale(0.28); opacity: 0.88; stroke-width: 1.9; }
        100% { transform: scale(2.15); opacity: 0; stroke-width: 0.45; }
    }

    .pt-bio-zone.pt-fx-jiggle .pt-meniscus-slosh {
        animation: ptMeniscusSplash 700ms ease-in-out 1;
    }
</style>

<div class="pulse-tabbed-root sim-tracker-tabs">
    <input type="checkbox" id="pt-root-toggle" class="pt-root-toggle" checked>
    <input type="checkbox" id="pt-motion-toggle" class="pt-motion-toggle" checked>
    <input type="checkbox" id="pt-xray-toggle" class="pt-xray-toggle">

    <!-- Collapse bar: global summary + Live / X-Ray mode controls -->
    <div class="pt-root-bar">
        <label for="pt-root-toggle" class="pt-root-hit">
            <div class="pt-root-summary">
                <span class="pt-accent-text">{{characters.length}} Tracking</span>
                <span>•</span>
                <span>{{currentDate}}</span>
                {{#if currentTime}}<span>•</span><span>{{currentTime}}</span>{{/if}}
            </div>
        </label>
        <div class="pt-root-controls">
            <label for="pt-motion-toggle" class="pt-mode-chip pt-mode-live" title="Toggle live physiological motion">
                <span class="pt-mode-dot"></span><span>Live</span>
            </label>
            <label for="pt-xray-toggle" class="pt-mode-chip pt-mode-xray" title="Toggle anatomical X-Ray cutaway">
                <span>X-Ray</span>
            </label>
            <label for="pt-root-toggle" class="pt-root-chevron" title="Collapse or expand tracker">
                <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </label>
        </div>
    </div>

    <div class="pt-root-body">
        <div class="pt-root-inner">

            <!-- Hidden radios -->
            {{#each characters}}
            <input type="radio" name="pt-char" id="pt-char-{{@index}}" class="pt-char-radio" {{#if @first}}checked{{/if}}>
            {{/each}}

            <!-- Tab bar (scroll & Lumiverse swipe interception bound in frontend.ts) -->
            <div class="pt-tab-bar">
                {{#each characters}}
                <label class="pt-tab" for="pt-char-{{@index}}" style="{{#if bgColor}}background: {{adjustColorBrightness bgColor 15}}; border-color: {{adjustColorBrightness bgColor 30}};{{/if}}">
                    <div class="pt-tab-avatar" style="{{#if bgColor}}background: linear-gradient(145deg, {{adjustColorBrightness bgColor 60}} 0%, {{adjustColorBrightness darkerBgColor 50}} 100%);{{/if}} color: #fff;">
                        {{initials characterName}}
                    </div>
                    <div class="pt-tab-name">{{characterName}}</div>
                </label>
                {{/each}}
            </div>

            <!-- Viewport -->
            <div class="pt-viewport">
                {{#each characters}}
                <div class="pt-page" data-index="{{@index}}" style="--marker-deg: {{multiply (subtract stats.cycle_day 1) 12.86}}deg; --ref-angle: {{divide (multiply stats.refractory_minutes 180) stats.refractory_total}}deg; --pt-bpm: {{physiology.bpmPeriodSec}}; --pt-clench-rate: {{physiology.clenchPeriodSec}}; --pt-clench-x: {{physiology.clenchScaleX}}; --pt-anal-clamp-x: {{physiology.analClampScaleX}}; --pt-slosh-deg: {{physiology.sloshDeg}}; --pt-tremor: {{physiology.tremorAmpPx}}; --pt-drip-rate: {{physiology.dripPeriodSec}}; --pt-duct-rate: {{physiology.ductPulseSec}}; --pt-ureter-rate: {{physiology.ureterPeriodSec}};">

                    <!-- Subtle meta line replacing the old big header -->
                    <div class="pt-page-meta">
                        <span>Day {{stats.days_since_first_meeting}}</span>
                        {{#if stats.inactive}}<span class="pt-dot-sep"></span><span style="color:#888">Inactive</span>{{/if}}
                    </div>

            <!-- Monologue -->
            <div class="pt-mono">
                <span class="pt-mono-tag">Current Thought</span>
                <p>"{{stats.internal_thought}}"</p>
            </div>

            <!-- Biological -->
            {{#if (or (hasFertilityTracking stats) (hasRefractoryTracking stats) (hasLactationTracking stats) (hasAnalTracking stats) (eqi stats.sex "male") (eqi stats.sex "female") (eqi stats.sex "futanari") (eqi stats.sex "futa") (eqi stats.sex "both") (eqi stats.sex "intersex") (eqi stats.sex "hermaphrodite") (gt stats.bladder_fullness_pct 0) (gt stats.urination_need_pct 0) (gt stats.bladder_pressure_pct 0))}}
            <div class="pt-bio-stack">
                {{#if (hasFertilityTracking stats)}}
                <!-- CYCLE CHRONOMETER -->
                <div class="pt-bio-zone pt-zone-cycle {{#if physiology.isOvulating}}is-ovulating{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-fertility-visuals">
                            <div class="pt-fertility-ring" data-pt-ring="1" style="--cycle-accent: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}};">
                                <div class="pt-fertility-core"></div>
                                <div class="pt-fertility-marker {{#if (eq (cycleStage stats) "ovulation")}}ovulation-glow{{/if}}"
                                     style="color: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}};"></div>
                                <div class="pt-scrub-marker"></div>
                                <div class="pt-fertility-label">
                                    {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                        <strong>{{#if stats.days_preg}}{{stats.days_preg}}{{else}}0{{/if}}</strong><span>Preg</span>
                                    {{else if stats.cycle_day}}
                                        <strong>{{stats.cycle_day}}</strong><span>Day</span>
                                    {{else}}
                                        <strong>--</strong><span>Cycle</span>
                                    {{/if}}
                                </div>
                            </div>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Cycle</h4>
                                <span class="pt-risk-badge {{fertilityRiskClass stats}}">{{fertilityRiskLabel stats}}</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Phase</span>
                                    <span class="pt-bio-value">{{#if (cycleStageId stats)}}{{cycleStageLabel stats}}{{else}}Unknown{{/if}}</span>
                                </div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cycle Day</span>
                                    <span class="pt-bio-value">{{#if stats.cycle_day}}{{stats.cycle_day}}{{else}}Unknown{{/if}}</span>
                                </div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Pregnancy</span>
                                    <span class="pt-bio-value">
                                        {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                            Pregnant {{#if stats.days_preg}}({{stats.days_preg}}d){{/if}}
                                        {{else}}
                                            No
                                        {{/if}}
                                    </span>
                                </div>
                            </div>
                        </div>
                </div>
                {{/if}}

                {{#if (hasLactationTracking stats)}}
                <!-- FEMALE: 3D BREASTS, TORSO, MAMMARY DUCTS & LACTATION -->
                <div class="pt-bio-zone pt-zone-breast {{#if physiology.isMilkLetdown}}is-letdown{{/if}} {{#if physiology.evtMilkLetdown}}evt-letdown{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-breast-vessel">
                            <svg class="pt-breast-svg" viewBox="-4 4 108 118" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-breast-clip-l-{{@index}}">
                                        <path d="{{breastGeometry.pathLeft}}" />
                                    </clipPath>
                                    <clipPath id="pt-breast-clip-r-{{@index}}">
                                        <path d="{{breastGeometry.pathRight}}" />
                                    </clipPath>
                                    <radialGradient id="pt-breast-aura-{{@index}}" cx="50%" cy="56%" r="54%">
                                        <stop offset="0%" stop-color="#ff7aa8" stop-opacity="0.16" />
                                        <stop offset="60%" stop-color="#a83264" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Spherical-Teardrop Breast Volume Shading (left & right offset key lights) -->
                                    <radialGradient id="pt-breast-vol-l-{{@index}}" cx="38%" cy="30%" r="72%">
                                        <stop offset="0%" stop-color="#e894b3" stop-opacity="0.72" />
                                        <stop offset="36%" stop-color="#b44f79" stop-opacity="0.68" />
                                        <stop offset="76%" stop-color="#621d3e" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#2b091c" stop-opacity="0.92" />
                                    </radialGradient>
                                    <radialGradient id="pt-breast-vol-r-{{@index}}" cx="32%" cy="30%" r="72%">
                                        <stop offset="0%" stop-color="#e894b3" stop-opacity="0.72" />
                                        <stop offset="36%" stop-color="#b44f79" stop-opacity="0.68" />
                                        <stop offset="76%" stop-color="#621d3e" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#2b091c" stop-opacity="0.92" />
                                    </radialGradient>
                                    <!-- Warm creamy ivory-gold 3D milk reservoir -->
                                    <linearGradient id="pt-milk-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.12">
                                        <stop offset="0%" stop-color="#f2dfb8" stop-opacity="0.90" />
                                        <stop offset="28%" stop-color="#fffdf4" stop-opacity="0.96" />
                                        <stop offset="52%" stop-color="#f8ebd0" stop-opacity="0.92" />
                                        <stop offset="76%" stop-color="#fffcf0" stop-opacity="0.96" />
                                        <stop offset="100%" stop-color="#e3cca0" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- Lower-pole gravitational crescent shadow (renders OVER milk fill for 3D depth) -->
                                    <linearGradient id="pt-under-shade-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="#4e1330" stop-opacity="0" />
                                        <stop offset="55%" stop-color="#3a0c24" stop-opacity="0.34" />
                                        <stop offset="100%" stop-color="#180410" stop-opacity="0.62" />
                                    </linearGradient>
                                    <!-- Soft dome specular radial bloom -->
                                    <radialGradient id="pt-breast-shade-{{@index}}" cx="40%" cy="35%" r="65%">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
                                        <stop offset="55%" stop-color="#ffeef5" stop-opacity="0.10" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Soft 3D Areola gradient -->
                                    <radialGradient id="pt-areola-grad-{{@index}}" cx="42%" cy="38%" r="62%">
                                        <stop offset="0%" stop-color="#e8749b" stop-opacity="0.92" />
                                        <stop offset="68%" stop-color="#b5406b" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#87264b" stop-opacity="0.18" />
                                    </radialGradient>
                                    <!-- Sculpted 3D Nipple gradient -->
                                    <radialGradient id="pt-nipple-grad-{{@index}}" cx="34%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd4e2" />
                                        <stop offset="35%" stop-color="#e65383" />
                                        <stop offset="80%" stop-color="#991d4a" />
                                        <stop offset="100%" stop-color="#5e0d2c" />
                                    </radialGradient>
                                </defs>

                                <!-- Ambient glow backdrop -->
                                <ellipse cx="50" cy="64" rx="50" ry="50" fill="url(#pt-breast-aura-{{@index}})" />

                                <!-- Subtle Anatomical Upper Torso Silhouette (neck, shoulders, clavicles, ribcage waist) -->
                                <path class="pt-torso-silhouette"
                                      d="M 40 7 C 40 15 36 19 22 22 C 11 24.5 4 31 3 43 L 6 70 C 10 86 15 99 17 115 L 83 115 C 85 99 90 86 94 70 L 97 43 C 96 31 89 24.5 78 22 C 64 19 60 15 60 7" />
                                <!-- Collarbone (clavicle) relief & sternal notch -->
                                <path class="pt-torso-clavicle-shadow" d="M 16 26.8 Q 33 23.2 46.5 27.6 M 84 26.8 Q 67 23.2 53.5 27.6" />
                                <path class="pt-torso-clavicle" d="M 16 25.8 Q 33 22.2 46.5 26.6 M 84 25.8 Q 67 22.2 53.5 26.6" />
                                <path d="M 46.5 26.6 Q 50 29 53.5 26.6" fill="none" stroke="rgba(255,220,235,0.22)" stroke-width="1" stroke-linecap="round" />

                                <!-- Inframammary cast shadows on ribcage beneath breasts -->
                                <path class="pt-breast-fold" d="{{breastGeometry.foldLeftPath}}" />
                                <path class="pt-breast-fold" d="{{breastGeometry.foldRightPath}}" />

                                <!-- Sculpted Medial Cleavage Shadow (stays anchored on torso for 3D bounce parallax) -->
                                <path class="pt-breast-cleavage" pointer-events="none" d="{{breastGeometry.cleavagePath}}" />

                                <!-- LEFT BREAST SOFT-BODY JIGGLE UNIT (volume + ducts + milk + outline + nipple + milk drip move together) -->
                                <g class="pt-jiggle-part pt-breast-unit" data-pt-jiggle="breast-l" data-pt-origin="{{breastGeometry.pivotXLeft}} {{breastGeometry.pivotY}}" data-pt-mass="{{breastGeometry.mass}}">
                                    <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}">
                                        <path class="pt-breast-vol-layer" fill="url(#pt-breast-vol-l-{{@index}})" d="{{breastGeometry.pathLeft}}" />
                                    </g>
                                    <g clip-path="url(#pt-breast-clip-l-{{@index}})" pointer-events="none">
                                        <path class="pt-breast-duct {{#if (or stats.lactating (gt stats.breast_fullness_pct 50))}}active{{/if}}" d="{{breastGeometry.ductLeftPath}}" />
                                        <path class="pt-breast-duct-flow" d="{{breastGeometry.ductLeftPath}}" />
                                        <rect class="pt-milk-liquid" fill="url(#pt-milk-grad-{{@index}})" x="0" y="{{breastGeometry.fillTop}}" width="52" height="{{breastGeometry.fillHeight}}" />
                                        {{#if (gt stats.breast_fullness_pct 0)}}
                                        <g class="pt-jiggle-fluid">
                                            <g class="pt-meniscus-slosh">
                                                <ellipse cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.fillTop}}" rx="26" ry="2.6" fill="rgba(255,255,245,0.78)" />
                                                <path d="M 8 {{breastGeometry.fillTop}} Q {{breastGeometry.apexXLeft}} {{breastGeometry.fillSurfaceMid}} 50 {{breastGeometry.fillTop}}"
                                                      fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.4" stroke-linecap="round" />
                                            </g>
                                        </g>
                                        {{/if}}
                                        <path fill="url(#pt-under-shade-{{@index}})" d="{{breastGeometry.underShadeLeftPath}}" />
                                        <ellipse class="pt-breast-gloss" cx="{{breastGeometry.glossXLeft}}" cy="{{breastGeometry.glossY}}" rx="{{breastGeometry.glossRX}}" ry="{{breastGeometry.glossRY}}" fill="url(#pt-breast-shade-{{@index}})" />
                                        <path class="pt-breast-specular" d="{{breastGeometry.specularLeftPath}}" />
                                    </g>
                                    <path class="pt-breast-outline {{#if stats.lactating}}lactating{{/if}}" pointer-events="none" d="{{breastGeometry.contourLeftPath}}" />
                                    <g class="pt-jiggle-tip">
                                        <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <circle class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.areolaR}}" fill="url(#pt-areola-grad-{{@index}})" />
                                            <ellipse cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.nippleShadowY}}" rx="{{breastGeometry.nippleR}}" ry="1.8" fill="rgba(22,4,14,0.48)" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-nipple-grad-{{@index}})" />
                                            <circle cx="{{breastGeometry.nippleHighlightXLeft}}" cy="{{breastGeometry.nippleHighlightY}}" r="0.95" fill="rgba(255,248,252,0.82)" />
                                        </g>
                                        <circle class="pt-haptic-ring pt-haptic-ring-breast pt-haptic-ring-oxytocin" cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.areolaY}}" r="7" />
                                        {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                        <g class="pt-milk-drip">
                                            <path d="M {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} C {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 3.2}} {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 5.6}} {{add breastGeometry.apexXLeft 1}} {{add breastGeometry.milkDropY 6.4}} {{breastGeometry.apexXLeft}} {{add breastGeometry.milkDropY 6.4}} C {{subtract breastGeometry.apexXLeft 1}} {{add breastGeometry.milkDropY 6.4}} {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 5.6}} {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 3.2}} {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                        </g>
                                        {{/if}}
                                    </g>
                                </g>

                                <!-- RIGHT BREAST SOFT-BODY JIGGLE UNIT -->
                                <g class="pt-jiggle-part pt-breast-unit" data-pt-jiggle="breast-r" data-pt-origin="{{breastGeometry.pivotXRight}} {{breastGeometry.pivotY}}" data-pt-mass="{{breastGeometry.mass}}">
                                    <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}">
                                        <path class="pt-breast-vol-layer" fill="url(#pt-breast-vol-r-{{@index}})" d="{{breastGeometry.pathRight}}" />
                                    </g>
                                    <g clip-path="url(#pt-breast-clip-r-{{@index}})" pointer-events="none">
                                        <path class="pt-breast-duct {{#if (or stats.lactating (gt stats.breast_fullness_pct 50))}}active{{/if}}" d="{{breastGeometry.ductRightPath}}" />
                                        <path class="pt-breast-duct-flow" d="{{breastGeometry.ductRightPath}}" />
                                        <rect class="pt-milk-liquid" fill="url(#pt-milk-grad-{{@index}})" x="48" y="{{breastGeometry.fillTop}}" width="52" height="{{breastGeometry.fillHeight}}" />
                                        {{#if (gt stats.breast_fullness_pct 0)}}
                                        <g class="pt-jiggle-fluid">
                                            <g class="pt-meniscus-slosh">
                                                <ellipse cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.fillTop}}" rx="26" ry="2.6" fill="rgba(255,255,245,0.78)" />
                                                <path d="M 50 {{breastGeometry.fillTop}} Q {{breastGeometry.apexXRight}} {{breastGeometry.fillSurfaceMid}} 92 {{breastGeometry.fillTop}}"
                                                      fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.4" stroke-linecap="round" />
                                            </g>
                                        </g>
                                        {{/if}}
                                        <path fill="url(#pt-under-shade-{{@index}})" d="{{breastGeometry.underShadeRightPath}}" />
                                        <ellipse class="pt-breast-gloss" cx="{{breastGeometry.glossXRight}}" cy="{{breastGeometry.glossY}}" rx="{{breastGeometry.glossRX}}" ry="{{breastGeometry.glossRY}}" fill="url(#pt-breast-shade-{{@index}})" />
                                        <path class="pt-breast-specular" d="{{breastGeometry.specularRightPath}}" />
                                    </g>
                                    <path class="pt-breast-outline {{#if stats.lactating}}lactating{{/if}}" pointer-events="none" d="{{breastGeometry.contourRightPath}}" />
                                    <g class="pt-jiggle-tip">
                                        <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <circle class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.areolaR}}" fill="url(#pt-areola-grad-{{@index}})" />
                                            <ellipse cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.nippleShadowY}}" rx="{{breastGeometry.nippleR}}" ry="1.8" fill="rgba(22,4,14,0.48)" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-nipple-grad-{{@index}})" />
                                            <circle cx="{{breastGeometry.nippleHighlightXRight}}" cy="{{breastGeometry.nippleHighlightY}}" r="0.95" fill="rgba(255,248,252,0.82)" />
                                        </g>
                                        <circle class="pt-haptic-ring pt-haptic-ring-breast pt-haptic-ring-oxytocin" cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.areolaY}}" r="7" />
                                        {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                        <g class="pt-milk-drip" style="animation-delay: 1.1s;">
                                            <path d="M {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} C {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 3.2}} {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 5.6}} {{add breastGeometry.apexXRight 1}} {{add breastGeometry.milkDropY 6.4}} {{breastGeometry.apexXRight}} {{add breastGeometry.milkDropY 6.4}} C {{subtract breastGeometry.apexXRight 1}} {{add breastGeometry.milkDropY 6.4}} {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 5.6}} {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 3.2}} {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                        </g>
                                        {{/if}}
                                    </g>
                                </g>
                                <circle class="pt-touch-ripple" cx="50" cy="64" r="7.5" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>
                                    Lactation
                                    {{#if breastGeometry.cupLabel}}<span class="pt-cup-tag">{{breastGeometry.cupLabel}}</span>{{/if}}
                                </h4>
                                {{#if stats.lactating}}
                                    <span class="pt-risk-badge risk-preg">Lactating</span>
                                {{else if (gt stats.breast_fullness_pct 70)}}
                                    <span class="pt-risk-badge risk-med">Engorged</span>
                                {{else if (gt stats.breast_fullness_pct 30)}}
                                    <span class="pt-risk-badge risk-low">Building</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-unknown">Dry</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Milk</span>
                                    <span class="pt-bio-value">
                                        {{#if stats.milk_capacity_ml}}{{stats.milk_ml}} / {{stats.milk_capacity_ml}} ml{{else}}—{{/if}}
                                    </span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{milkPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.breast_fullness_pct}}%</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{clampPercent stats.breast_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Nipple</span>
                                    <span class="pt-bio-value">{{clampPercent stats.nipple_sensitivity_pct}}%</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{clampPercent stats.nipple_sensitivity_pct}}%"></div></div>
                            </div>
                        </div>
                    </div>
                    {{/if}}

                {{#if (hasFertilityTracking stats)}}
                <!-- WOMB, OVARIES, CERVIX & VAGINAL CANAL -->
                <div class="pt-bio-zone pt-zone-womb {{#if physiology.isOvulating}}is-ovulating{{/if}} {{#if physiology.isFertileMucus}}is-fertile{{/if}} {{#if physiology.isVagPenetrated}}is-penetrated{{/if}} {{#if physiology.isCervixKissed}}is-cervix-kissed{{/if}} {{#if physiology.isWombBreached}}is-breaching{{/if}} {{#if physiology.evtWombFillSurge}}evt-fill-surge{{/if}} {{#if physiology.evtVagThrustIn}}evt-thrust-in{{/if}} {{#if physiology.evtConceivedNow}}evt-conceived-now{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-womb-vessel" style="--cycle-accent: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}}; --delta-fill-y: {{physiology.wombFillDeltaY}}px; --delta-thrust-y: {{physiology.vagThrustDeltaY}}px;">
                            <svg class="pt-womb-svg" viewBox="-8 -4 116 172" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-womb-clip-{{@index}}">
                                        <path d="M 50 24 C 62 24 72 34 72 46 C 72 57 66 66 58 74 C 54 78 52 83 50 88 C 48 83 46 78 42 74 C 34 66 28 57 28 46 C 28 34 38 24 50 24 Z" />
                                    </clipPath>
                                    <clipPath id="pt-vag-clip-{{@index}}">
                                        <path d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />
                                    </clipPath>
                                    <clipPath id="pt-vag-shaft-clip-{{@index}}">
                                        <rect x="20" y="20" width="60" height="141" />
                                    </clipPath>
                                    <!-- Ambient subsurface glow -->
                                    <radialGradient id="pt-womb-aura-{{@index}}" cx="50%" cy="46%" r="54%">
                                        <stop offset="0%" stop-color="#ff6b9d" stop-opacity="0.18" />
                                        <stop offset="55%" stop-color="#a83264" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Myometrium outer wall -->
                                    <radialGradient id="pt-womb-wall-grad-{{@index}}" cx="34%" cy="26%" r="72%">
                                        <stop offset="0%" stop-color="#d4688f" />
                                        <stop offset="38%" stop-color="#8f3056" />
                                        <stop offset="76%" stop-color="#4e162f" />
                                        <stop offset="100%" stop-color="#290918" />
                                    </radialGradient>
                                    <!-- Recessed endometrial cavity -->
                                    <radialGradient id="pt-womb-cav-{{@index}}" cx="50%" cy="46%" r="58%">
                                        <stop offset="0%" stop-color="#691c3e" />
                                        <stop offset="55%" stop-color="#3c0e24" />
                                        <stop offset="100%" stop-color="#17040e" />
                                    </radialGradient>
                                    <!-- Pearlescent 3D womb semen fill -->
                                    <linearGradient id="pt-womb-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.15">
                                        <stop offset="0%" stop-color="#d9cbe0" stop-opacity="0.92" />
                                        <stop offset="28%" stop-color="#ffffff" stop-opacity="0.97" />
                                        <stop offset="62%" stop-color="#f7eef8" stop-opacity="0.93" />
                                        <stop offset="100%" stop-color="#c4b0cf" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- Ovary pearl sphere -->
                                    <radialGradient id="pt-ovary-grad-{{@index}}" cx="34%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#fff4f9" />
                                        <stop offset="35%" stop-color="#f6a8c8" />
                                        <stop offset="76%" stop-color="#a8416e" />
                                        <stop offset="100%" stop-color="#581837" />
                                    </radialGradient>
                                    <!-- Vaginal wall & recessed tunnel -->
                                    <linearGradient id="pt-vag-wall-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#a63c67" />
                                        <stop offset="22%" stop-color="#c95d87" />
                                        <stop offset="52%" stop-color="#762245" />
                                        <stop offset="86%" stop-color="#47122a" />
                                        <stop offset="100%" stop-color="#2c0919" />
                                    </linearGradient>
                                    <linearGradient id="pt-vag-tunnel-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#5a1838" />
                                        <stop offset="24%" stop-color="#350b21" />
                                        <stop offset="50%" stop-color="#190410" />
                                        <stop offset="76%" stop-color="#350b21" />
                                        <stop offset="100%" stop-color="#541634" />
                                    </linearGradient>
                                    <radialGradient id="pt-labia-grad-{{@index}}" cx="35%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#df7ca2" />
                                        <stop offset="55%" stop-color="#9c3861" />
                                        <stop offset="100%" stop-color="#4c142d" />
                                    </radialGradient>
                                    <!-- Cervical collar 3D torus -->
                                    <radialGradient id="pt-cervix-grad-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#f5a4c2" />
                                        <stop offset="42%" stop-color="#b84b76" />
                                        <stop offset="82%" stop-color="#641d3c" />
                                        <stop offset="100%" stop-color="#360c1f" />
                                    </radialGradient>
                                    <!-- Embryo seed pearl -->
                                    <radialGradient id="pt-seed-grad-{{@index}}" cx="35%" cy="32%" r="65%">
                                        <stop offset="0%" stop-color="#ffffff" />
                                        <stop offset="35%" stop-color="#ffe799" />
                                        <stop offset="75%" stop-color="#f6b93b" />
                                        <stop offset="100%" stop-color="#c47412" />
                                    </radialGradient>
                                    <!-- Penetrating 3D phallus shading -->
                                    <linearGradient id="pt-shaft-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#c98569" />
                                        <stop offset="24%" stop-color="#fbd9c2" />
                                        <stop offset="48%" stop-color="#eeb596" />
                                        <stop offset="78%" stop-color="#c98265" />
                                        <stop offset="100%" stop-color="#874837" />
                                    </linearGradient>
                                    <radialGradient id="pt-glans-skin-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd9db" />
                                        <stop offset="34%" stop-color="#eb8f9a" />
                                        <stop offset="74%" stop-color="#b84c60" />
                                        <stop offset="100%" stop-color="#762336" />
                                    </radialGradient>
                                    <linearGradient id="pt-corona-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#9e3b50" />
                                        <stop offset="28%" stop-color="#f7b2bc" />
                                        <stop offset="56%" stop-color="#d46b7f" />
                                        <stop offset="100%" stop-color="#782436" />
                                    </linearGradient>
                                    <linearGradient id="pt-leak-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#e5d9eb" stop-opacity="0.72" />
                                        <stop offset="40%" stop-color="#ffffff" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#c8b6d4" stop-opacity="0.68" />
                                    </linearGradient>
                                </defs>

                                <!-- Stage ambient glow & floor shadow -->
                                <ellipse cx="50" cy="84" rx="54" ry="74" fill="url(#pt-womb-aura-{{@index}})" />
                                <ellipse cx="50" cy="161" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />

                                <!-- Ovarian ligaments -->
                                <path d="M 24 41 Q 17 39 12 34 M 76 41 Q 83 39 88 34" fill="none" stroke="rgba(220,140,175,0.28)" stroke-width="1.3" stroke-linecap="round" />

                                <!-- Left Fallopian Tube, Fimbriae & Ovary (independent cornu-pivoted soft-body unit) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="ovary-l" data-pt-origin="32 32" data-pt-mass="0.72" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.ovaryTip}}">
                                    <path class="pt-womb-tube-wall" d="M 32 32 C 25 22 14 14 4 21 C -1 25 0 32 5 35" />
                                    <path class="pt-womb-tube-core" d="M 32 32 C 25 22 14 14 4 21 C -1 25 0 32 5 35" />
                                    <path class="pt-womb-tube-gloss pt-jiggle-gleam" d="M 30 30 C 24 21 14 14.5 5.5 20" />
                                    <path class="pt-ovum-trail" d="M 5 35 C 0 32 -1 25 4 21 C 14 14 25 22 36 36" />
                                    <path class="pt-womb-fimbria" d="M 4 33 L 1 39 M 6 35 L 5 41 M 9 35 L 11 40" />
                                    <ellipse class="pt-womb-ovary-halo {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}" cx="9.5" cy="36" rx="7" ry="5" transform="rotate(-18 9.5 36)" />
                                    <g class="pt-womb-ovary {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}">
                                        <ellipse cx="9.5" cy="36" rx="6.6" ry="4.7" transform="rotate(-18 9.5 36)" fill="url(#pt-ovary-grad-{{@index}})" />
                                        <circle cx="8" cy="35.5" r="1.2" fill="rgba(255,245,250,0.48)" stroke="none" />
                                        <circle cx="11.2" cy="37.2" r="0.95" fill="rgba(255,235,245,0.42)" stroke="none" />
                                        <ellipse class="pt-jiggle-gleam" cx="7.4" cy="34.2" rx="2.1" ry="0.9" transform="rotate(-24 7.4 34.2)" fill="rgba(255,255,255,0.58)" stroke="none" />
                                    </g>
                                </g>

                                <!-- Right Fallopian Tube, Fimbriae & Ovary (independent cornu-pivoted soft-body unit) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="ovary-r" data-pt-origin="68 32" data-pt-mass="0.72" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.ovaryTip}}">
                                    <path class="pt-womb-tube-wall" d="M 68 32 C 75 22 86 14 96 21 C 101 25 100 32 95 35" />
                                    <path class="pt-womb-tube-core" d="M 68 32 C 75 22 86 14 96 21 C 101 25 100 32 95 35" />
                                    <path class="pt-womb-tube-gloss pt-jiggle-gleam" d="M 70 30 C 76 21 86 14.5 94.5 20" />
                                    <path class="pt-ovum-trail" style="animation-delay: 1.5s;" d="M 95 35 C 100 32 101 25 96 21 C 86 14 75 22 64 36" />
                                    <path class="pt-womb-fimbria" d="M 96 33 L 99 39 M 94 35 L 95 41 M 91 35 L 89 40" />
                                    <ellipse class="pt-womb-ovary-halo {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}" cx="90.5" cy="36" rx="7" ry="5" transform="rotate(18 90.5 36)" />
                                    <g class="pt-womb-ovary {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}">
                                        <ellipse cx="90.5" cy="36" rx="6.6" ry="4.7" transform="rotate(18 90.5 36)" fill="url(#pt-ovary-grad-{{@index}})" />
                                        <circle cx="91.8" cy="35.5" r="1.2" fill="rgba(255,245,250,0.48)" stroke="none" />
                                        <circle cx="88.6" cy="37.2" r="0.95" fill="rgba(255,235,245,0.42)" stroke="none" />
                                        <ellipse class="pt-jiggle-gleam" cx="89.2" cy="34.2" rx="2.1" ry="0.9" transform="rotate(12 89.2 34.2)" fill="rgba(255,255,255,0.58)" stroke="none" />
                                    </g>
                                </g>
                                <circle class="pt-haptic-ring pt-haptic-ring-ovary" cx="9.5" cy="36" r="8" />
                                <circle class="pt-haptic-ring pt-haptic-ring-ovary" cx="90.5" cy="36" r="8" />

                                <!-- Thick 3D Myometrium, Endometrial Cavity, Womb Fluid & Seed (unified soft-body jiggle unit) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="womb" data-pt-origin="50 86" data-pt-mass="{{physiology.wombMass}}">
                                    <g data-pt-action="pulse-cervix" data-pt-tip="{{physiology.wombTip}}">
                                        <path class="pt-womb-wall" fill="url(#pt-womb-wall-grad-{{@index}})"
                                              d="M 50 18 C 66 18 78 30 78 46 C 78 60 70 70 61 80 C 57 84 55 88 54 92 L 46 92 C 45 88 43 84 39 80 C 30 70 22 60 22 46 C 22 30 34 18 50 18 Z" />
                                        <path class="pt-womb-rim-highlight pt-jiggle-gleam" d="M 27 42 C 27.5 30 36 22 48 21.5" />
                                        <path d="M 73 46 C 72.5 56 67 65 60 73" fill="none" stroke="rgba(255,190,220,0.16)" stroke-width="1.2" stroke-linecap="round" />
                                        <path class="pt-womb-inner" fill="url(#pt-womb-cav-{{@index}})"
                                              d="M 50 24 C 62 24 72 34 72 46 C 72 57 66 66 58 74 C 54 78 52 83 50 88 C 48 83 46 78 42 74 C 34 66 28 57 28 46 C 28 34 38 24 50 24 Z" />
                                        <path class="pt-womb-endometrium-bevel"
                                              d="M 50 25.5 C 61 25.5 70.3 34.8 70.3 46 C 70.3 56.2 64.6 64.8 57 72.6" />
                                        <path d="M 35 42 Q 50 47 65 42 M 34 54 Q 50 59 66 54 M 40 66 Q 50 70 60 66"
                                              fill="none" stroke="rgba(255,175,210,0.10)" stroke-width="1" stroke-linecap="round" />
                                    </g>

                                    <!-- Pearlescent 3D Womb Fluid + Turn-Delta Rise + Live Pendulum Slosh + Floating Bubbles -->
                                    <g clip-path="url(#pt-womb-clip-{{@index}})" pointer-events="none">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-womb-liquid" fill="url(#pt-womb-semen-grad-{{@index}})" x="0" y="{{wombFillTop stats.womb_fullness_pct}}" width="100" height="{{wombFillHeight stats.womb_fullness_pct}}" />
                                            {{#if (gt stats.womb_fullness_pct 0)}}
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse class="pt-meniscus-top" cx="50" cy="{{wombFillTop stats.womb_fullness_pct}}" rx="24" ry="3.2" />
                                                    <path class="pt-meniscus-glint" d="M 36 {{subtract (wombFillTop stats.womb_fullness_pct) 0.4}} Q 46 {{add (wombFillTop stats.womb_fullness_pct) 1.5}} 56 {{subtract (wombFillTop stats.womb_fullness_pct) 0.2}}" />
                                                </g>
                                                <circle class="pt-fluid-bubble" cx="43" cy="{{add (wombFillTop stats.womb_fullness_pct) 7}}" r="1.2" fill="rgba(255,255,255,0.62)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 1.1s;" cx="56" cy="{{add (wombFillTop stats.womb_fullness_pct) 11}}" r="0.9" fill="rgba(255,255,255,0.52)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 2.2s;" cx="49" cy="{{add (wombFillTop stats.womb_fullness_pct) 15}}" r="1.4" fill="rgba(255,255,255,0.45)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <rect x="61" y="22" width="14" height="70" fill="rgba(35,8,24,0.22)" />
                                        <rect x="28" y="22" width="6" height="70" fill="rgba(255,255,255,0.10)" />
                                    </g>

                                    {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                    <!-- Buoyant 3D Amniotic Sac & Seed inside womb (secondary viscous float) -->
                                    <g class="pt-jiggle-tip" pointer-events="none">
                                        <circle class="pt-womb-seed-halo" cx="50" cy="54" r="9.5" />
                                        <circle cx="50" cy="54" r="6.5" fill="rgba(255,232,160,0.16)" stroke="rgba(255,240,190,0.55)" stroke-width="0.7" />
                                        <circle class="pt-womb-seed" cx="50" cy="54" r="4.1" fill="url(#pt-seed-grad-{{@index}})" />
                                        <ellipse cx="48.5" cy="52.4" rx="1.3" ry="0.8" transform="rotate(-25 48.5 52.4)" fill="rgba(255,255,255,0.85)" />
                                    </g>
                                    {{/if}}
                                </g>

                                <!-- Interactive Vaginal Canal, Rugae, Labia, Cervix & Penetrating Shaft (soft-body jiggle) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="vagina" data-pt-origin="50 92" data-pt-mass="0.92">
                                    <g data-pt-action="clench-vag" data-pt-tip="{{physiology.vagTip}}">
                                        <path class="pt-vag-wall" fill="url(#pt-vag-wall-grad-{{@index}})"
                                              d="M 38.5 94 C 33 111 31 126 33.2 139.5 C 35 149 39.5 154 44.2 156.5 C 47.8 158.4 52.2 158.4 55.8 156.5 C 60.5 154 65 149 66.8 139.5 C 69 126 67 111 61.5 94 Z" />
                                        <path class="pt-jiggle-gleam" d="M 36.2 114 C 34.4 126 35.4 137 38.2 146" fill="none" stroke="rgba(255,220,235,0.22)" stroke-width="1.2" stroke-linecap="round" />
                                        <path class="pt-vag-inner" fill="url(#pt-vag-tunnel-{{@index}})"
                                              d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />
                                        <!-- Warm capillary flush inside canal during ovulation/arousal/penetration -->
                                        <path class="pt-canal-flush" fill="rgba(255,105,155,0.26)"
                                              d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />

                                        <!-- Staggered Peristaltic Vaginal Rugae Bands (5 -> 1 traveling wave) -->
                                        <g class="pt-ruga-band pt-ruga-1">
                                            <path class="pt-rugae-shadow" d="M 38.8 108 Q 50 113.5 61.2 108" />
                                            <path class="pt-rugae-light" d="M 39.2 106.8 Q 50 112 60.8 106.8" />
                                        </g>
                                        <g class="pt-ruga-band pt-ruga-2">
                                            <path class="pt-rugae-shadow" d="M 37 118 Q 50 124 63 118" />
                                            <path class="pt-rugae-light" d="M 37.4 116.8 Q 50 122.6 62.6 116.8" />
                                        </g>
                                        <g class="pt-ruga-band pt-ruga-3">
                                            <path class="pt-rugae-shadow" d="M 36.4 128 Q 50 134 63.6 128" />
                                            <path class="pt-rugae-light" d="M 36.8 126.8 Q 50 132.6 63.2 126.8" />
                                        </g>
                                        <g class="pt-ruga-band pt-ruga-4">
                                            <path class="pt-rugae-shadow" d="M 37.5 138 Q 50 143.5 62.5 138" />
                                            <path class="pt-rugae-light" d="M 37.9 136.8 Q 50 142.2 62.1 136.8" />
                                        </g>
                                        <g class="pt-ruga-band pt-ruga-5">
                                            <path class="pt-rugae-shadow" d="M 40.2 146.5 Q 50 150.5 59.8 146.5" />
                                            <path class="pt-rugae-light" d="M 40.6 145.4 Q 50 149.2 59.4 145.4" />
                                        </g>

                                        <!-- Shimmering Fertile Cervical Mucus Strands (active during ovulation / high receptivity) -->
                                        <path class="pt-fertile-mucus" d="M 47.5 96 C 46 112 48.5 128 47.5 150" />
                                        <path class="pt-fertile-mucus" style="animation-delay: 1.1s;" d="M 52.5 96 C 54 114 51.2 130 52.5 150" />

                                        <!-- Deep Fornix Pockets -->
                                        <path class="pt-fornix" d="M 37.5 96.5 Q 42 102.2 47.5 100.5 M 62.5 96.5 Q 58 102.2 52.5 100.5" />
                                        <path class="pt-fornix-rim" d="M 38.2 95.5 Q 42 100.5 47 99.2 M 61.8 95.5 Q 58 100.5 53 99.2" />

                                        <!-- Plush 3D Labial / Introitus Cushions (flex around shaft on penetration/clench) -->
                                        <g class="pt-labia-left">
                                            <path class="pt-labia-cushion" fill="url(#pt-labia-grad-{{@index}})"
                                                  d="M 41 151.5 C 37.5 154 38.5 158.8 44.5 159.4 C 47.2 159.6 49 158.2 49.4 156.2 C 46.8 155.8 43.8 154 41 151.5 Z" />
                                            <path d="M 41 154.6 C 43 156.6 45.6 157.4 47.6 157.4" fill="none" stroke="rgba(255,235,244,0.34)" stroke-width="0.9" stroke-linecap="round" />
                                        </g>
                                        <g class="pt-labia-right">
                                            <path class="pt-labia-cushion" fill="url(#pt-labia-grad-{{@index}})"
                                                  d="M 59 151.5 C 62.5 154 61.5 158.8 55.5 159.4 C 52.8 159.6 51 158.2 50.6 156.2 C 53.2 155.8 56.2 154 59 151.5 Z" />
                                            <path d="M 59 154.6 C 57 156.6 54.4 157.4 52.4 157.4" fill="none" stroke="rgba(255,235,244,0.34)" stroke-width="0.9" stroke-linecap="round" />
                                        </g>
                                    </g>

                                    {{#if (and (eq (cervixState stats) "split") (gt stats.womb_fullness_pct 0))}}
                                    <!-- Split cervix: creamy leak pooling & rivulets down the canal -->
                                    <g clip-path="url(#pt-vag-clip-{{@index}})" pointer-events="none">
                                        <rect class="pt-canal-leak" fill="url(#pt-leak-grad-{{@index}})" x="0" y="{{subtract 152 (divide (multiply (clampPercent stats.womb_fullness_pct) 52) 100)}}" width="100" height="62" />
                                        <path d="M 46 98 C 45 112 48 122 46 136 M 53 99 C 54 115 51 128 53 144"
                                              fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.6" stroke-linecap="round" />
                                        <ellipse cx="50" cy="{{subtract 152 (divide (multiply (clampPercent stats.womb_fullness_pct) 52) 100)}}" rx="15" ry="2.6" fill="rgba(255,255,255,0.82)" />
                                    </g>
                                    <!-- Animated glistening pearl teardrop -->
                                    <g class="pt-canal-drip" pointer-events="none">
                                        <path d="M 50 156 C 50 156 52.4 160 52.4 161.6 C 52.4 163 51.3 164 50 164 C 48.7 164 47.6 163 47.6 161.6 C 47.6 160 50 156 50 156 Z" fill="rgba(255,255,255,0.94)" />
                                        <circle cx="49.2" cy="161" r="0.65" fill="#ffffff" />
                                    </g>
                                    {{/if}}

                                    <!-- 3D Cervical Torus Collar + Recessed Os Aperture (click triggers spasm + Breast oxytocin reflex) -->
                                    <g class="pt-cervix {{cervixOsClass stats}}" data-pt-action="pulse-cervix" data-pt-tip="{{physiology.cervixTip}}">
                                        <ellipse cx="50" cy="94" rx="12" ry="5.5" fill="rgba(10,2,8,0.55)" />
                                        <ellipse class="pt-cervix-collar" cx="50" cy="90" rx="12.2" ry="8.2" fill="url(#pt-cervix-grad-{{@index}})" />
                                        <path class="pt-jiggle-gleam" d="M 41 86.2 Q 50 82.6 59 86.2" fill="none" stroke="rgba(255,238,246,0.48)" stroke-width="1.35" stroke-linecap="round" />
                                        <circle class="pt-cervix-os" cx="50" cy="90.2" r="{{cervixOsR stats}}" />
                                        {{#if (eq (cervixState stats) "split")}}
                                        <path class="pt-cervix-tear" d="M 40.5 86 L 44.2 89.8 L 40 92.2 L 43.8 95.4 M 59.5 86 L 55.8 89.8 L 60 92.2 L 56.2 95.4" />
                                        {{/if}}
                                    </g>

                                    {{#if (gt stats.vag_depth_pct 0)}}
                                    <!-- Sculpted 3D Penetrating Phallus (interactive axial thrust/tug + turn-delta thrust-in + micro-bob) -->
                                    <g clip-path="url(#pt-vag-shaft-clip-{{@index}})">
                                        <g class="pt-jiggle-part" data-pt-jiggle="vag-shaft" data-pt-origin="50 150" data-pt-mass="0.95" data-pt-action="clench-vag" data-pt-tip="{{physiology.vagTip}}">
                                            <g transform="translate(0, {{vagShaftTopY stats}})">
                                                <g class="pt-vag-shaft-motion">
                                                    <path d="M 52 10 C 60 11 60.5 22 59.5 148 L 44 148 C 43 22 44 11 52 10 Z" fill="rgba(8,1,6,0.42)" />
                                                    <path class="pt-shaft-body" fill="url(#pt-shaft-skin-{{@index}})"
                                                          d="M 43.2 13 C 42.4 36 42.2 76 42.6 150 L 57.4 150 C 57.8 76 57.6 36 56.8 13 Z" />
                                                    <path class="pt-jiggle-gleam" d="M 46.2 16 L 45.8 145" fill="none" stroke="rgba(255,244,236,0.42)" stroke-width="2.1" stroke-linecap="round" />
                                                    <path class="pt-shaft-vein" d="M 52.8 19 C 54.6 34 51.2 49 53.5 67 C 55 82 51.8 98 53.6 122" />
                                                    <path class="pt-shaft-vein-gloss" d="M 52.2 19 C 54 34 50.6 49 52.9 67 C 54.4 82 51.2 98 53 122" />
                                                    <path class="pt-shaft-sulcus" d="M 42.4 13.6 Q 50 17.8 57.6 13.6" />
                                                    <path fill="url(#pt-corona-skin-{{@index}})" stroke="rgba(90,26,38,0.48)" stroke-width="0.6"
                                                          d="M 41.2 11.4 C 41.2 14.8 45.2 16.4 50 16.4 C 54.8 16.4 58.8 14.8 58.8 11.4 C 58.8 9.2 55 8.2 50 8.2 C 45 8.2 41.2 9.2 41.2 11.4 Z" />
                                                    <path class="pt-shaft-glans" fill="url(#pt-glans-skin-{{@index}})"
                                                          d="M 50 0 C 55.6 0 58.8 5.2 58.4 11.2 C 58.1 13.8 54.6 15.2 50 15.2 C 45.4 15.2 41.9 13.8 41.6 11.2 C 41.2 5.2 44.4 0 50 0 Z" />
                                                    <path class="pt-jiggle-gleam" d="M 44.8 4.4 C 45.8 2.2 48.2 1.6 49.4 2.4 C 47.4 4.2 46.2 7.2 45.6 10.2 C 44.2 9.4 44.1 6.4 44.8 4.4 Z" fill="rgba(255,248,250,0.58)" />
                                                    <path d="M 43.2 12.2 Q 49.5 14.5 55.6 12.4" fill="none" stroke="rgba(255,235,240,0.45)" stroke-width="0.85" stroke-linecap="round" />
                                                    <path class="pt-shaft-meatus" d="M 50 1.4 L 50 4.3" />
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                    {{#if (gt stats.vag_depth_pct 100)}}
                                    {{#if (gt stats.womb_fullness_pct 0)}}
                                    <!-- Translucent womb fluid sheen over glans tip during deep breach -->
                                    <g clip-path="url(#pt-womb-clip-{{@index}})" pointer-events="none">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-womb-liquid" fill="url(#pt-womb-semen-grad-{{@index}})" opacity="0.34" x="0" y="{{wombFillTop stats.womb_fullness_pct}}" width="100" height="{{wombFillHeight stats.womb_fullness_pct}}" />
                                            <g class="pt-meniscus-slosh">
                                                <ellipse class="pt-meniscus-top" cx="50" cy="{{wombFillTop stats.womb_fullness_pct}}" rx="24" ry="3.2" opacity="0.86" />
                                            </g>
                                        </g>
                                    </g>
                                    {{/if}}
                                    <!-- Subtle stretched cervical lip rim overlapping shaft at deep womb breach -->
                                    <path d="M 40.5 92.4 Q 50 96.4 59.5 92.4" fill="none" stroke="rgba(255,175,204,0.68)" stroke-width="1.6" stroke-linecap="round" pointer-events="none" />
                                    {{/if}}
                                    {{/if}}
                                </g>

                                <!-- X-Ray diagnostic axis & pelvic nerve telemetry lines -->
                                <g class="pt-xray-layer">
                                    <line x1="50" y1="18" x2="50" y2="156" stroke="rgba(126,232,255,0.34)" stroke-width="0.7" stroke-dasharray="2 3" />
                                    <line x1="26" y1="90" x2="74" y2="90" stroke="rgba(126,232,255,0.42)" stroke-width="0.7" stroke-dasharray="2 2" />
                                </g>

                                <!-- Haptic Click / Reflex Ripple Rings -->
                                <circle class="pt-haptic-ring pt-haptic-ring-cervix pt-haptic-ring-oxytocin" cx="50" cy="90" r="11" />
                                <circle class="pt-haptic-ring pt-haptic-ring-canal" cx="50" cy="126" r="11" />
                                <circle class="pt-touch-ripple" cx="50" cy="90" r="8" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Womb</h4>
                                <span class="pt-risk-badge risk-preg">{{clampPercent stats.womb_fullness_pct}}%</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.womb_fullness_pct}}%</span>
                                </div>
                                <div class="pt-womb-meter"><div class="pt-womb-meter-fill" style="width: {{clampPercent stats.womb_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Receptive</span>
                                    <span class="pt-bio-value">{{clampPercent stats.womb_receptivity_pct}}%</span>
                                </div>
                                <div class="pt-womb-meter"><div class="pt-womb-meter-fill" style="width: {{clampPercent stats.womb_receptivity_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cervix</span>
                                    <span class="pt-bio-value"><span class="pt-os-chip {{cervixOsClass stats}}">{{cervixStateLabel stats}}</span></span>
                                </div>
                                {{#if (gt stats.vag_depth_pct 0)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Depth</span>
                                    <span class="pt-bio-value">{{#if (gt stats.vag_depth_pct 100)}}{{stats.vag_depth_pct}}% · womb{{else}}{{clampPercent stats.vag_depth_pct}}%{{/if}}</span>
                                </div>
                                <div class="pt-womb-meter pt-depth-meter">
                                    <div class="pt-womb-meter-fill pt-depth-fill" style="width: {{vagDepthBar stats}}%"></div>
                                    <span class="pt-depth-marker"></span>
                                </div>
                                {{/if}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">This Cycle</span>
                                    <span class="pt-bio-value">{{#if stats.breeding_count}}{{stats.breeding_count}}×{{else}}0{{/if}}</span>
                                </div>
                            </div>
                        </div>
                </div>
                {{/if}}

                {{#if (hasRefractoryTracking stats)}}
                <!-- MALE: SCULPTED 3D PHALLUS, SCROTUM, TESTES & VAS DEFERENS -->
                <div class="pt-bio-zone pt-zone-male {{#if physiology.isMaleLoaded}}is-loaded{{/if}} {{#if physiology.isMaleRecovering}}is-recovering{{/if}} {{#if physiology.isHighArousal}}is-aroused{{/if}} {{#if physiology.evtEjaculated}}evt-ejaculated{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-male-visuals {{#if (eq stats.sex "futanari")}}pt-futa-accent{{/if}}" style="--delta-semen-y: {{physiology.semenDeltaY}}px;">
                            <div class="pt-penis-container">
                                <svg class="pt-penis-svg" viewBox="-4 -4 108 148" aria-hidden="true" focusable="false">
                                    <defs>
                                        <clipPath id="pt-testis-clip-l-{{@index}}">
                                            <ellipse cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" />
                                        </clipPath>
                                        <clipPath id="pt-testis-clip-r-{{@index}}">
                                            <ellipse cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" />
                                        </clipPath>
                                        <radialGradient id="pt-male-aura-{{@index}}" cx="50%" cy="52%" r="54%">
                                            <stop offset="0%" stop-color="#f5c694" stop-opacity="0.14" />
                                            <stop offset="55%" stop-color="#a86472" stop-opacity="0.05" />
                                            <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                        </radialGradient>
                                        <!-- Bilobed scrotum volume -->
                                        <radialGradient id="pt-scrotum-grad-{{@index}}" cx="36%" cy="32%" r="68%">
                                            <stop offset="0%" stop-color="#8c5864" stop-opacity="0.72" />
                                            <stop offset="55%" stop-color="#4e2938" stop-opacity="0.82" />
                                            <stop offset="100%" stop-color="#210f1a" stop-opacity="0.92" />
                                        </radialGradient>
                                        <!-- Translucent testicle interior -->
                                        <radialGradient id="pt-testicle-cav-{{@index}}" cx="38%" cy="32%" r="68%">
                                            <stop offset="0%" stop-color="#764b5d" stop-opacity="0.82" />
                                            <stop offset="55%" stop-color="#3c1f2e" stop-opacity="0.90" />
                                            <stop offset="100%" stop-color="#190b15" stop-opacity="0.96" />
                                        </radialGradient>
                                        <!-- Pearlescent semen reservoir -->
                                        <linearGradient id="pt-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.1">
                                            <stop offset="0%" stop-color="#d8cde0" stop-opacity="0.92" />
                                            <stop offset="30%" stop-color="#ffffff" stop-opacity="0.98" />
                                            <stop offset="68%" stop-color="#f7f2fb" stop-opacity="0.94" />
                                            <stop offset="100%" stop-color="#c3b4cf" stop-opacity="0.88" />
                                        </linearGradient>
                                        <!-- Erect 3D Shaft cylindrical shading -->
                                        <linearGradient id="pt-male-shaft-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="#9e5e4e" />
                                            <stop offset="22%" stop-color="#f3c5ab" />
                                            <stop offset="48%" stop-color="#dc997e" />
                                            <stop offset="78%" stop-color="#a86252" />
                                            <stop offset="100%" stop-color="#61312c" />
                                        </linearGradient>
                                        <!-- Sculpted 3D Glans radial dome -->
                                        <radialGradient id="pt-male-glans-grad-{{@index}}" cx="36%" cy="28%" r="70%">
                                            <stop offset="0%" stop-color="#ffdce2" />
                                            <stop offset="32%" stop-color="#e5879a" />
                                            <stop offset="72%" stop-color="#ad445d" />
                                            <stop offset="100%" stop-color="#681c32" />
                                        </radialGradient>
                                        <linearGradient id="pt-male-corona-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="#872e45" />
                                            <stop offset="28%" stop-color="#f5aab8" />
                                            <stop offset="56%" stop-color="#cc627a" />
                                            <stop offset="100%" stop-color="#611c30" />
                                        </linearGradient>
                                    </defs>

                                    <!-- Ambient backdrop & floor shadow -->
                                    <ellipse cx="50" cy="72" rx="48" ry="66" fill="url(#pt-male-aura-{{@index}})" />
                                    <ellipse cx="50" cy="137" rx="34" ry="4.5" fill="rgba(0,0,0,0.48)" />

                                    <!-- Sculpted Bilobed Scrotal Sac + Independent Left/Right Testes (pendulum & soft-body jiggle) -->
                                    <g class="pt-jiggle-part pt-scrotum-unit" data-pt-jiggle="scrotum" data-pt-origin="50 78" data-pt-mass="{{physiology.scrotumMass}}" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                        <path class="pt-scrotum-sac" fill="url(#pt-scrotum-grad-{{@index}})"
                                              d="M 34 78 C 20 82 10 96 12 113 C 14 128 24 136 37 135 C 44 134.5 48 130.5 50 127.5 C 52 130.5 56 134.5 63 135 C 76 136 86 128 88 113 C 90 96 80 82 66 78 Z" />
                                        <path d="M 50 86 C 49.6 102 50.4 114 50 127" fill="none" stroke="rgba(16,4,12,0.45)" stroke-width="1.6" stroke-linecap="round" />
                                        <path class="pt-jiggle-gleam" d="M 16.5 103 C 15.5 113 18.5 123 25 129" fill="none" stroke="rgba(255,235,244,0.22)" stroke-width="1.3" stroke-linecap="round" />

                                        <!-- Vas Deferens ascending ducts + animated impulse trail -->
                                        <path class="pt-vas-deferens" d="M 27 89 C 30 78 39 74 44 64 M 73 89 C 70 78 61 74 56 64" />
                                        <path class="pt-vas-pulse" d="M 27 89 C 30 78 39 74 44 64 M 73 89 C 70 78 61 74 56 64" />

                                        <!-- LEFT TESTIS SOFT-BODY JIGGLE UNIT -->
                                        <g class="pt-jiggle-part pt-testis-unit" data-pt-jiggle="testis-l" data-pt-origin="34 86" data-pt-mass="{{physiology.scrotumMass}}" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                            <ellipse cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" fill="url(#pt-testicle-cav-{{@index}})" />
                                            <path class="pt-epididymis" d="M 20 100 C 21 90 28 85 36 87" />
                                            <g clip-path="url(#pt-testis-clip-l-{{@index}})" pointer-events="none">
                                                <rect class="pt-semen-fill" fill="url(#pt-semen-grad-{{@index}})" x="0" y="{{semenFillTop (semenPercent stats)}}" width="54" height="{{semenFillHeight (semenPercent stats)}}" />
                                                {{#if (gt (semenPercent stats) 0)}}
                                                <g class="pt-jiggle-fluid">
                                                    <g class="pt-meniscus-slosh">
                                                        <ellipse class="pt-meniscus-top" cx="32" cy="{{semenFillTop (semenPercent stats)}}" rx="17" ry="2.8" />
                                                        <path class="pt-meniscus-glint" d="M 22 {{subtract (semenFillTop (semenPercent stats)) 0.3}} Q 31 {{add (semenFillTop (semenPercent stats)) 1.2}} 40 {{subtract (semenFillTop (semenPercent stats)) 0.2}}" />
                                                    </g>
                                                    <circle class="pt-fluid-bubble" cx="29" cy="{{add (semenFillTop (semenPercent stats)) 7}}" r="1.1" fill="rgba(255,255,255,0.62)" />
                                                </g>
                                                {{/if}}
                                                <rect x="40" y="84" width="10" height="48" fill="rgba(20,6,18,0.22)" />
                                            </g>
                                            <ellipse class="pt-testicle-wall" cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" fill="none" />
                                            <path class="pt-jiggle-gleam" d="M 23.5 96 C 21.5 102 21.5 109 23.8 115" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.6" stroke-linecap="round" pointer-events="none" />
                                        </g>

                                        <!-- RIGHT TESTIS SOFT-BODY JIGGLE UNIT -->
                                        <g class="pt-jiggle-part pt-testis-unit" data-pt-jiggle="testis-r" data-pt-origin="66 86" data-pt-mass="{{physiology.scrotumMass}}" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                            <ellipse cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" fill="url(#pt-testicle-cav-{{@index}})" />
                                            <path class="pt-epididymis" d="M 80 100 C 79 90 72 85 64 87" />
                                            <g clip-path="url(#pt-testis-clip-r-{{@index}})" pointer-events="none">
                                                <rect class="pt-semen-fill" fill="url(#pt-semen-grad-{{@index}})" x="46" y="{{semenFillTop (semenPercent stats)}}" width="54" height="{{semenFillHeight (semenPercent stats)}}" />
                                                {{#if (gt (semenPercent stats) 0)}}
                                                <g class="pt-jiggle-fluid">
                                                    <g class="pt-meniscus-slosh">
                                                        <ellipse class="pt-meniscus-top" cx="68" cy="{{semenFillTop (semenPercent stats)}}" rx="17" ry="2.8" />
                                                        <path class="pt-meniscus-glint" d="M 58 {{subtract (semenFillTop (semenPercent stats)) 0.3}} Q 67 {{add (semenFillTop (semenPercent stats)) 1.2}} 76 {{subtract (semenFillTop (semenPercent stats)) 0.2}}" />
                                                    </g>
                                                    <circle class="pt-fluid-bubble" style="animation-delay: 1.4s;" cx="71" cy="{{add (semenFillTop (semenPercent stats)) 8}}" r="1.0" fill="rgba(255,255,255,0.58)" />
                                                </g>
                                                {{/if}}
                                                <rect x="77" y="84" width="10" height="48" fill="rgba(20,6,18,0.24)" />
                                            </g>
                                            <ellipse class="pt-testicle-wall" cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" fill="none" />
                                            <path class="pt-jiggle-gleam" d="M 59.5 96 C 57.8 102 58 109 60.2 115" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-linecap="round" pointer-events="none" />
                                        </g>
                                    </g>

                                    <!-- Cast shadow of shaft base onto upper scrotum -->
                                    <ellipse cx="50" cy="84" rx="16" ry="5.5" fill="rgba(12,3,10,0.46)" pointer-events="none" />

                                    <!-- Erect 3D Shaft & Glans (outer cantilever spring-jiggle + secondary glans follow-through) -->
                                    <g class="pt-jiggle-part pt-penis-unit" data-pt-jiggle="penis" data-pt-origin="50 85" data-pt-mass="1.0">
                                        <g class="pt-male-shaft-group" data-pt-action="pulse-male" data-pt-tip="{{physiology.maleTip}}">
                                            <path class="pt-penis-shaft-body" fill="url(#pt-male-shaft-grad-{{@index}})"
                                                  d="M 35.8 84 C 34.8 66 34.5 46 36.2 28 L 63.8 28 C 65.5 46 65.2 66 64.2 84 C 60 88.5 40 88.5 35.8 84 Z" />
                                            <path class="pt-penis-urethra" d="M 50 18 L 50 82" />
                                            <path class="pt-vas-pulse" d="M 50 82 L 50 12" />
                                            <path class="pt-jiggle-gleam" d="M 41.2 31 C 40.4 49 40.6 66 41.4 81" fill="none" stroke="rgba(255,244,238,0.40)" stroke-width="2.6" stroke-linecap="round" />
                                            <path class="pt-shaft-vein" d="M 55.2 33 C 58 45 52.8 58 56.2 71 C 57.4 76 55.2 81 53.5 84" />
                                            <path class="pt-shaft-vein-gloss" d="M 54.5 33 C 57.3 45 52.1 58 55.5 71" />
                                            <path class="pt-shaft-sulcus" d="M 35.6 29.2 Q 50 36.2 64.4 29.2" />
                                            <g class="pt-jiggle-tip">
                                                <path fill="url(#pt-male-corona-grad-{{@index}})" stroke="rgba(85,24,38,0.45)" stroke-width="0.7"
                                                      d="M 33.4 25.4 C 33.4 30.8 40.5 33.6 50 33.6 C 59.5 33.6 66.6 30.8 66.6 25.4 C 66.6 21.8 59.5 20.4 50 20.4 C 40.5 20.4 33.4 21.8 33.4 25.4 Z" />
                                                <path class="pt-penis-glans-body" fill="url(#pt-male-glans-grad-{{@index}})"
                                                      d="M 50 2.5 C 59.2 2.5 66.2 12 65.8 24.4 C 65.4 29.4 58.6 31.6 50 31.6 C 41.4 31.6 34.6 29.4 34.2 24.4 C 33.8 12 40.8 2.5 50 2.5 Z" />
                                                <path class="pt-jiggle-gleam" d="M 40.5 11.4 C 42.4 7.2 46.2 5.4 48.6 6.8 C 45.2 10.2 43.2 15.8 42.4 21.4 C 39.8 20.2 39.2 14.8 40.5 11.4 Z" fill="rgba(255,248,252,0.56)" />
                                                <path d="M 37.5 27.6 Q 50 31.2 61.5 27.6" fill="none" stroke="rgba(255,235,242,0.44)" stroke-width="1.15" stroke-linecap="round" />
                                                <path class="pt-shaft-meatus" d="M 50 5.5 L 50 11" />
                                                {{#if (gt (semenPercent stats) 55)}}
                                                <circle class="pt-penis-precum" cx="50" cy="4.4" r="2.2" />
                                                <circle cx="49.3" cy="3.8" r="0.7" fill="#ffffff" />
                                                {{/if}}
                                            </g>
                                        </g>
                                    </g>
                                    <!-- Haptic click / prostate-coupled twitch ring -->
                                    <circle class="pt-haptic-ring pt-haptic-ring-male" cx="50" cy="22" r="14" />
                                    <circle class="pt-touch-ripple" cx="50" cy="70" r="8" />
                                </svg>
                            </div>
                            <div class="pt-male-footer">
                                <span class="pt-semen-chip">{{semenPercent stats}}%</span>
                                <div class="pt-cooldown-track">
                                    <div class="pt-cooldown-fill" style="width: {{#if (gt stats.refractory_minutes 0)}}{{divide (multiply (subtract stats.refractory_total stats.refractory_minutes) 100) stats.refractory_total}}{{else}}100{{/if}}%"></div>
                                </div>
                            </div>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Semen & Fertility</h4>
                                {{#if (gt stats.refractory_minutes 0)}}
                                    <span class="pt-risk-badge risk-med">Recovery</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-low">Ready</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Volume</span>
                                    <span class="pt-bio-value">
                                        {{#if stats.semen_capacity_ml}}{{stats.semen_ml}} / {{stats.semen_capacity_ml}} ml{{else}}Unknown{{/if}}
                                    </span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{semenPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Sperm</span>
                                    <span class="pt-bio-value">{{maleFertilityLabel stats}} {{#if (maleFertilityPercent stats)}}({{maleFertilityPercent stats}}%){{/if}}</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill pt-fertility-fill" style="width: {{maleFertilityPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cooldown</span>
                                    <span class="pt-bio-value">
                                        {{#if (gt stats.refractory_minutes 60)}}~{{divideRoundUp stats.refractory_minutes 60}} hours{{else if (gt stats.refractory_minutes 0)}}~{{stats.refractory_minutes}} minutes{{else}}Ready{{/if}}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{/if}}

                    {{#if (hasAnalTracking stats)}}
                    <!-- ANAL CANAL, PROSTATE, SPHINCTER & LAYERED 3D PENETRATION -->
                <div class="pt-bio-zone pt-zone-anal {{#if physiology.isAnalPenetrated}}is-penetrated{{/if}} {{#if physiology.isProstateHit}}is-prostate-hit{{/if}} {{#if physiology.evtAnalFillSurge}}evt-fill-surge{{/if}} {{#if physiology.evtAnalThrustIn}}evt-thrust-in{{/if}} {{#if physiology.evtProstateSpike}}evt-prostate-spike{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-anal-vessel" style="--delta-fill-y: {{physiology.analFillDeltaY}}px; --delta-thrust-y: {{physiology.analThrustDeltaY}}px;">
                            <svg class="pt-anal-svg" viewBox="-4 0 108 136" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-anal-clip-{{@index}}">
                                        <path d="M 40 15 C 32 30 24 50 28 80 C 30 95 42 105 45 106 C 48 107 52 107 55 106 C 58 105 70 95 72 80 C 76 50 68 30 60 15 C 55 20 45 20 40 15 Z" />
                                    </clipPath>
                                    <clipPath id="pt-anal-shaft-clip-{{@index}}">
                                        <rect x="20" y="14" width="60" height="119" />
                                    </clipPath>
                                    <radialGradient id="pt-anal-aura-{{@index}}" cx="50%" cy="54%" r="54%">
                                        <stop offset="0%" stop-color="#c084fc" stop-opacity="0.18" />
                                        <stop offset="60%" stop-color="#701a75" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Thick 3D Rectal Wall -->
                                    <linearGradient id="pt-anal-wall-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.15">
                                        <stop offset="0%" stop-color="#9e4ab8" />
                                        <stop offset="26%" stop-color="#ba62cc" />
                                        <stop offset="56%" stop-color="#6b2180" />
                                        <stop offset="86%" stop-color="#3e0d52" />
                                        <stop offset="100%" stop-color="#220530" />
                                    </linearGradient>
                                    <!-- Recessed Cylindrical 3D Cavity -->
                                    <linearGradient id="pt-anal-cav-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#4e1063" />
                                        <stop offset="22%" stop-color="#29073b" />
                                        <stop offset="50%" stop-color="#12021d" />
                                        <stop offset="78%" stop-color="#29073b" />
                                        <stop offset="100%" stop-color="#480f5c" />
                                    </linearGradient>
                                    <!-- Walnut 3D Prostate -->
                                    <radialGradient id="pt-prostate-grad-{{@index}}" cx="36%" cy="32%" r="68%">
                                        <stop offset="0%" stop-color="#ffd0e6" />
                                        <stop offset="36%" stop-color="#f472b6" />
                                        <stop offset="76%" stop-color="#9d174d" />
                                        <stop offset="100%" stop-color="#500724" />
                                    </radialGradient>
                                    <!-- 3D Sphincter Cushions -->
                                    <radialGradient id="pt-sphincter-grad-{{@index}}" cx="35%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#d882e8" />
                                        <stop offset="55%" stop-color="#862e9c" />
                                        <stop offset="100%" stop-color="#3d0b4f" />
                                    </radialGradient>
                                    <!-- Pearlescent Anal Semen Base & Translucent Front Wash -->
                                    <linearGradient id="pt-anal-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.1">
                                        <stop offset="0%" stop-color="#dccae6" stop-opacity="0.92" />
                                        <stop offset="32%" stop-color="#ffffff" stop-opacity="0.97" />
                                        <stop offset="68%" stop-color="#f5ecfa" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#c3acd4" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- Penetrating 3D Phallus Shading -->
                                    <linearGradient id="pt-anal-shaft-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#c98569" />
                                        <stop offset="24%" stop-color="#fbd9c2" />
                                        <stop offset="48%" stop-color="#eeb596" />
                                        <stop offset="78%" stop-color="#c98265" />
                                        <stop offset="100%" stop-color="#874837" />
                                    </linearGradient>
                                    <radialGradient id="pt-anal-glans-skin-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd9db" />
                                        <stop offset="34%" stop-color="#eb8f9a" />
                                        <stop offset="74%" stop-color="#b84c60" />
                                        <stop offset="100%" stop-color="#762336" />
                                    </radialGradient>
                                    <linearGradient id="pt-anal-corona-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#9e3b50" />
                                        <stop offset="28%" stop-color="#f7b2bc" />
                                        <stop offset="56%" stop-color="#d46b7f" />
                                        <stop offset="100%" stop-color="#782436" />
                                    </linearGradient>
                                </defs>

                                <!-- Ambient glow & floor shadow -->
                                <ellipse cx="50" cy="68" rx="48" ry="60" fill="url(#pt-anal-aura-{{@index}})" />
                                <ellipse cx="50" cy="129" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />

                                {{#if (hasProstateTracking stats)}}
                                <!-- Sculpted 3D Walnut Prostate (anterior wall) + Pleasure Nerve Waves -->
                                {{#if (gt stats.prostate_stimulation_pct 45)}}
                                <circle class="pt-prostate-wave" cx="20.5" cy="76" r="11" />
                                <circle class="pt-prostate-wave" cx="20.5" cy="76" r="11" style="animation-delay: 0.9s;" />
                                {{/if}}
                                <g class="pt-jiggle-part" data-pt-jiggle="prostate" data-pt-origin="28 76" data-pt-mass="0.75">
                                    <g class="pt-prostate {{#if (gt stats.prostate_stimulation_pct 45)}}glow{{/if}}" data-pt-action="pulse-prostate" data-pt-tip="{{physiology.prostateTip}}">
                                        <path fill="url(#pt-prostate-grad-{{@index}})"
                                              d="M 27 62 C 19 59 11.5 67.5 12.5 77.5 C 13.5 87.5 22 93.5 28.5 89.5 C 31.8 87.4 31.5 79.5 30 72 C 29.2 68 29 63 27 62 Z" />
                                        <path d="M 20.5 64 C 19 72 20 80 22 87" fill="none" stroke="rgba(90,10,45,0.42)" stroke-width="0.9" stroke-linecap="round" />
                                        <ellipse class="pt-jiggle-gleam" cx="17.2" cy="70.5" rx="2.6" ry="1.4" transform="rotate(-24 17.2 70.5)" fill="rgba(255,245,250,0.62)" stroke="none" />
                                    </g>
                                </g>
                                <circle class="pt-haptic-ring pt-haptic-ring-prostate" cx="20.5" cy="76" r="10" />
                                {{/if}}

                                <!-- Interactive Rectal Wall, Lumen, Folds, Fluid & Penetrating Shaft (unified soft-body jiggle) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="anal" data-pt-origin="50 108" data-pt-mass="0.92">
                                    <g data-pt-action="clench-anal" data-pt-tip="{{physiology.analTip}}">
                                        <path class="pt-anal-wall" fill="url(#pt-anal-wall-grad-{{@index}})"
                                              d="M 36.5 12 C 27 28 19 50 23.2 81.5 C 25.8 98.5 38 109.5 43.5 111.5 C 47.5 113 52.5 113 56.5 111.5 C 62 109.5 74.2 98.5 76.8 81.5 C 81 50 73 28 63.5 12 C 56 17.5 44 17.5 36.5 12 Z" />
                                        <path class="pt-jiggle-gleam" d="M 34 22 C 27 38 23.8 57 26.2 78" fill="none" stroke="rgba(255,225,255,0.34)" stroke-width="1.5" stroke-linecap="round" />
                                        <path class="pt-anal-inner" fill="url(#pt-anal-cav-{{@index}})"
                                              d="M 40 15 C 32 30 24 50 28 80 C 30 95 42 105 45 106 C 48 107 52 107 55 106 C 58 105 70 95 72 80 C 76 50 68 30 60 15 C 55 20 45 20 40 15 Z" />

                                        <!-- Staggered Mucosal Folds (tightness-driven peristaltic squeeze) -->
                                        <g class="pt-anal-fold pt-fold-1">
                                            <path class="pt-rugae-shadow" d="M 33.5 34 Q 50 41.5 66.5 34" />
                                            <path class="pt-rugae-light" d="M 34 32.8 Q 50 40 66 32.8" />
                                        </g>
                                        <g class="pt-anal-fold pt-fold-2">
                                            <path class="pt-rugae-shadow" d="M 27.8 54 Q 50 63.5 72.2 54" />
                                            <path class="pt-rugae-light" d="M 28.2 52.8 Q 50 62 71.8 52.8" />
                                        </g>
                                        <g class="pt-anal-fold pt-fold-3">
                                            <path class="pt-rugae-shadow" d="M 28.8 75 Q 50 83 71.2 75" />
                                            <path class="pt-rugae-light" d="M 29.2 73.8 Q 50 81.6 70.8 73.8" />
                                        </g>
                                        <g class="pt-anal-fold pt-fold-4">
                                            <path class="pt-rugae-shadow" d="M 35 92 Q 50 97.5 65 92" />
                                            <path class="pt-rugae-light" d="M 35.4 90.8 Q 50 96 64.6 90.8" />
                                        </g>

                                        <!-- Sculpted 3D Layered Anal Sphincter Ring Cushions -->
                                        <g class="pt-sphincter-left">
                                            <path class="pt-anal-sphincter-cushion" fill="url(#pt-sphincter-grad-{{@index}})"
                                                  d="M 36.5 104.5 C 33.5 108 35.5 115 43.2 115.6 C 46.5 115.8 49.2 114.2 49.6 111.4 C 46.2 110.8 40.5 108.5 36.5 104.5 Z" />
                                            <path d="M 38.5 109.5 Q 44.5 113 48.2 112.5" fill="none" stroke="rgba(255,235,255,0.34)" stroke-width="1" stroke-linecap="round" />
                                        </g>
                                        <g class="pt-sphincter-right">
                                            <path class="pt-anal-sphincter-cushion" fill="url(#pt-sphincter-grad-{{@index}})"
                                                  d="M 63.5 104.5 C 66.5 108 64.5 115 56.8 115.6 C 53.5 115.8 50.8 114.2 50.4 111.4 C 53.8 110.8 59.5 108.5 63.5 104.5 Z" />
                                            <path d="M 61.5 109.5 Q 55.5 113 51.8 112.5" fill="none" stroke="rgba(255,235,255,0.34)" stroke-width="1" stroke-linecap="round" />
                                        </g>
                                    </g>

                                    <!-- Base Pearlescent Semen Fill (moves & clips cleanly with rectal lumen) -->
                                    <g clip-path="url(#pt-anal-clip-{{@index}})" pointer-events="none">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-anal-liquid" fill="url(#pt-anal-semen-grad-{{@index}})" x="0" y="{{analFillTop stats.anal_fullness_pct}}" width="100" height="{{analFillHeight stats.anal_fullness_pct}}" />
                                        </g>
                                        <rect x="62" y="15" width="16" height="94" fill="rgba(28,4,42,0.20)" />
                                        <rect x="24" y="15" width="7" height="94" fill="rgba(255,255,255,0.10)" />
                                    </g>

                                    {{#if (gt stats.anal_depth_pct 0)}}
                                    <!-- Sculpted 3D Penetrating Phallus (interactive axial thrust/tug + turn-delta thrust-in + micro-bob) -->
                                    <g clip-path="url(#pt-anal-shaft-clip-{{@index}})">
                                        <g class="pt-jiggle-part" data-pt-jiggle="anal-shaft" data-pt-origin="50 118" data-pt-mass="0.95" data-pt-action="clench-anal" data-pt-tip="{{physiology.analTip}}">
                                            <g transform="translate(0, {{analShaftTopY stats}})">
                                                <g class="pt-anal-shaft-motion">
                                                    <path d="M 52 10 C 60.5 11 61 22 60 120 L 44 120 C 43 22 44 11 52 10 Z" fill="rgba(10,1,16,0.42)" />
                                                    <path class="pt-shaft-body" fill="url(#pt-anal-shaft-skin-{{@index}})"
                                                          d="M 42.8 13 C 42 34 42 74 42.4 122 L 57.6 122 C 58 74 58 34 57.2 13 Z" />
                                                    <path class="pt-jiggle-gleam" d="M 45.8 16 L 45.5 118" fill="none" stroke="rgba(255,244,236,0.42)" stroke-width="2.1" stroke-linecap="round" />
                                                    <path class="pt-shaft-vein" d="M 53 19 C 54.8 34 51.2 49 53.6 67 C 55 80 52 94 53.5 110" />
                                                    <path class="pt-shaft-vein-gloss" d="M 52.3 19 C 54.1 34 50.5 49 52.9 67" />
                                                    <path class="pt-shaft-sulcus" d="M 42 13.8 Q 50 18.2 58 13.8" />
                                                    <path fill="url(#pt-anal-corona-skin-{{@index}})" stroke="rgba(90,26,38,0.48)" stroke-width="0.6"
                                                          d="M 40.6 11.4 C 40.6 15 44.8 16.8 50 16.8 C 55.2 16.8 59.4 15 59.4 11.4 C 59.4 9.2 55.2 8.2 50 8.2 C 44.8 8.2 40.6 9.2 40.6 11.4 Z" />
                                                    <path class="pt-shaft-glans" fill="url(#pt-anal-glans-skin-{{@index}})"
                                                          d="M 50 0 C 56 0 59.4 5.4 59 11.4 C 58.6 14 54.8 15.6 50 15.6 C 45.2 15.6 41.4 14 41 11.4 C 40.6 5.4 44 0 50 0 Z" />
                                                    <path class="pt-jiggle-gleam" d="M 44.4 4.6 C 45.6 2.2 48.2 1.6 49.4 2.4 C 47.2 4.4 46 7.4 45.4 10.4 C 43.8 9.6 43.7 6.4 44.4 4.6 Z" fill="rgba(255,248,250,0.58)" />
                                                    <path d="M 42.8 12.4 Q 50 14.8 56.2 12.6" fill="none" stroke="rgba(255,235,240,0.45)" stroke-width="0.85" stroke-linecap="round" />
                                                    <path class="pt-shaft-meatus" d="M 50 1.4 L 50 4.5" />
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                    <path d="M 38 111.2 Q 50 116.2 62 111.2" fill="none" stroke="rgba(236,154,252,0.72)" stroke-width="1.9" stroke-linecap="round" pointer-events="none" />
                                    {{/if}}

                                    <!-- Translucent Foreground Fluid Wash + Live Pendulum Slosh + Bubbles -->
                                    {{#if (gt stats.anal_fullness_pct 0)}}
                                    <g clip-path="url(#pt-anal-clip-{{@index}})" pointer-events="none">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-anal-liquid" fill="url(#pt-anal-semen-grad-{{@index}})" opacity="0.34" x="0" y="{{analFillTop stats.anal_fullness_pct}}" width="100" height="{{analFillHeight stats.anal_fullness_pct}}" />
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse class="pt-meniscus-top" cx="50" cy="{{analFillTop stats.anal_fullness_pct}}" rx="26" ry="3.2" opacity="0.88" />
                                                    <path class="pt-meniscus-glint" d="M 33 {{subtract (analFillTop stats.anal_fullness_pct) 0.3}} Q 47 {{add (analFillTop stats.anal_fullness_pct) 1.6}} 61 {{subtract (analFillTop stats.anal_fullness_pct) 0.2}}" />
                                                </g>
                                                <circle class="pt-fluid-bubble" cx="38" cy="{{add (analFillTop stats.anal_fullness_pct) 8}}" r="1.2" fill="rgba(255,255,255,0.62)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 1.3s;" cx="60" cy="{{add (analFillTop stats.anal_fullness_pct) 12}}" r="1.0" fill="rgba(255,255,255,0.52)" />
                                            </g>
                                        </g>
                                    </g>
                                    {{/if}}
                                </g>
                                <circle class="pt-haptic-ring pt-haptic-ring-canal" cx="50" cy="78" r="12" />
                                <circle class="pt-touch-ripple" cx="50" cy="78" r="8" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Anal</h4>
                                <span class="pt-risk-badge risk-preg">{{clampPercent stats.anal_fullness_pct}}%</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_fullness_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Tightness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_tightness_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_tightness_pct}}%"></div></div>
                                {{#if (gt stats.anal_depth_pct 0)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Depth</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_depth_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_depth_pct}}%"></div></div>
                                {{/if}}
                                {{#if (hasProstateTracking stats)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Prostate</span>
                                    <span class="pt-bio-value">{{clampPercent stats.prostate_stimulation_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.prostate_stimulation_pct}}%"></div></div>
                                {{/if}}
                            </div>
                        </div>
                    </div>
                    {{/if}}

                    {{#if (or (eqi stats.sex "male") (eqi stats.sex "female") (eqi stats.sex "futanari") (eqi stats.sex "futa") (eqi stats.sex "both") (eqi stats.sex "intersex") (eqi stats.sex "hermaphrodite") (gt stats.bladder_fullness_pct 0) (gt stats.urination_need_pct 0) (gt stats.bladder_pressure_pct 0))}}
                    <!-- BLADDER, KIDNEYS, URETERS & MUSCULAR SPHINCTER -->
                <div class="pt-bio-zone pt-zone-bladder {{#if physiology.isBladderStrained}}is-strained{{/if}} {{#if physiology.evtBladderSurge}}evt-bladder-surge{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-bladder-vessel">
                            <svg class="pt-bladder-svg" viewBox="-4 0 108 160" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-bladder-clip-{{@index}}">
                                        <path d="M 50 70 C 66 70 77 81 77 96 C 77 112 66 124 50 124 C 34 124 23 112 23 96 C 23 81 34 70 50 70 Z" />
                                    </clipPath>
                                    <radialGradient id="pt-bladder-aura-{{@index}}" cx="50%" cy="60%" r="52%">
                                        <stop offset="0%" stop-color="#f5c042" stop-opacity="0.16" />
                                        <stop offset="60%" stop-color="#8a5a10" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Bean-shaped Kidneys -->
                                    <radialGradient id="pt-kidney-grad-{{@index}}" cx="36%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#e3a857" />
                                        <stop offset="42%" stop-color="#9e5a22" />
                                        <stop offset="82%" stop-color="#572a10" />
                                        <stop offset="100%" stop-color="#2e1306" />
                                    </radialGradient>
                                    <!-- 3D Detrusor Bladder Outer Wall -->
                                    <radialGradient id="pt-bladder-wall-grad-{{@index}}" cx="34%" cy="28%" r="72%">
                                        <stop offset="0%" stop-color="#c99a3e" />
                                        <stop offset="40%" stop-color="#7c5617" />
                                        <stop offset="78%" stop-color="#3e2a09" />
                                        <stop offset="100%" stop-color="#1e1303" />
                                    </radialGradient>
                                    <!-- Recessed Inner Bladder Cavity -->
                                    <radialGradient id="pt-bladder-cav-{{@index}}" cx="50%" cy="46%" r="58%">
                                        <stop offset="0%" stop-color="#5c4311" />
                                        <stop offset="56%" stop-color="#2e2107" />
                                        <stop offset="100%" stop-color="#130d02" />
                                    </radialGradient>
                                    <!-- Luminous Translucent Golden Urine Fill -->
                                    <linearGradient id="pt-urine-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.18">
                                        <stop offset="0%" stop-color="#d4921c" stop-opacity="0.88" />
                                        <stop offset="28%" stop-color="#ffe785" stop-opacity="0.94" />
                                        <stop offset="62%" stop-color="#f7be38" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#b57410" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- 3D Sphincter Torus -->
                                    <radialGradient id="pt-bladder-sphincter-grad-{{@index}}" cx="36%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#ffe082" />
                                        <stop offset="48%" stop-color="#b87e1e" />
                                        <stop offset="100%" stop-color="#4d3107" />
                                    </radialGradient>
                                </defs>

                                <!-- Ambient glow & floor shadow -->
                                <ellipse cx="50" cy="88" rx="48" ry="64" fill="url(#pt-bladder-aura-{{@index}})" />
                                <ellipse cx="50" cy="154" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />

                                <!-- Urachus (median umbilical ligament) -->
                                <path d="M 50 66 L 50 43" fill="none" stroke="rgba(255,216,115,0.24)" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.5 3" />

                                <!-- Tubular 3-Pass Ureters descending from Renal Hilum to Bladder -->
                                <!-- Tubular 3-Pass Ureters + Animated Golden Peristaltic Boluses + Kidneys -->
                                <g data-pt-action="pulse-bladder" data-pt-tip="{{physiology.kidneyTip}}">
                                    <path class="pt-bladder-ureter-wall" d="M 31 28 C 32 43 37 54 43 69" />
                                    <path class="pt-bladder-ureter-core" d="M 31 28 C 32 43 37 54 43 69" />
                                    <path class="pt-bladder-ureter-gloss" d="M 30.2 29 C 31.2 43 36.2 54 42 68" />
                                    <path class="pt-ureter-flow" d="M 31 28 C 32 43 37 54 43 69" />

                                    <path class="pt-bladder-ureter-wall" d="M 69 28 C 68 43 63 54 57 69" />
                                    <path class="pt-bladder-ureter-core" d="M 69 28 C 68 43 63 54 57 69" />
                                    <path class="pt-bladder-ureter-gloss" d="M 68.2 29 C 67.2 43 62.2 54 56 68" />
                                    <path class="pt-ureter-flow pt-ureter-flow-r" d="M 69 28 C 68 43 63 54 57 69" />

                                    <!-- Bean-shaped 3D Kidneys with Independent Retroperitoneal Cushion Jiggle -->
                                    <g class="pt-jiggle-part pt-bladder-kidney" data-pt-jiggle="kidney-l" data-pt-origin="31 26" data-pt-mass="0.76">
                                        <path fill="url(#pt-kidney-grad-{{@index}})"
                                              d="M 27 8 C 19 7.5 14 15.5 15.5 25 C 17 33.5 23.5 38.5 30 35.5 C 33.2 34 34 29.5 31.4 26.8 C 29.4 24.8 29.4 20.5 31.2 18.2 C 33.4 15.2 31.8 8.3 27 8 Z" />
                                        <path class="pt-jiggle-gleam" d="M 19.5 15 C 17.8 20 18.4 25.5 21 29.5" fill="none" stroke="rgba(255,244,218,0.45)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M 23.5 17.5 C 25.5 20.5 25.5 24.5 23.8 27.5" fill="none" stroke="rgba(255,220,140,0.30)" stroke-width="1" stroke-linecap="round" />
                                    </g>
                                    <g class="pt-jiggle-part pt-bladder-kidney" data-pt-jiggle="kidney-r" data-pt-origin="69 26" data-pt-mass="0.76">
                                        <path fill="url(#pt-kidney-grad-{{@index}})"
                                              d="M 73 8 C 81 7.5 86 15.5 84.5 25 C 83 33.5 76.5 38.5 70 35.5 C 66.8 34 66 29.5 68.6 26.8 C 70.6 24.8 70.6 20.5 68.8 18.2 C 66.6 15.2 68.2 8.3 73 8 Z" />
                                        <path class="pt-jiggle-gleam" d="M 76.5 14 C 79.2 18 80.2 23.5 78.6 28.5" fill="none" stroke="rgba(255,244,218,0.32)" stroke-width="1.3" stroke-linecap="round" />
                                        <path d="M 76.5 17.5 C 74.5 20.5 74.5 24.5 76.2 27.5" fill="none" stroke="rgba(255,220,140,0.30)" stroke-width="1" stroke-linecap="round" />
                                    </g>
                                </g>

                                {{#if (gt stats.bladder_pressure_pct 60)}}
                                <!-- Expanding strain pulse rings under high pressure -->
                                <ellipse class="pt-bladder-strain-ring" cx="50" cy="96.5" rx="34" ry="33" />
                                <ellipse class="pt-bladder-strain-ring" cx="50" cy="96.5" rx="34" ry="33" style="animation-delay: 0.7s;" />
                                {{/if}}

                                <!-- Interactive Detrusor Bladder Body + Urine Fill + Sphincter (outer soft-body jiggle + live slosh + inner tremor) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="bladder" data-pt-origin="50 128" data-pt-mass="{{physiology.bladderMass}}">
                                <g class="pt-bladder-body-group" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.bladderTip}}">
                                    <path class="pt-bladder-wall {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}" fill="url(#pt-bladder-wall-grad-{{@index}})"
                                          d="M 50 64 C 70 64 82 78 82 96 C 82 115 69 129 50 129 C 31 129 18 115 18 96 C 18 78 30 64 50 64 Z" />
                                    <path class="pt-jiggle-gleam" d="M 24.5 89 C 26 75.5 35.5 68 48 67.2" fill="none" stroke="rgba(255,250,224,0.44)" stroke-width="1.8" stroke-linecap="round" />
                                    <path class="pt-bladder-inner" fill="url(#pt-bladder-cav-{{@index}})"
                                          d="M 50 70 C 66 70 77 81 77 96 C 77 112 66 124 50 124 C 34 124 23 112 23 96 C 23 81 34 70 50 70 Z" />
                                    <path class="pt-rugae-shadow" d="M 33 88 Q 50 94 67 88 M 31 100 Q 50 106 69 100 M 35 112 Q 50 117 65 112" />
                                    <path d="M 33.4 86.8 Q 50 92.6 66.6 86.8 M 31.4 98.8 Q 50 104.6 68.6 98.8 M 35.4 110.8 Q 50 115.6 64.6 110.8"
                                          fill="none" stroke="rgba(255,228,150,0.18)" stroke-width="1" stroke-linecap="round" />
                                    <path d="M 41 112 L 59 112 L 50 122 Z" fill="rgba(255,214,110,0.08)" stroke="rgba(255,214,110,0.16)" stroke-width="0.7" />

                                    <!-- Urethral Neck & 3D Muscular Sphincter Torus -->
                                    <path d="M 45.2 127 C 45.2 135 46.8 140 47.6 144 L 52.4 144 C 53.2 140 54.8 135 54.8 127 Z"
                                          fill="url(#pt-bladder-wall-grad-{{@index}})" stroke="rgba(255,224,130,0.5)" stroke-width="1" />
                                    <path d="M 48.2 128 L 49 143 M 51.8 128 L 51 143" fill="none" stroke="rgba(16,10,2,0.58)" stroke-width="1" />
                                    <g class="pt-bladder-sphincter {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}">
                                        <ellipse cx="50" cy="133.5" rx="8.6" ry="4.4" fill="url(#pt-bladder-sphincter-grad-{{@index}})" />
                                        <path d="M 43.8 132 Q 50 130.2 56.2 132" fill="none" stroke="rgba(255,250,224,0.52)" stroke-width="1" stroke-linecap="round" />
                                    </g>

                                    <!-- Luminous Golden 3D Urine Fill + Live Pendulum Slosh + Floating Bubbles -->
                                    <g clip-path="url(#pt-bladder-clip-{{@index}})" pointer-events="none">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-bladder-liquid" fill="url(#pt-urine-grad-{{@index}})" x="0" y="{{subtract 124 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)}}" width="100" height="{{multiply (clampPercent stats.bladder_fullness_pct) 0.54}}" />
                                            {{#if (gt stats.bladder_fullness_pct 0)}}
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse cx="50" cy="{{subtract 124 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)}}" rx="27" ry="3.4" fill="rgba(255,248,200,0.82)" stroke="rgba(255,255,235,0.9)" stroke-width="0.6" />
                                                    <path d="M 35 {{subtract 123.6 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)}} Q 47 {{subtract 125.6 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)}} 59 {{subtract 123.8 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)}}"
                                                          fill="none" stroke="rgba(255,255,255,0.94)" stroke-width="1.35" stroke-linecap="round" />
                                                </g>
                                                <circle class="pt-fluid-bubble" cx="42" cy="{{add (subtract 124 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)) 8}}" r="1.2" fill="rgba(255,255,230,0.68)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 1.2s;" cx="57" cy="{{add (subtract 124 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)) 12}}" r="1.0" fill="rgba(255,255,230,0.55)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 2.3s;" cx="49" cy="{{add (subtract 124 (multiply (clampPercent stats.bladder_fullness_pct) 0.54)) 16}}" r="1.35" fill="rgba(255,255,230,0.48)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <rect x="64" y="68" width="14" height="58" fill="rgba(40,24,2,0.24)" />
                                        <rect x="23" y="68" width="7" height="58" fill="rgba(255,255,220,0.14)" />
                                    </g>
                                </g>
                                </g>

                                {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}
                                <!-- Animated glossy golden teardrop leaking past strained sphincter -->
                                <g class="pt-bladder-drip" pointer-events="none">
                                    <path d="M 50 144 C 50 144 52.3 147.8 52.3 149.4 C 52.3 150.7 51.3 151.7 50 151.7 C 48.7 151.7 47.7 150.7 47.7 149.4 C 47.7 147.8 50 144 50 144 Z" fill="rgba(255,230,115,0.96)" />
                                    <circle cx="49.3" cy="148.8" r="0.65" fill="#ffffff" />
                                </g>
                                {{/if}}
                                <circle class="pt-haptic-ring pt-haptic-ring-bladder" cx="50" cy="96" r="14" />
                                <circle class="pt-touch-ripple" cx="50" cy="96" r="8.5" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Bladder</h4>
                                {{#if (gt stats.urination_need_pct 85)}}
                                    <span class="pt-risk-badge risk-preg">Desperate</span>
                                {{else if (gt stats.urination_need_pct 60)}}
                                    <span class="pt-risk-badge risk-med">Urgent</span>
                                {{else if (gt stats.urination_need_pct 30)}}
                                    <span class="pt-risk-badge risk-low">Filling</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-unknown">Relieved</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.bladder_fullness_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.bladder_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Urge</span>
                                    <span class="pt-bio-value">{{clampPercent stats.urination_need_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.urination_need_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Pressure</span>
                                    <span class="pt-bio-value">{{clampPercent stats.bladder_pressure_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.bladder_pressure_pct}}%"></div></div>
                            </div>
                        </div>
                    </div>
                    {{/if}}
            </div>
            {{/if}}

            <!-- Stats -->
            <div class="pt-stats-grid">
                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-aff)"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.apChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.ap 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.ap) 2}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-aff" style="width: {{divide stats.ap 2}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.ap}}
                        {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.apChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-des)"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg>
                        {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.dpChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.dp 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.dp) 1.5}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-des" style="width: {{divide stats.dp 1.5}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.dp}}
                        {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.dpChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-tru)"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                        {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.tpChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.tp 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.tp) 1.5}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-tru" style="width: {{divide stats.tp 1.5}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.tp}}
                        {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.tpChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-con)"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                        {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.cpChange 0)}}orbit-neg{{else}}orbit-pos{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg"><div class="pt-track-fill fill-con" style="width: {{divide stats.cp 1.5}}%"></div></div>
                    <div class="pt-stat-val">
                        {{stats.cp}}
                        {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.cpChange 0)}}ch-neg{{else}}ch-pos{{/if}}">{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>
            </div>

            <!-- Pills -->
            <div class="pt-pill-row">
                {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                    <div class="pt-pill pill-preg">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Pregnant {{#if stats.days_preg}}({{stats.days_preg}}d){{/if}}
                    </div>
                {{else if (eq (cycleStage stats) "ovulation")}}
                    <div class="pt-pill pill-ovu">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Ovulating
                    </div>
                {{else if (eq (cycleStage stats) "menstruation")}}
                    <div class="pt-pill pill-men">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Period
                    </div>
                {{else if (eq (cycleStage stats) "rut")}}
                    <div class="pt-pill pill-rut">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Rut
                    </div>
                {{else}}
                    <div class="pt-pill pt-empty-pill">--</div>
                {{/if}}

                {{#if (eq stats.last_react 1)}}
                    <div class="pt-pill pill-react-app" style="background: rgba(46, 204, 113, 0.12); color: var(--st-app);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17L4 12"/></svg>
                        Approved
                    </div>
                {{else if (eq stats.last_react 2)}}
                    <div class="pt-pill pill-react-dis" style="background: rgba(231, 76, 60, 0.12); color: var(--st-dis);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        Disapproved
                    </div>
                {{else}}
                    <div class="pt-pill pill-react-neu" style="background: rgba(241, 196, 15, 0.12); color: var(--st-neu);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>
                        Neutral
                    </div>
                {{/if}}
            </div>

                </div>
                {{/each}}
            </div>

        </div>
    </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!--
TEMPLATE VARIABLES (tabbed mode):
- {{characters}}: Array of character objects — each object contains:
  - {{characterName}}: Character name
  - {{currentDate}}: Current date
  - {{bgColor}}: Card background color
  - {{darkerBgColor}}: Darker variant
  - {{stats}}: Flattened stats object containing:
    - {{stats.ap}}, {{stats.dp}}, {{stats.tp}}, {{stats.cp}}
    - {{stats.apChange}}, {{stats.dpChange}}, {{stats.tpChange}}, {{stats.cpChange}} — derived by the renderer from the prior tracker block; never emitted by the LLM
    - {{stats.sex}}: 'female', 'male', 'futanari', 'intersex', 'hermaphrodite', 'both', or 'other'
    - {{stats.cycle_stage_id}}, {{stats.cycle_day}}, {{stats.womb_fullness_pct}}, {{stats.womb_receptivity_pct}}
    - {{stats.cervix_state_id}} (0-7; 7=split), {{stats.breeding_count}}, {{stats.preg}}, {{stats.days_preg}}, {{stats.conception_date}}
    - {{stats.vag_depth_pct}} — current vaginal penetration depth (0-100+; >100 = tip past a split cervix, inside the womb)
    - {{stats.refractory_minutes}}, {{stats.refractory_total}}, {{stats.semen_ml}}, {{stats.semen_capacity_ml}}, {{stats.male_fertility_pct}}
    - {{stats.cup_size}}, {{stats.breast_fullness_pct}}, {{stats.milk_ml}}, {{stats.milk_capacity_ml}}, {{stats.nipple_sensitivity_pct}}, {{stats.lactating}}
  - {{breastGeometry}}: precomputed by the renderer — pathLeft/pathRight, fillTop/Height, apexY/XLeft/XRight, areolaY/R, nippleR, cleavagePath, foldLeftPath/foldRightPath, glossXLeft/XRight/Y/RX/RY, cupLabel
    - {{stats.anal_fullness_pct}}, {{stats.anal_tightness_pct}}, {{stats.anal_depth_pct}} — current anal penetration depth (0-100), {{stats.prostate_stimulation_pct}}
    - {{stats.bladder_fullness_pct}}, {{stats.urination_need_pct}}, {{stats.bladder_pressure_pct}} — bladder fill, felt urge, and holding strain (0-100; all characters)
    - {{stats.last_react}}, {{stats.internal_thought}}
    - {{stats.days_since_first_meeting}}, {{stats.inactive}}, {{stats.inactiveReason}}
-->
`,
  sysPrompt: '## NARRATIVE CHARACTER TRACKER (Pulse Thread)\n\nEmit one tracker per turn: a `worldData` object (`current_date` YYYY-MM-DD, `current_time` 24h HH:MM) and a `characters` array.\n\n### RULES\n\n1. **Full schema, every turn.** Emit every field, always as a `characters` array (even one NPC). No renames, omissions, or shortened forms. Migrate older tracker shapes in history into this schema — never reproduce an old layout.\n2. **Deduce, don\'t blank.** Infer missing values from narrative cues (dialogue, actions, time, lore). Use `0` / `""` / `false` only when there is truly no signal. Preserve biology, anatomy, and `bg` unless the narrative explicitly changes them.\n3. **Never track `{{user}}`.** Drop any `{{user}}` entry silently, even from history. NPCs only.\n4. **Up to 4 active characters**; mark the rest `"inactive": true`.\n5. **Enums are integers**, never strings (`cycle_stage_id`, `cervix_state_id`, `last_react`, `inactiveReason`).\n6. **Don\'t emit derived fields.** The renderer computes stat deltas, bracket labels, and descriptors.\n\n### SCHEMA\n\n{{sim_format}}\n\n### STAT METERS (hard caps)\n\n| Field | Range | Brackets |\n|---|---|---|\n| `ap` Affection | 0-200 | 0-30 Strangers / 31-60 Acquaintances / 61-90 Friends / 91-120 Romantic / 121-150 Steady / 151-180 Committed / 181-200 Devoted |\n| `dp` Desire | 0-150 | 0-25 Cold / 26-50 Warm / 51-75 Interested / 76-100 Aroused / 101-125 Needy / 126-150 Desperate |\n| `tp` Trust | 0-150 | Falls with lies / broken promises; rises with reliability. |\n| `cp` Contempt | 0-150 | Rises when harmed; high cp drags ap/dp/tp down. |\n\nMove +/- per turn, scaled to the moment.\n\n### ENUMS\n\n- `cycle_stage_id`: `0` unknown, `1` menstruation (d1-5), `2` follicular (d6-13), `3` ovulation (d14-16, peak), `4` luteal (d17-28), `5` pregnancy, `6` rut/heat.\n- `cervix_state_id` (closed→open): `0` unknown, `1` sealed, `2` firm, `3` soft, `4` open, `5` dilated, `6` kissed, `7` split (breached — see Split cervix).\n- `last_react`: `0` Neutral, `1` Like/Approve, `2` Dislike/Disapprove.\n- `inactiveReason`: `0` active, `1` Asleep, `2` Comatose, `3` Contempt/refusing, `4` Incapacitated, `5` Death.\n\n### BIOLOGY\n\n`sex` is lowercase `female` (default) | `male` | `futanari` | `other`; preserve unless biology explicitly changes. **Futanari emit both female and male field groups.** Advance `cycle_day` / `days_preg` / `refractory_minutes` as narrative time passes.\n\n**Cycle & womb — female / futanari**\n- `womb_fullness_pct` / `womb_receptivity_pct` — 0-100. Receptivity is high at ovulation/rut and high arousal, low at menstruation or low arousal.\n- `breeding_count` — internal finishes this cycle; increment per internal finish, reset at a new cycle.\n- `vag_depth_pct` — current vaginal penetration depth (0-130). **Transient** (this turn\'s scene, not a lasting state): set each turn from the narrative, `0` when nothing is inside. `100` = hilted against the cervix (sustained 95-100 nudging it tends the cervix toward `6` kissed); above `100` = tip past a **split** cervix inside the womb (max `130`), valid only while `cervix_state_id: 7`.\n\n**Split cervix** (`cervix_state_id: 7` — extreme only):\n- Set `7` only when the narrative explicitly breaches the cervix — oversized/monstrous partner, brute cervical penetration, fertility magic or transformation. **Never set it casually or as a synonym for "open/dilated".**\n- While split: internal finishes add **directly** to `womb_fullness_pct` (ejaculation past the os = full delivery), the conception gate applies aggressively, and `vag_depth_pct` may exceed 100.\n- Split persists until healed or rested (medical care, recovery time, healing magic); then return to the appropriate 1-5 state. Repeated splitting may leave the cervix defaulting to `4` open.\n\n**Conception & pregnancy** (two stages):\n- `conceived: true` — fertilized but not showing. Auto-set by the engine when `womb_fullness_pct > 85%` in a fertile window (ovulation/rut/luteal d≤19), automatic at 100%. **Once true, preserve every turn until pregnancy is confirmed — never revert.**\n- `preg: true` — pregnancy confirmed (test, reveal, missed period, showing). Also set `cycle_stage_id: 5`, `cervix_state_id: 1`, advance `days_preg` daily, preserve `conception_date`.\n- Neither: all conception/pregnancy fields at defaults.\n\n**Breast & lactation — female / futanari** (defaults unless pregnant/postpartum/lactating):\n- `cup_size` — `AA` / `A`–`K`. Cues: flat/tiny→`AA`, petite→`A`, B→`B`, handful→`C`, full→`D`, DD→`DD`, heavy→`F`–`G`, huge→`H`+. UK doubled letters (`FF`/`GG`/…) alias up. Set on first appearance; preserve unless biology changes (puberty, magic, surgery) — **not** with arousal or engorgement.\n- `breast_fullness_pct` — 0-100 engorgement vs. cup. Rises with pregnancy/arousal/milk buildup; drops after nursing/pumping.\n- `milk_ml` / `milk_capacity_ml` — stored vs. max (combined ~100-600 ml). `0` when not lactating.\n- `nipple_sensitivity_pct` — 0-100; rises with arousal/hormones/stimulation, falls fast when it stops.\n- `lactating` — `true` once production begins (mid-to-late pregnancy onward).\n\n**Refractory & semen — male / futanari** (`0` for others):\n- `refractory_minutes` — minutes until ready (`0` = ready); decrement with time. `refractory_total` — length of the current period (`0` if none).\n- `semen_ml` / `semen_capacity_ml` — current vs. max; drops after ejaculation, recovers with rest/arousal.\n- `male_fertility_pct` — 0-100; adjust for rut, recovery, fatigue, magic.\n\n**Anal — all characters** (defaults if no anal content):\n- `anal_fullness_pct` — 0-100 volume inside; rises with insertion/ejaculation, falls with withdrawal/cleanup.\n- `anal_tightness_pct` — 0-100 sphincter resistance; `100` = virgin-tight, drops with use/lube/arousal, recovers with rest.\n- `anal_depth_pct` — 0-100 current penetration depth; `100` = fully hilted. **Transient** like `vag_depth_pct`: set each turn, `0` after withdrawal. Prostate stimulation climbs when depth exceeds ~70.\n- `prostate_stimulation_pct` — 0-100 active stimulation; rises with prostate-angled pressure, falls fast when it stops. `0` without a prostate.\n\n**Bladder & urination — all characters** (defaults if no bladder content):\n- `bladder_fullness_pct` — 0-100 physical fill; rises with fluid intake and time since last voiding, drops sharply after urinating.\n- `urination_need_pct` — 0-100 felt urge; generally tracks fullness but bends with state — dulled by arousal, distraction, or sleep, spiked by triggers (running water, cold, laughter, abdominal pressure).\n- `bladder_pressure_pct` — 0-100 holding strain against the sphincter; climbs while actively holding back a strong urge, spikes with laughter, sneezing, or impact, falls to `0` once voided or relieved. High need with high pressure reads as squirming, leg-crossing, fidgeting.\n\n### OTHER FIELDS\n\n- `internal_thought` — one short first-person sentence of current inner monologue; refresh every turn.\n- `days_since_first_meeting` — in-world days since first meeting `{{user}}`.\n- `inactive` / `inactiveReason` — set when asleep, comatose, dead, refusing engagement, or off-scene.\n- `bg` — hex color matching the character\'s vibe; preserve once chosen.\n',
  customFields: [
    {
      key: "ap",
      description: "[number] Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "[number] Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "[number] Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "[number] Contempt Points (0-150)"
    },
    {
      key: "sex",
      description: "[string] Character sex (lowercase): 'female', 'male', 'futanari', or 'other'. Primary gate for biological panels; preserve from prior state unless explicitly changed."
    },
    {
      key: "cycle_stage_id",
      description: "[number] Fertility stage enum: 0=unknown, 1=menstruation, 2=follicular, 3=ovulation, 4=luteal, 5=pregnancy, 6=rut. Preserve and advance with narrative time. Renderer maps to a display label."
    },
    {
      key: "cycle_day",
      description: "[number] Current cycle day (1-28 or species-specific length). Used for fertility ring positioning; preserve and advance when narrative time passes."
    },
    {
      key: "womb_fullness_pct",
      description: "[number] Womb fullness (0-100). Reflects internal contents; preserve unless narrative events change it. Use 0 when not applicable."
    },
    {
      key: "womb_receptivity_pct",
      description: "[number] Womb receptivity / primed state (0-100). High during ovulation/rut and heavy arousal; low during menstruation or low arousal. Use 0 when not applicable."
    },
    {
      key: "cervix_state_id",
      description: "[number] Cervix openness enum (most closed → most open): 0=unknown, 1=sealed, 2=firm, 3=soft, 4=open, 5=dilated, 6=kissed, 7=split (breached wall — extreme scenarios only). Renderer maps to a display label."
    },
    {
      key: "vag_depth_pct",
      description: "[number] Current vaginal penetration depth (0-130). 100 = hilted against the cervix; values above 100 only while cervix_state_id=7 (tip past the split os inside the womb). Transient: reflect the current scene turn and reset to 0 after withdrawal."
    },
    {
      key: "cup_size",
      description: "[string] Uppercase cup letter — one of 'AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G', 'H', 'I', 'J', 'K'. UK doubled letters FF/GG/HH/II/JJ accepted as aliases. The renderer scales the breast SVG silhouette (width, depth, underbreast hang) to match. Establish on first appearance from narrative cues; preserve across turns unless biology changes (puberty, magic, surgery). Empty defaults to a C-cup visual."
    },
    {
      key: "breast_fullness_pct",
      description: "[number] Breast engorgement (0-100) relative to cup capacity. Rises with pregnancy, arousal (mild), and milk accumulation. Drops after nursing/pumping. Independent of cup_size — modulates fullness within the established anatomy."
    },
    {
      key: "milk_ml",
      description: "[number] Stored milk volume in ml (0 to milk_capacity_ml). Rises with lactation production over time; drops sharply after feeding/pumping. 0 when not lactating."
    },
    {
      key: "milk_capacity_ml",
      description: "[number] Maximum milk storage capacity in ml. Preserve once established. Typical combined-breast range ~100-600 ml. 0 when not lactating."
    },
    {
      key: "nipple_sensitivity_pct",
      description: "[number] Active nipple sensitivity (0-100). Rises with arousal, pregnancy hormones, nursing latch, cold, or direct stimulation. Falls quickly when stimulation stops."
    },
    {
      key: "lactating",
      description: "[boolean] Active milk production. Flips true mid-to-late pregnancy onward, or any other established lactation state."
    },
    {
      key: "breeding_count",
      description: "[number] Internal ejaculations this cycle. Increment after each internal finish; preserve between turns; reset at the start of a new cycle."
    },
    {
      key: "preg",
      description: "[boolean] Visible pregnancy status. When true, also set cycle_stage_id=5 and cervix_state_id=1 (unless labor)."
    },
    {
      key: "conceived",
      description: "[boolean] Silent fertilization flag — set true by the engine's conception gate when womb_fullness_pct exceeds 85% during a fertile window (auto at 100%). Preserve true once set until pregnancy is narratively confirmed and preg flips to true."
    },
    {
      key: "days_preg",
      description: "[number] Days pregnant. 0 when not pregnant. Advance with narrative date/time."
    },
    {
      key: "conception_date",
      description: "[string] Date of conception (YYYY-MM-DD). Preserve once known; empty otherwise."
    },
    {
      key: "refractory_minutes",
      description: "[number] Minutes remaining until ready. 0 = ready / not applicable. Decrement as narrative time passes."
    },
    {
      key: "refractory_total",
      description: "[number] Total minutes of the current refractory period. 0 when not in refractory."
    },
    {
      key: "semen_ml",
      description: "[number] Current semen volume in ml (0 to semen_capacity_ml). Drops after ejaculation; recovers with rest/arousal. 0 when not applicable."
    },
    {
      key: "semen_capacity_ml",
      description: "[number] Maximum semen capacity in ml. Preserve unless biology changes. 0 when not applicable."
    },
    {
      key: "male_fertility_pct",
      description: "[number] Sperm count / fertility level (0-100). Adjust for biological state, rut, recovery, fatigue, magic. 0 when not applicable."
    },
    {
      key: "anal_fullness_pct",
      description: "[number] Volume inside the anal canal (0-100). Rises with insertion/ejaculation, falls with withdrawal/expulsion/cleanup. Preserve between turns. 0 when no anal content."
    },
    {
      key: "anal_tightness_pct",
      description: "[number] Sphincter resistance (0-100). 100 = untouched/virgin tight; drops with stretching, sustained use, lubrication, arousal. Recovers with rest. Preserve baseline per character."
    },
    {
      key: "anal_depth_pct",
      description: "[number] Current anal penetration depth (0-100). 100 = fully hilted. Transient: reflect the current scene turn and reset to 0 after withdrawal."
    },
    {
      key: "prostate_stimulation_pct",
      description: "[number] Active prostate stimulation level (0-100). Rises with direct pressure / deep penetration / prostate-angled toys; falls quickly when stimulation stops. 0 for characters without a prostate."
    },
    {
      key: "bladder_fullness_pct",
      description: "[number] Physical bladder fill (0-100). Rises with fluid intake and narrative time since last voiding; drops sharply after urinating. Preserve between turns. 0 when not applicable."
    },
    {
      key: "urination_need_pct",
      description: "[number] Felt urge to urinate (0-100). Generally tracks bladder_fullness_pct but bends with state — dulled by arousal, distraction, or sleep; spiked by triggers like running water, cold, laughter, or abdominal pressure. 0 when not applicable."
    },
    {
      key: "bladder_pressure_pct",
      description: "[number] Holding strain against the urethral sphincter (0-100). Climbs while actively holding back a strong urge; spikes with laughter, sneezing, or impact; falls to 0 once voided or relieved. High values read as squirming, leg-crossing, fidgeting. 0 when not applicable."
    },
    {
      key: "last_react",
      description: "[number] Most recent reaction toward the user: 0=Neutral, 1=Like/Approve, 2=Dislike/Disapprove."
    },
    {
      key: "internal_thought",
      description: "[string] One short first-person sentence capturing the character's current inner monologue. Refresh every turn."
    },
    {
      key: "days_since_first_meeting",
      description: "[number] Total in-world days since first meeting. Increment as narrative dates advance."
    },
    {
      key: "inactive",
      description: "[boolean] Character inactivity flag. Pair with inactiveReason when true."
    },
    {
      key: "inactiveReason",
      description: "[number] Inactivity cause: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death."
    },
    {
      key: "bg",
      description: "[string] Hex color for card background (e.g., #2d1b4e). Preserve across turns once chosen."
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#2d1b4e",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "pulse-thread-tracker.html"
  }
};
// tracker-card-templates/narrative-weave-simtracker.json
var narrative_weave_simtracker_default = {
  templateName: "Narrative Weave SimTracker",
  templateAuthor: "c0re",
  trackerDesc: "A narrative relationship and plot momentum tracker for up to four NPCs plus a separate world and story state.",
  templatePosition: "BOTTOM",
  displayInstructions: "Use the text_messages inline display when narrating in-world SMS or chat exchanges.",
  inlineTemplatesEnabled: true,
  inlineTemplates: [
    {
      insertName: "text_messages",
      insertPurpose: "Render an in-world SMS/chat thread with inbound and outbound bubbles.",
      parameters: [
        {
          name: "contact",
          description: "Contact name, group name, or number shown in the thread header."
        },
        {
          name: "device",
          description: "Optional app/device label such as Messages, Signal, or encrypted chat."
        },
        {
          name: "time",
          description: "Optional header timestamp for the current message moment."
        },
        {
          name: "status",
          description: "Optional delivery/read status shown at the bottom."
        },
        {
          name: "typing",
          description: "Optional name or label for a contact who is currently typing."
        },
        {
          name: "context",
          description: "Optional short thread context, warning, or prior-history note."
        },
        {
          name: "accent",
          description: "Optional hex color for the contact/avatar accent."
        },
        {
          name: "messages",
          description: "Array of message objects. Each object uses side sent/received, text, and optional sender, time, or reaction."
        }
      ],
      htmlContent: "<div class='sst-inline-text-thread' style='display:block;margin:14px 0;max-width:440px;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;line-height:1.35;'><div style='padding:10px;border:1px solid rgba(148,163,184,0.28);border-radius:30px;background:linear-gradient(145deg,#111827 0%,#020617 100%);box-shadow:0 18px 45px rgba(0,0,0,0.34),inset 0 1px 0 rgba(255,255,255,0.08);'><div style='overflow:hidden;border:1px solid rgba(148,163,184,0.18);border-radius:24px;background:radial-gradient(circle at top left,rgba(56,189,248,0.16),transparent 34%),linear-gradient(180deg,#0f172a 0%,#111827 100%);'><div style='display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid rgba(148,163,184,0.16);background:linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02));'><div style='display:flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 34px;border-radius:50%;color:#fff;font-size:12px;font-weight:800;letter-spacing:0.04em;background:linear-gradient(135deg,{{#if accent}}{{accent}}{{else}}#38bdf8{{/if}},#8b5cf6);box-shadow:0 0 0 2px rgba(255,255,255,0.08),0 8px 18px rgba(56,189,248,0.22);'>{{#if contact}}{{initials contact}}{{else}}?{{/if}}</div><div style='min-width:0;flex:1;'><div style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f8fafc;font-size:14px;font-weight:800;'>{{#if contact}}{{contact}}{{else}}Unknown Contact{{/if}}</div><div style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#94a3b8;font-size:11px;font-weight:650;'>{{#if device}}{{device}}{{else}}Messages{{/if}}{{#if context}} · {{context}}{{/if}}</div></div>{{#if time}}<div style='flex:0 0 auto;color:#cbd5e1;font-size:11px;font-weight:700;'>{{time}}</div>{{/if}}</div><div style='display:grid;gap:8px;padding:13px 12px 12px;'>{{#if messages}}{{#each messages}}<div style='display:flex;justify-content:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}flex-end{{else}}flex-start{{/if}};'><div style='max-width:82%;min-width:0;{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}text-align:right;{{/if}}'>{{#if sender}}<div style='margin:0 6px 3px;color:#94a3b8;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;'>{{sender}}</div>{{/if}}<div style='display:inline-block;max-width:100%;padding:9px 11px;border-radius:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}18px 18px 4px 18px{{else}}18px 18px 18px 4px{{/if}};color:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}#ecfeff{{else}}#f8fafc{{/if}};background:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}linear-gradient(135deg,#0891b2,#2563eb){{else}}rgba(30,41,59,0.96){{/if}};border:1px solid {{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}rgba(125,211,252,0.26){{else}}rgba(148,163,184,0.16){{/if}};box-shadow:0 8px 18px rgba(0,0,0,0.18);font-size:13px;overflow-wrap:anywhere;text-align:left;'>{{text}}</div>{{#if (or time reaction)}}<div style='margin:3px 6px 0;color:#64748b;font-size:10px;font-weight:650;'>{{#if time}}{{time}}{{/if}}{{#if reaction}}{{#if time}} · {{/if}}{{reaction}}{{/if}}</div>{{/if}}</div></div>{{/each}}{{else}}<div style='padding:10px;border:1px dashed rgba(148,163,184,0.28);border-radius:14px;color:#94a3b8;font-size:12px;text-align:center;'>No message content supplied.</div>{{/if}}{{#if typing}}<div style='display:flex;align-items:center;gap:6px;color:#94a3b8;font-size:11px;font-weight:650;'><span style='width:7px;height:7px;border-radius:50%;background:#38bdf8;box-shadow:11px 0 0 rgba(56,189,248,0.65),22px 0 0 rgba(56,189,248,0.35);'></span><span style='margin-left:20px;'>{{typing}} is typing…</span></div>{{/if}}{{#if status}}<div style='padding-top:2px;color:#64748b;font-size:10px;font-weight:700;text-align:right;text-transform:uppercase;letter-spacing:0.08em;'>{{status}}</div>{{/if}}</div></div></div></div>"
    }
  ],
  htmlTemplate: `<!-- TEMPLATE NAME: Narrative Weave SimTracker -->
<!-- AUTHOR: c0re -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
  .nw-tracker {
    --nw-bg: color-mix(in srgb, var(--lumiverse-bg, #17171c) 88%, #101116 12%);
    --nw-surface: color-mix(in srgb, var(--lumiverse-fill-subtle, #25262d) 84%, transparent);
    --nw-surface-strong: color-mix(in srgb, var(--lumiverse-fill, #30313a) 88%, transparent);
    --nw-border: var(--lumiverse-border, rgba(255, 255, 255, 0.13));
    --nw-border-hover: var(--lumiverse-border-hover, rgba(255, 255, 255, 0.24));
    --nw-text: var(--lumiverse-text, #f4f4f6);
    --nw-muted: var(--lumiverse-text-muted, #b4b5bd);
    --nw-dim: var(--lumiverse-text-dim, #8a8c96);
    --nw-focus: #5cc8be;
    --nw-world-accent: #d5a84b;
    --nw-ap: #e36d91;
    --nw-dp: #ee8454;
    --nw-tp: #49b8ae;
    --nw-cp: #d15c5c;
    --nw-beneficial: #55c98b;
    --nw-detrimental: #ef6b72;
    width: min(100%, 1100px);
    margin: 14px auto;
    color: var(--nw-text);
    font-family: var(--lumiverse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
    font-size: 14px;
    line-height: 1.45;
  }

  .nw-tracker,
  .nw-tracker * {
    box-sizing: border-box;
  }

  .nw-tracker-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .nw-panel {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--nw-border);
    border-radius: 8px;
    background: var(--nw-bg);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
    transition: border-color 180ms ease, box-shadow 180ms ease, opacity 180ms ease;
  }

  .nw-panel:hover {
    border-color: var(--nw-border-hover);
  }

  .nw-panel[open] {
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.24);
  }

  .nw-world {
    grid-column: 1 / -1;
    border-top: 3px solid var(--nw-world-accent);
  }

  .nw-character {
    --nw-accent: #6a5acd;
    --nw-accent-dark: #423789;
    border-top: 3px solid var(--nw-accent);
  }

  .nw-character > .nw-summary {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--nw-accent) 14%, var(--nw-surface)) 0%,
      transparent 78%
    );
  }

  .nw-character > .nw-summary:hover {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--nw-accent) 20%, var(--nw-surface-strong)) 0%,
      transparent 80%
    );
  }

  .nw-character.nw-inactive {
    opacity: 0.68;
  }

  .nw-character.nw-inactive[open],
  .nw-character.nw-inactive:hover {
    opacity: 0.82;
  }

  .nw-summary {
    position: relative;
    display: grid;
    gap: 7px;
    min-height: 108px;
    padding: 14px 42px 14px 16px;
    cursor: pointer;
    list-style: none;
    user-select: none;
    background: linear-gradient(135deg, var(--nw-surface) 0%, transparent 72%);
  }

  .nw-summary::-webkit-details-marker {
    display: none;
  }

  .nw-summary::after {
    content: "";
    position: absolute;
    top: 20px;
    right: 18px;
    width: 9px;
    height: 9px;
    border-right: 2px solid var(--nw-muted);
    border-bottom: 2px solid var(--nw-muted);
    transform: rotate(45deg);
    transition: transform 180ms ease, border-color 180ms ease;
  }

  .nw-panel[open] > .nw-summary::after {
    transform: rotate(225deg) translate(-2px, -2px);
    border-color: var(--nw-text);
  }

  .nw-summary:hover {
    background: linear-gradient(135deg, var(--nw-surface-strong) 0%, transparent 76%);
  }

  .nw-summary:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--nw-focus) 70%, transparent);
    outline-offset: -3px;
  }

  .nw-hover-tooltip {
    position: absolute;
    z-index: 6;
    padding: 8px 10px;
    visibility: hidden;
    border: 1px solid var(--nw-border-hover);
    border-radius: 7px;
    opacity: 0;
    color: var(--nw-text);
    background: color-mix(in srgb, var(--nw-bg) 96%, #000 4%);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0;
    pointer-events: none;
    text-transform: none;
    transition: opacity 140ms ease, transform 140ms ease, visibility 140ms ease;
  }

  .nw-world-tooltip {
    top: 50%;
    left: 50%;
    width: max-content;
    max-width: calc(100% - 64px);
    transform: translate(-50%, calc(-50% + 4px));
    text-align: center;
  }

  .nw-world:not([open]) > .nw-summary:hover .nw-world-tooltip,
  .nw-world:not([open]) > .nw-summary:focus-visible .nw-world-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translate(-50%, -50%);
  }

  .nw-summary-title {
    min-width: 0;
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--nw-text);
    font-size: 18px;
    font-weight: 750;
    line-height: 1.2;
    letter-spacing: 0;
  }

  .nw-world-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 14px;
  }

  .nw-character-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 10px;
    min-width: 0;
  }

  .nw-turn-updates {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
    min-width: 0;
  }

  .nw-change-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 25px;
    padding: 3px 8px;
    border: 1px solid var(--nw-border);
    border-radius: 999px;
    font-size: 11px;
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
  }

  .nw-change-beneficial {
    color: #9ce4bb;
    border-color: color-mix(in srgb, var(--nw-beneficial) 55%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-beneficial) 14%, transparent);
  }

  .nw-change-detrimental {
    color: #ffabb0;
    border-color: color-mix(in srgb, var(--nw-detrimental) 55%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-detrimental) 14%, transparent);
  }

  .nw-day-chip {
    display: inline-flex;
    align-items: center;
    min-height: 25px;
    padding: 3px 8px;
    border: 1px solid color-mix(in srgb, var(--nw-world-accent) 46%, var(--nw-border));
    border-radius: 999px;
    color: #f0d08d;
    background: color-mix(in srgb, var(--nw-world-accent) 14%, transparent);
    font-size: 12px;
    font-weight: 700;
  }

  .nw-mood {
    color: var(--nw-muted);
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  .nw-thought {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    color: var(--nw-text);
    font-size: 13px;
    font-style: italic;
    line-height: 1.45;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .nw-character[open] > .nw-summary .nw-thought {
    display: block;
    overflow: visible;
    -webkit-line-clamp: unset;
  }

  .nw-thread {
    margin: 0;
    color: var(--nw-text);
    font-size: 14px;
    font-weight: 620;
    overflow-wrap: anywhere;
  }

  .nw-body {
    padding: 0 16px 16px;
    border-top: 1px solid var(--nw-border);
    animation: nw-body-in 180ms ease-out;
  }

  @keyframes nw-body-in {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .nw-section {
    padding-top: 14px;
  }

  .nw-section + .nw-section {
    margin-top: 14px;
    border-top: 1px solid var(--nw-border);
  }

  .nw-section-title {
    margin: 0 0 9px;
    color: var(--nw-dim);
    font-size: 11px;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: 0;
  }

  .nw-meta-grid,
  .nw-path-grid,
  .nw-stat-grid {
    display: grid;
    gap: 8px;
  }

  .nw-meta-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .nw-path-grid,
  .nw-stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nw-field,
  .nw-path,
  .nw-stat {
    min-width: 0;
    padding: 10px;
    border: 1px solid var(--nw-border);
    border-radius: 7px;
    background: var(--nw-surface);
  }

  .nw-stat {
    position: relative;
  }

  .nw-stat:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--nw-focus) 70%, transparent);
    outline-offset: -3px;
  }

  .nw-stat-tooltip {
    inset: 8px;
    display: flex;
    align-items: center;
    transform: translateY(4px);
  }

  .nw-character[open] .nw-stat:hover .nw-stat-tooltip,
  .nw-character[open] .nw-stat:focus-visible .nw-stat-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }

  .nw-field-label,
  .nw-path-label,
  .nw-stat-label {
    display: block;
    margin-bottom: 4px;
    color: var(--nw-dim);
    font-size: 11px;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: 0;
  }

  .nw-field-value,
  .nw-path-value {
    color: var(--nw-text);
    overflow-wrap: anywhere;
  }

  .nw-status-row {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .nw-attire {
    margin-top: 10px;
  }

  .nw-attire .nw-field-value {
    display: block;
    line-height: 1.45;
  }

  .nw-status {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    padding: 4px 9px;
    border: 1px solid var(--nw-border);
    border-radius: 999px;
    color: var(--nw-text);
    background: var(--nw-surface);
    font-size: 12px;
    font-weight: 650;
  }

  .nw-status-active {
    border-color: color-mix(in srgb, #55c48d 50%, var(--nw-border));
    color: #8ce1b2;
  }

  .nw-status-inactive {
    border-color: color-mix(in srgb, #d6a14d 50%, var(--nw-border));
    color: #ecc778;
  }

  .nw-stat-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }

  .nw-stat-value {
    color: var(--nw-text);
    font-size: 15px;
    font-weight: 800;
  }

  .nw-stat-numbers {
    display: inline-flex;
    align-items: baseline;
    justify-content: flex-end;
    gap: 6px;
    white-space: nowrap;
  }

  .nw-stat-delta {
    font-size: 12px;
    font-weight: 850;
  }

  .nw-stat-delta-beneficial {
    color: var(--nw-beneficial);
  }

  .nw-stat-delta-detrimental {
    color: var(--nw-detrimental);
  }

  .nw-stat-status {
    min-height: 34px;
    margin-top: 5px;
    color: var(--nw-muted);
    font-size: 12px;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  .nw-track {
    position: relative;
    height: 7px;
    margin-top: 8px;
    overflow: hidden;
    border-radius: 999px;
    background: color-mix(in srgb, var(--nw-text) 9%, transparent);
  }

  .nw-fill {
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    border-radius: inherit;
    transition: width 280ms ease, left 280ms ease;
  }

  .nw-delta-segment {
    z-index: 2;
    box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.32);
  }

  .nw-delta-beneficial {
    background: var(--nw-beneficial);
  }

  .nw-delta-detrimental {
    background: var(--nw-detrimental);
  }

  .nw-fill-ap {
    background: var(--nw-ap);
  }

  .nw-fill-dp {
    background: var(--nw-dp);
  }

  .nw-fill-tp {
    background: var(--nw-tp);
  }

  .nw-fill-cp {
    background: var(--nw-cp);
  }

  .nw-list {
    display: grid;
    gap: 7px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .nw-list li {
    position: relative;
    padding-left: 15px;
    color: var(--nw-text);
    overflow-wrap: anywhere;
  }

  .nw-list li::before {
    content: "";
    position: absolute;
    top: 0.6em;
    left: 1px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--nw-world-accent);
  }

  .nw-empty {
    color: var(--nw-dim);
    font-style: italic;
  }

  .nw-momentum {
    border-left: 3px solid var(--nw-focus);
  }

  .nw-selected-path {
    border-color: color-mix(in srgb, var(--nw-focus) 50%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-focus) 10%, var(--nw-surface));
  }

  .nw-strategy {
    grid-column: span 2;
  }

  @media (max-width: 720px) {
    .nw-tracker {
      margin: 10px auto;
      font-size: 14px;
    }

    .nw-tracker-grid,
    .nw-meta-grid,
    .nw-path-grid,
    .nw-stat-grid {
      grid-template-columns: 1fr;
    }

    .nw-world {
      grid-column: auto;
    }

    .nw-strategy {
      grid-column: auto;
    }

    .nw-summary {
      min-height: 104px;
      padding: 13px 38px 13px 13px;
    }

    .nw-body {
      padding: 0 13px 13px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nw-tracker *,
    .nw-tracker *::before,
    .nw-tracker *::after {
      animation: none !important;
      transition: none !important;
    }
  }
</style>

<section class="nw-tracker" aria-label="Narrative relationship and plot tracker">
  <div class="nw-tracker-grid">
    <details class="nw-panel nw-world">
      <summary class="nw-summary">
        <div class="nw-world-title">
          <h2 class="nw-summary-title">
            {{#if worldData.part_of_day}}{{worldData.part_of_day}}{{else}}Time of day unknown{{/if}}
          </h2>
          <span class="nw-day-chip">Day {{#if worldData.day_counter}}{{worldData.day_counter}}{{else}}1{{/if}}</span>
        </div>
        <p class="nw-thread">
          {{#if worldData.immediate_narrative_thread}}
            {{worldData.immediate_narrative_thread}}
          {{else}}
            No immediate narrative thread recorded.
          {{/if}}
        </p>
        <span class="nw-hover-tooltip nw-world-tooltip" role="tooltip">
          Date: {{#if worldData.current_date}}{{worldData.current_date}}{{else}}Unknown{{/if}}
          · Time: {{#if worldData.current_time}}{{worldData.current_time}}{{else}}Unknown{{/if}}
        </span>
      </summary>

      <div class="nw-body">
        <section class="nw-section" aria-label="Timeline">
          <h3 class="nw-section-title">Timeline</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">Date</span>
              <span class="nw-field-value">{{#if worldData.current_date}}{{worldData.current_date}}{{else}}Unknown{{/if}}</span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Time</span>
              <span class="nw-field-value">{{#if worldData.current_time}}{{worldData.current_time}}{{else}}Unknown{{/if}}</span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Since first meeting</span>
              <span class="nw-field-value">
                {{#if worldData.days_since_first_meeting}}{{worldData.days_since_first_meeting}}{{else}}0{{/if}} days
              </span>
            </div>
          </div>
        </section>

        <section class="nw-section" aria-label="Narrative weave">
          <h3 class="nw-section-title">Narrative weave</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">Current arc</span>
              <span class="nw-field-value">
                {{#if worldData.current_narrative_arc}}{{worldData.current_narrative_arc}}{{else}}No current arc recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Completed weave</span>
              <span class="nw-field-value">
                {{#if worldData.completed_weave}}{{worldData.completed_weave}}{{else}}No resolved beat recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Parallel action</span>
              <span class="nw-field-value">
                {{#if worldData.parallel_actions}}{{worldData.parallel_actions}}{{else}}None in this scene window.{{/if}}
              </span>
            </div>
          </div>
        </section>

        <section class="nw-section" aria-label="Looming story beats">
          <h3 class="nw-section-title">Looming story beats</h3>
          {{#if worldData.looming_story_beats}}
            <ul class="nw-list">
              {{#each worldData.looming_story_beats}}
                {{#if this}}<li>{{this}}</li>{{/if}}
              {{/each}}
            </ul>
          {{else}}
            <div class="nw-empty">No looming beats recorded.</div>
          {{/if}}
        </section>

        <section class="nw-section nw-momentum" aria-label="Plot momentum">
          <h3 class="nw-section-title">Plot momentum</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">NPC agenda</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.npc_agenda}}{{worldData.plot_momentum.npc_agenda}}{{else}}No NPC agenda recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Scene physics</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.physics}}{{worldData.plot_momentum.physics}}{{else}}Positioning not recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Scene pacing</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.scene_pacing}}{{worldData.plot_momentum.scene_pacing}}{{else}}Steady{{/if}}
              </span>
            </div>
          </div>

          <div class="nw-path-grid" style="margin-top: 8px;">
            <div class="nw-path">
              <span class="nw-path-label">Path A · Default</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_a_default}}
                  {{worldData.plot_momentum.next_path_options.path_a_default}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path B · Conflict</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_b_conflict}}
                  {{worldData.plot_momentum.next_path_options.path_b_conflict}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path C · Action</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_c_action}}
                  {{worldData.plot_momentum.next_path_options.path_c_action}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path D · Twist</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_d_twist}}
                  {{worldData.plot_momentum.next_path_options.path_d_twist}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
          </div>

          <div class="nw-meta-grid" style="margin-top: 8px;">
            <div class="nw-field nw-selected-path">
              <span class="nw-field-label">Selected path</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.selected_path}}{{worldData.plot_momentum.selected_path}}{{else}}Not selected{{/if}}
              </span>
            </div>
            <div class="nw-field nw-strategy">
              <span class="nw-field-label">Strategy reason</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.strategy_reason}}{{worldData.plot_momentum.strategy_reason}}{{else}}No strategy reason recorded.{{/if}}
              </span>
            </div>
          </div>
        </section>
      </div>
    </details>

    {{#each characters}}
      <details
        class="nw-panel nw-character {{#if stats.inactive}}nw-inactive{{/if}}"
        style="--nw-accent: {{bgColor}}; --nw-accent-dark: {{darkerBgColor}};"
      >
        <summary class="nw-summary">
          <div class="nw-character-title">
            <h2 class="nw-summary-title">
              {{#if characterName}}{{characterName}}{{else}}Unnamed NPC{{/if}}
            </h2>
            <div class="nw-turn-updates" aria-label="Changes this turn">
              {{#if (eq stats.reaction 1)}}
                <span class="nw-change-chip nw-change-beneficial" title="Mostly beneficial turn" aria-label="Mostly beneficial turn">👍</span>
              {{else if (eq stats.reaction 2)}}
                <span class="nw-change-chip nw-change-detrimental" title="Mostly detrimental turn" aria-label="Mostly detrimental turn">👎</span>
              {{/if}}
              {{#if stats.apChange}}
                <span class="nw-change-chip {{#if (gt stats.apChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">AP {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
              {{/if}}
              {{#if stats.dpChange}}
                <span class="nw-change-chip {{#if (gt stats.dpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">DP {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
              {{/if}}
              {{#if stats.tpChange}}
                <span class="nw-change-chip {{#if (gt stats.tpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">TP {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
              {{/if}}
              {{#if stats.cpChange}}
                <span class="nw-change-chip {{#if (lt stats.cpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">CP {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
              {{/if}}
            </div>
          </div>
          <div class="nw-mood">
            {{#if stats.mood}}{{stats.mood}}{{else}}Mood not recorded.{{/if}}
          </div>
          <p class="nw-thought">
            {{#if stats.internal_thought}}{{stats.internal_thought}}{{else}}No internal thought recorded.{{/if}}
          </p>
        </summary>

        <div class="nw-body">
          <section class="nw-section" aria-label="Character state">
            <h3 class="nw-section-title">Current state</h3>
            <div class="nw-status-row">
              {{#if stats.inactive}}
                <span class="nw-status nw-status-inactive">
                  {{#if (eq stats.inactive_reason 1)}}😴 Asleep
                  {{else if (eq stats.inactive_reason 2)}}🏥 Comatose
                  {{else if (eq stats.inactive_reason 3)}}😡 Contempt / anger
                  {{else if (eq stats.inactive_reason 4)}}🫠 Incapacitated
                  {{else if (eq stats.inactive_reason 5)}}🪦 Deceased
                  {{else if (eq stats.inactiveReason 1)}}😴 Asleep
                  {{else if (eq stats.inactiveReason 2)}}🏥 Comatose
                  {{else if (eq stats.inactiveReason 3)}}😡 Contempt / anger
                  {{else if (eq stats.inactiveReason 4)}}🫠 Incapacitated
                  {{else if (eq stats.inactiveReason 5)}}🪦 Deceased
                  {{else}}Unavailable{{/if}}
                </span>
              {{else}}
                <span class="nw-status nw-status-active">● Active in scene</span>
              {{/if}}

              <span class="nw-status">
                {{#if (eq stats.reaction 1)}}👍 Positive turn
                {{else if (eq stats.reaction 2)}}👎 Negative turn
                {{else if (eq stats.last_react 1)}}👍 Positive turn
                {{else if (eq stats.last_react 2)}}👎 Negative turn
                {{else}}😐 Neutral turn{{/if}}
              </span>
            </div>

            <div class="nw-field nw-attire">
              <span class="nw-field-label">Attire</span>
              <span class="nw-field-value">
                {{#if stats.attire}}{{stats.attire}}{{else}}Attire not recorded.{{/if}}
              </span>
            </div>
          </section>

          <section class="nw-section" aria-label="Relationship statistics">
            <h3 class="nw-section-title">Relationship meters</h3>
            <div class="nw-stat-grid">
              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Affection Points toward the user, 0-200 hard range; normal per-turn movement -5 to +2.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">AP · Affection</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.apChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.apChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Affection changed by {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}"
                      >{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.ap}}{{stats.ap}}{{else}}0{{/if}} / 200</span>
                  </span>
                </div>
                <div class="nw-stat-status">
                  {{#if stats.ap_status}}{{stats.ap_status}}{{else}}Strangers{{/if}}
                </div>
                <div class="nw-track" role="progressbar" aria-label="Affection points" aria-valuemin="0" aria-valuemax="200" aria-valuenow="{{#if stats.ap}}{{stats.ap}}{{else}}0{{/if}}">
                  {{#if stats.apChange}}
                    {{#if (gt stats.apChange 0)}}
                      <div class="nw-fill nw-fill-ap" style="width: {{divide (subtract stats.ap stats.apChange) 2}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Affection gained: +{{stats.apChange}}" style="left: {{divide (subtract stats.ap stats.apChange) 2}}%; width: {{divide stats.apChange 2}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-ap" style="width: {{divide stats.ap 2}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Affection lost: {{abs stats.apChange}}" style="left: {{divide stats.ap 2}}%; width: {{divide (abs stats.apChange) 2}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-ap" style="width: {{divide stats.ap 2}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Desire Points, 0-150 hard range; move in 5-point increments with absolute per-turn change -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">DP · Desire</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.dpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.dpChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Desire changed by {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}"
                      >{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.dp}}{{stats.dp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">
                  {{#if stats.dp_status}}{{stats.dp_status}}{{else}}Not feeling the heat{{/if}}
                </div>
                <div class="nw-track" role="progressbar" aria-label="Desire points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.dp}}{{stats.dp}}{{else}}0{{/if}}">
                  {{#if stats.dpChange}}
                    {{#if (gt stats.dpChange 0)}}
                      <div class="nw-fill nw-fill-dp" style="width: {{divide (subtract stats.dp stats.dpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Desire gained: +{{stats.dpChange}}" style="left: {{divide (subtract stats.dp stats.dpChange) 1.5}}%; width: {{divide stats.dpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-dp" style="width: {{divide stats.dp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Desire lost: {{abs stats.dpChange}}" style="left: {{divide stats.dp 1.5}}%; width: {{divide (abs stats.dpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-dp" style="width: {{divide stats.dp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Trust Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">TP · Trust</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.tpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.tpChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Trust changed by {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}"
                      >{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.tp}}{{stats.tp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">Trust toward the player character.</div>
                <div class="nw-track" role="progressbar" aria-label="Trust points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.tp}}{{stats.tp}}{{else}}0{{/if}}">
                  {{#if stats.tpChange}}
                    {{#if (gt stats.tpChange 0)}}
                      <div class="nw-fill nw-fill-tp" style="width: {{divide (subtract stats.tp stats.tpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Trust gained: +{{stats.tpChange}}" style="left: {{divide (subtract stats.tp stats.tpChange) 1.5}}%; width: {{divide stats.tpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-tp" style="width: {{divide stats.tp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Trust lost: {{abs stats.tpChange}}" style="left: {{divide stats.tp 1.5}}%; width: {{divide (abs stats.tpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-tp" style="width: {{divide stats.tp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Contempt Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">CP · Contempt</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.cpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.cpChange 0)}}nw-stat-delta-detrimental{{else}}nw-stat-delta-beneficial{{/if}}"
                        title="Contempt changed by {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}"
                      >{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.cp}}{{stats.cp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">Contempt toward the player character.</div>
                <div class="nw-track" role="progressbar" aria-label="Contempt points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.cp}}{{stats.cp}}{{else}}0{{/if}}">
                  {{#if stats.cpChange}}
                    {{#if (gt stats.cpChange 0)}}
                      <div class="nw-fill nw-fill-cp" style="width: {{divide (subtract stats.cp stats.cpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Contempt increased: +{{stats.cpChange}}" style="left: {{divide (subtract stats.cp stats.cpChange) 1.5}}%; width: {{divide stats.cpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-cp" style="width: {{divide stats.cp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Contempt decreased: {{abs stats.cpChange}}" style="left: {{divide stats.cp 1.5}}%; width: {{divide (abs stats.cpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-cp" style="width: {{divide stats.cp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>
            </div>
          </section>
        </div>
      </details>
    {{else}}
      <div class="nw-panel nw-field nw-empty">No NPC characters are currently tracked.</div>
    {{/each}}
  </div>
</section>
<!-- CARD_TEMPLATE_END -->

<!--
TEMPLATE VARIABLES:
- {{worldData.*}}: Structured world and plot momentum state.
- {{characters}}: Up to four normalized NPC character records.
- {{characterName}}: NPC name.
- {{bgColor}} / {{darkerBgColor}}: Character color and darker variant.
- {{stats.*}}: Character fields, statuses, and relationship values.
- {{stats.apChange}} / {{stats.dpChange}} / {{stats.tpChange}} / {{stats.cpChange}}: Renderer-derived changes from the previous tracker turn.
-->
`,
  sysPrompt: `## NARRATIVE WEAVE SIMTRACKER

Maintain NPC relationships and separate world/story state. Carry previous values forward unless narrative events justify changes.

## Output Contract

1. Write the narrative first, then exactly one final \`<tracker type="sim">...</tracker>\` block.
2. Put valid JSON inside using \`{ "worldData": { ... }, "characters": [ ... ] }\`.
3. Emit the complete schema every turn. Never omit fields, reset unknowns, add another tracker, or output separate Plot Momentum prose.
4. Preserve values when uncertain. Delete invalid player entries instead.

## NPC Scope and Fields

- \`characters\` contains independently controlled NPCs only, maximum 4. {{user}} is the human-controlled player character, never an NPC.
- Never track {{user}}, the resolved user display name, active player persona, or any alias of that identity. Do not create a card, mood, attire, thoughts, inactivity, reaction, or relationship stats for the player.
- Remove any player entry inherited from an earlier tracker. Never rename or replace it. If no NPC qualifies, emit \`"characters": []\`.
- Every NPC must include: \`name\`, \`mood\`, \`inactive\`, \`inactive_reason\`, \`internal_thought\`, \`attire\`, \`bg\`, \`reaction\`, \`ap\`, \`ap_status\`, \`dp\`, \`dp_status\`, \`tp\`, and \`cp\`.
- \`name\`: NPC name only.
- \`mood\`: current mood in the NPC's own words, answering "What is your mood?"
- \`internal_thought\`: current thoughts/feelings, no asterisks, maximum 3 sentences.
- \`attire\`: exhaustive list of all worn outerwear, top, bottom, underwear, accessories, and footwear. Give every exact item, color, and material. This list is complete and authoritative; anything absent is not worn. Preserve it unless clothing changes in the narrative.
- \`inactive\`: true only when unavailable. \`inactive_reason\`: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death. Use 0 when active.
- \`bg\`: stable six-digit hex color. If the NPC already has a per-character font/text hex color assigned in context, use that exact hex value for \`bg\`; do not choose a different color. Otherwise choose a stable color based on appearance, personality, theme, or narrative energy.

Before output, verify every \`characters\` object is an independently controlled NPC. Player exclusion overrides history, scene presence, point of view, and state preservation.

## Turn Reaction

\`reaction\` is this turn's aggregate meter temperature. Recalculate it from changes against the immediately previous tracker:

- AP/DP/TP increase = beneficial; decrease = detrimental.
- CP is inverse: decrease = beneficial; increase = detrimental.
- Consider both number of changed meters and magnitude/narrative significance.
- \`1\` = mostly beneficial; \`2\` = mostly detrimental; \`0\` = unchanged, balanced, neutral, or unclear.
- Never carry reaction forward by default. Friendly dialogue or mood without an actual meter change still gives \`reaction: 0\`.

## Relationship Meters

Clamp every value to its range after updating. Standard events use standard movement; reserve large swings for rare major events.

### AP - Affection toward {{user}}

- Range 0-200. Moves VERY slowly; normal per-turn movement is -5 to +2.
- Recalculate \`ap_status\` from \`ap\` every turn using only these exact strings:
  - 0-30: \`Strangers\`
  - 31-60: \`Acquaintances\`
  - 61-90: \`Good Friends\`
  - 91-120: \`Romantic Interest\`
  - 121-150: \`Going Steady\`
  - 151-180: \`Committed Relationship\`
  - 181-200: \`Devoted Partner\`

### DP - Sexual attraction

- Range 0-150. Move in 5-point increments; absolute per-turn limit -50 to +50. A 25-point change is standard for a strong relevant event.
- Recalculate \`dp_status\` from \`dp\` every turn using only these exact strings:
  - 0-25: \`Not feeling the heat\`
  - 26-50: \`A smoldering flame builds\`
  - 51-75: \`Starting to feel warm\`
  - 76-100: \`Body's burning up!\`
  - 101-125: \`A desperate need presents\`
  - 126-150: \`Pliable in the lustful hunger\`

### TP - Trust in {{user}}

- Range 0-150. Normal movement -5 to +2; absolute limit -50 to +50.
- Higher trust supports openness, belief, fault admission, and reliance. Lies, manipulation, cheating, betrayal, and broken promises reduce it.

### CP - Contempt toward {{user}}

- Range 0-150. Normal movement -5 to +2; absolute limit -50 to +50.
- Harm, humiliation, betrayal, and moral disgust raise CP. Good faith, apology, regret, repair, and restitution may lower it. A justified rise may reduce other meters.

## World State

Always include every \`worldData\` field:

- \`part_of_day\`: exactly \`🌅 Morning\`, \`🌞 Day\`, \`🌇 Evening\`, or \`🌙 Night\`, inferred from context and time.
- \`current_date\`: YYYY-MM-DD with correct calendar rollovers. \`current_time\`: 24-hour HH:MM. Advance either only when narrative time passes.
- \`day_counter\`: starts at 1 and advances with in-world days. \`days_since_first_meeting\`: starts at 0 unless established otherwise and advances with dates.
- \`immediate_narrative_thread\`: urgent active next scene step.
- \`looming_story_beats\`: array of 1-3 concise mid-term consequences or pressures.
- \`current_narrative_arc\`: primary story focus. \`completed_weave\`: most recent resolved beat.
- \`parallel_actions\`: brief off-scene event in the exact same time window as the reply. It may seed future characters, factions, or consequences but cannot slow or hijack the main scene. Use \`""\` during intimate, sexual, or highly emotional scenes.

## Structured Plot Momentum

Always maintain \`worldData.plot_momentum\`:

- \`npc_agenda\`: immediate NPC goals independent of {{user}}.
- \`physics\`: exact positions and location of NPCs and {{user}}.
- \`scene_pacing\`: exactly \`Slow Burn\`, \`Steady\`, or \`High Momentum\`.
- \`next_path_options\`: include all four keys:
  - \`path_a_default\`: obvious next NPC step.
  - \`path_b_conflict\`: NPC-created friction, resistance, or disagreement.
  - \`path_c_action\`: physical movement, escalation, or NPC/environment shift.
  - \`path_d_twist\`: unexpected revelation, interruption, or NPC/environment change.
- \`selected_path\`: \`A\`, \`B\`, \`C\`, \`D\`, or a blend such as \`A+C\`.
- \`strategy_reason\`: brief reason the choice serves NPC goals and maintains or intentionally changes pacing.

Check the previous selected path and options before writing new ones. Execute the selected path if still valid; abandon the prior four only if all are invalid. During sexual or explicit scenes, preserve continuity and do not interrupt.

Path options may contain only NPC actions and environmental changes. Never require, predict, branch from, or describe {{user}}'s future feelings, choices, dialogue, reactions, or actions. NPCs must push their own goals.

Avoid pure \`A\` every turn. If prior \`selected_path\` was \`A\`, raise B/C/D priority for this turn and choose one or blend with A unless continuity makes A unavoidable.

## Inline Text Messages

When narrating SMS/chat, use one single-line inline display: \`[[DISPLAY=text_messages, DATA={contact:"Name", time:"HH:MM", messages:[{side:"received", text:"..."},{side:"sent", text:"..."}], status:"Delivered"}]]\`. Include 3-6 prior bubbles when thread history exists.

## Required Shape and Final Check

{{sim_format}}

The tracker must be the final content. Validate JSON, complete fields, types, caps, exact AP/DP statuses, attire completeness, realistic time, no more than four NPCs, and a freshly calculated reaction. Finally remove any player identity or alias from \`characters\`.
`,
  customFields: [
    {
      key: "name",
      description: "[string] NPC name only. Never use {{user}}, the resolved user display name, the active player persona name, or any alias of the human-controlled player character."
    },
    {
      key: "mood",
      description: `[string] NPC's current mood in their own words, answering "What is your mood?"`
    },
    {
      key: "inactive",
      description: "[boolean] True only when the NPC is unavailable or inactive in the current scene; false otherwise."
    },
    {
      key: "inactive_reason",
      description: "[number] Inactivity enum: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death."
    },
    {
      key: "internal_thought",
      description: "[string] NPC's current thoughts and feelings, maximum 3 sentences, never wrapped in asterisks."
    },
    {
      key: "attire",
      description: "[string] Exhaustive authoritative list of every worn outerwear, top, bottom, underwear, accessory, and footwear item, including each exact item, color, and material. Anything absent is not worn; preserve unchanged until a narrative event changes the NPC's clothing."
    },
    {
      key: "bg",
      description: "[string] Stable six-digit hex color. If the NPC already has an assigned per-character font/text hex color, use that exact value; otherwise choose one from appearance, personality, theme, or narrative energy."
    },
    {
      key: "reaction",
      description: "[number] Recalculate every turn as the aggregate temperature of that turn's meter changes: 1=Mostly beneficial (AP/DP/TP gains and CP reductions dominate), 2=Mostly detrimental (AP/DP/TP losses and CP increases dominate), 0=No changes, balanced changes, or neutral/unclear. Never carry the previous reaction forward by default."
    },
    {
      key: "ap",
      description: "[number] Affection Points toward the user, 0-200 hard range; normal per-turn movement -5 to +2."
    },
    {
      key: "ap_status",
      description: "[string] Exact status recalculated from AP: Strangers, Acquaintances, Good Friends, Romantic Interest, Going Steady, Committed Relationship, or Devoted Partner."
    },
    {
      key: "dp",
      description: "[number] Desire Points, 0-150 hard range; move in 5-point increments with absolute per-turn change -50 to +50."
    },
    {
      key: "dp_status",
      description: "[string] Exact status recalculated from DP: Not feeling the heat, A smoldering flame builds, Starting to feel warm, Body's burning up!, A desperate need presents, or Pliable in the lustful hunger."
    },
    {
      key: "tp",
      description: "[number] Trust Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50."
    },
    {
      key: "cp",
      description: "[number] Contempt Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50."
    },
    {
      key: "worldData.part_of_day",
      description: "[string] Exact time-of-day label inferred from context and current_time: 🌅 Morning, 🌞 Day, 🌇 Evening, or 🌙 Night."
    },
    {
      key: "worldData.current_date",
      description: "[string] Current in-world date in YYYY-MM-DD format, advanced only with narrative time and with correct calendar rollovers."
    },
    {
      key: "worldData.current_time",
      description: "[string] Current in-world time in 24-hour HH:MM format, advanced realistically only when narrative time passes."
    },
    {
      key: "worldData.day_counter",
      description: "[number] Display day counter starting at 1 and advancing with in-world date changes."
    },
    {
      key: "worldData.days_since_first_meeting",
      description: "[number] Number of in-world days since the first meeting, starting at 0 unless established otherwise."
    },
    {
      key: "worldData.immediate_narrative_thread",
      description: "[string] Urgent active next step in the current scene."
    },
    {
      key: "worldData.looming_story_beats",
      description: "[array] One to three concise mid-term consequences or upcoming story pressures."
    },
    {
      key: "worldData.current_narrative_arc",
      description: "[string] Current primary focus of the story."
    },
    {
      key: "worldData.completed_weave",
      description: "[string] Most recent resolved narrative beat."
    },
    {
      key: "worldData.parallel_actions",
      description: "[string] Brief simultaneous off-scene event in the exact current reply window; empty during intimate, sexual, or highly emotional scenes."
    },
    {
      key: "worldData.plot_momentum",
      description: "Structured plot momentum object. Preserve the complete object and all required child fields every turn; never replace it with a prose block."
    },
    {
      key: "worldData.plot_momentum.npc_agenda",
      description: "[string] Immediate goals of NPCs independent of the user."
    },
    {
      key: "worldData.plot_momentum.physics",
      description: "[string] Exact current location and positioning of NPCs and the user."
    },
    {
      key: "worldData.plot_momentum.scene_pacing",
      description: "[string] Exact pacing enum: Slow Burn, Steady, or High Momentum."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_a_default",
      description: "[string] Most obvious next NPC action; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_b_conflict",
      description: "[string] NPC-created friction, resistance, or disagreement; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_c_action",
      description: "[string] Physical movement, escalation, or NPC/environment shift; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_d_twist",
      description: "[string] Unexpected revelation, interruption, or NPC/environment change; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.selected_path",
      description: "[string] Selected path A, B, C, D, or a blend such as A+C; execute the previous selection while it remains valid."
    },
    {
      key: "worldData.plot_momentum.strategy_reason",
      description: "[string] Brief reason the selected path serves NPC goals and follows scene pacing."
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#5b4b8a",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "narrative-weave-simtracker.html",
    renderMode: "tracker",
    maxCharacters: 4,
    presetRevision: 2
  }
};

// src/templatePresets.ts
var PRESETS = [
  {
    id: "bento-style-tracker",
    ...bento_style_tracker_default
  },
  {
    id: "dating-card-template",
    ...dating_card_template_default
  },
  {
    id: "tactical-hud-sidebar-tabs",
    ...tactical_hud_sidebar_tabs_default
  },
  {
    id: "rpg-sidebar-preset",
    ...rpg_sidebar_preset_default
  },
  {
    id: "pulse-thread-tracker",
    ...pulse_thread_tracker_default
  },
  {
    id: "narrative-weave-simtracker",
    ...narrative_weave_simtracker_default
  }
];
function getTemplatePresets() {
  return PRESETS;
}
function mergeTemplatePresets(...sources) {
  const seenIds = new Set;
  const presets = [];
  for (const source of sources) {
    for (const preset of source) {
      if (seenIds.has(preset.id))
        continue;
      seenIds.add(preset.id);
      presets.push(preset);
    }
  }
  return presets;
}

// node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = Symbol.for("yaml.alias");
var DOC = Symbol.for("yaml.document");
var MAP = Symbol.for("yaml.map");
var PAIR = Symbol.for("yaml.pair");
var SCALAR = Symbol.for("yaml.scalar");
var SEQ = Symbol.for("yaml.seq");
var NODE_TYPE = Symbol.for("yaml.node.type");
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/yaml/browser/dist/visit.js
var BREAK = Symbol("break visit");
var SKIP = Symbol("skip children");
var REMOVE = Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0;i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0;i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);

class Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, Directives.defaultTags, tags);
  }
  clone() {
    const copy = new Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  atDocument() {
    const res = new Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, Directives.defaultTags);
        break;
    }
    return res;
  }
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name}`, true);
        return false;
    }
  }
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle} ${prefix}`);
    }
    return lines.join(`
`);
  }
}
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root) {
  const anchors = new Set;
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1;; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = new Map;
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length;i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === undefined)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === undefined)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === undefined)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === undefined)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value, arg, ctx) {
  if (Array.isArray(value))
    return value.map((v, i) => toJS(v, String(i), ctx));
  if (value && typeof value.toJSON === "function") {
    if (!ctx || !hasAnchor(value))
      return value.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: undefined };
    ctx.anchors.set(value, data);
    ctx.onCreate = (res) => {
      data.res = res;
      delete ctx.onCreate;
    };
    const res = value.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value === "bigint" && !ctx?.keep)
    return Number(value);
  return value;
}

// node_modules/yaml/browser/dist/nodes/Node.js
class NodeBase {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: new Map,
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res } of ctx.anchors.values())
        onAnchor(res, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
}

// node_modules/yaml/browser/dist/nodes/Alias.js
class Alias extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  resolve(doc, ctx) {
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = undefined;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const { anchors, doc, maxAliasCount } = ctx;
    const source = this.resolve(doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    let data = anchors.get(source);
    if (!data) {
      toJS(source, null, ctx);
      data = anchors.get(source);
    }
    if (data?.res === undefined) {
      const msg = "This should not happen: Alias anchor was not resolved?";
      throw new ReferenceError(msg);
    }
    if (maxAliasCount >= 0) {
      data.count += 1;
      if (data.aliasCount === 0)
        data.aliasCount = getAliasCount(doc, source, anchors);
      if (data.count * data.aliasCount > maxAliasCount) {
        const msg = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(msg);
      }
    }
    return data.res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
}
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";

class Scalar extends NodeBase {
  constructor(value) {
    super(SCALAR);
    this.value = value;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
}
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
  if (isDocument(value))
    value = value.contents;
  if (isNode(value))
    return value;
  if (isPair(value)) {
    const map = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map.items.push(value);
    return map;
  }
  if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
    value = value.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
  let ref = undefined;
  if (aliasDuplicateObjects && value && typeof value === "object") {
    ref = sourceObjects.get(value);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value, tagName, schema.tags);
  if (!tagObj) {
    if (value && typeof value.toJSON === "function") {
      value = value.toJSON();
    }
    if (!value || typeof value !== "object") {
      const node = new Scalar(value);
      if (ref)
        ref.node = node;
      return node;
    }
    tagObj = value instanceof Map ? schema[MAP] : (Symbol.iterator in Object(value)) ? schema[SEQ] : schema[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema, path, value) {
  let v = value;
  for (let i = path.length - 1;i >= 0; --i) {
    const k = path[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = new Map([[k, v]]);
    }
  }
  return createNode(v, undefined, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema,
    sourceObjects: new Map
  });
}
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;

class Collection extends NodeBase {
  constructor(type, schema) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  clone(schema) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema)
      copy.schema = schema;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  addIn(path, value) {
    if (isEmptyPath(path))
      this.add(value);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value);
      else if (node === undefined && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : undefined;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  setIn(path, value) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value);
      else if (node === undefined && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str, indent, comment) => str.endsWith(`
`) ? indentComment(comment, indent) : comment.includes(`
`) ? `
` + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text.length <= endStep)
    return text;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = undefined;
  let prev = undefined;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch;ch = text[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === `
`) {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text, i, indent.length);
      end = i + indent.length + endStep;
      split = undefined;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== `
` && prev !== "\t") {
        const next = text[i + 1];
        if (next && next !== " " && next !== `
` && next !== "\t")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = undefined;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "\t") {
            prev = ch;
            ch = text[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = undefined;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text;
  if (onFold)
    onFold();
  let res = text.slice(0, folds[0]);
  for (let i = 0;i < folds.length; ++i) {
    const fold = folds[i];
    const end = folds[i + 1] || text.length;
    if (fold === 0)
      res = `
${indent}${text.slice(0, end)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text[fold]}\\`;
      res += `
${indent}${text.slice(fold + 1, end)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text[start];
  while (ch === " " || ch === "\t") {
    if (i < start + indent) {
      ch = text[++i];
    } else {
      do {
        ch = text[++i];
      } while (ch && ch !== `
`);
      end = i;
      start = i + 1;
      ch = text[start];
    }
  }
  return end;
}

// node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock) => ({
  indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start = 0;i < strLen; ++i) {
    if (str[i] === `
`) {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value, ctx) {
  const json = JSON.stringify(value);
  if (ctx.options.doubleQuotedAsJSON)
    return json;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str = "";
  let start = 0;
  for (let i = 0, ch = json[i];ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str += json.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str += json.slice(start, i);
            const code = json.substr(i + 2, 4);
            switch (code) {
              case "0000":
                str += "\\0";
                break;
              case "0007":
                str += "\\a";
                break;
              case "000b":
                str += "\\v";
                break;
              case "001b":
                str += "\\e";
                break;
              case "0085":
                str += "\\N";
                break;
              case "00a0":
                str += "\\_";
                break;
              case "2028":
                str += "\\L";
                break;
              case "2029":
                str += "\\P";
                break;
              default:
                if (code.substr(0, 2) === "00")
                  str += "\\x" + code.substr(2);
                else
                  str += json.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json.slice(start, i) + `

`;
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str += `
`;
              i += 2;
            }
            str += indent;
            if (json[i + 2] === " ")
              str += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start ? str + json.slice(start) : json;
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes(`
`) || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value.includes('"');
    const hasSingle = value.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
  if (!value)
    return literal ? `|
` : `>
`;
  let chomp;
  let endStart;
  for (endStart = value.length;endStart > 0; --endStart) {
    const ch = value[endStart - 1];
    if (ch !== `
` && ch !== "\t" && ch !== " ")
      break;
  }
  let end = value.substring(endStart);
  const endNlPos = end.indexOf(`
`);
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value = value.slice(0, -end.length);
    if (end[end.length - 1] === `
`)
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0;startEnd < value.length; ++startEnd) {
    const ch = value[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === `
`)
      startNlPos = startEnd;
    else
      break;
  }
  let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value = value.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
  if (implicitKey && value.includes(`
`) || inFlow && /[[\]{},]/.test(value)) {
    return quotedString(value, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
    return implicitKey || inFlow || !value.includes(`
`) ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes(`
`)) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value)) {
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str = value.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: new Set,
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = undefined;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = undefined;
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str === "" ? "?" : explicitKey ? `? ${str}` : str;
    }
  } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
    str = `? ${str}`;
    if (keyComment && !keyCommentDone) {
      str += lineComment(str, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
    str = `? ${str}
${indent}:`;
  } else {
    str = `${str}:`;
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value)) {
    vsb = !!value.spaceBefore;
    vcb = value.commentBefore;
    valueComment = value.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value && typeof value === "object")
      value = doc.createNode(value);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value))
    ctx.indentAtStart = str.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? `
` : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === `
` && valueComment)
        ws = `

`;
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf(`
`);
    const hasNewline = nl0 !== -1;
    const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === `
`) {
    ws = "";
  }
  str += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str += lineComment(str, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str;
}

// node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map, value) {
  value = ctx && isAlias(value) ? value.resolve(ctx.doc) : value;
  if (isSeq(value))
    for (const it of value.items)
      mergeValue(ctx, map, it);
  else if (Array.isArray(value))
    for (const it of value)
      mergeValue(ctx, map, it);
  else
    mergeValue(ctx, map, value);
}
function mergeValue(ctx, map, value) {
  const source = ctx && isAlias(value) ? value.resolve(ctx.doc) : value;
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value] of srcMap) {
    if (map instanceof Map) {
      if (!map.has(key))
        map.set(key, value);
    } else if (map instanceof Set) {
      map.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
      Object.defineProperty(map, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map;
}

// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map instanceof Map) {
      map.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map instanceof Set) {
      map.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map)
        Object.defineProperty(map, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map[stringKey] = jsValue;
    }
  }
  return map;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = new Set;
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
  const k = createNode(key, undefined, ctx);
  const v = createNode(value, undefined, ctx);
  return new Pair(k, v);
}

class Pair {
  constructor(key, value = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value;
  }
  clone(schema) {
    let { key, value } = this;
    if (isNode(key))
      key = key.clone(schema);
    if (isNode(value))
      value = value.clone(schema);
    return new Pair(key, value);
  }
  toJSON(_, ctx) {
    const pair = ctx?.mapAsMap ? new Map : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines = [];
  for (let i = 0;i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str = stringify(item, itemCtx, () => comment = null, () => chompKeep = true);
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    if (chompKeep && comment)
      chompKeep = false;
    lines.push(blockItemPrefix + str);
  }
  let str;
  if (lines.length === 0) {
    str = flowChars.start + flowChars.end;
  } else {
    str = lines[0];
    for (let i = 1;i < lines.length; ++i) {
      const line = lines[i];
      str += line ? `
${indent}${line}` : `
`;
    }
  }
  if (comment) {
    str += `
` + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines = [];
  for (let i = 0;i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str = stringify(item, itemCtx, () => comment = null);
    if (i < items.length - 1)
      str += ",";
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    if (!reqNewline && (lines.length > linesAtValue || str.includes(`
`)))
      reqNewline = true;
    lines.push(str);
    linesAtValue = lines.length;
  }
  const { start, end } = flowChars;
  if (lines.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start;
      for (const line of lines)
        str += line ? `
${indentStep}${indent}${line}` : `
`;
      return `${str}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
    lines.push(ic.trimStart());
  }
}

// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return;
}

class YAMLMap extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema) {
    super(MAP, schema);
    this.items = [];
  }
  static from(schema, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map = new this(schema);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== undefined || keepUndefined)
        map.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema.sortMapEntries === "function") {
      map.items.sort(schema.sortMapEntries);
    }
    return map;
  }
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? undefined;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value) {
    this.add(new Pair(key, value), true);
  }
  toJSON(_, ctx, Type) {
    const map = Type ? new Type : ctx?.mapAsMap ? new Map : {};
    if (ctx?.onCreate)
      ctx.onCreate(map);
    for (const item of this.items)
      addPairToJSMap(ctx, map, item);
    return map;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
}

// node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map, onError) {
    if (!isMap(map))
      onError("Expected a mapping for this tag");
    return map;
  },
  createNode: (schema, obj, ctx) => YAMLMap.from(schema, obj, ctx)
};

// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
class YAMLSeq extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema) {
    super(SEQ, schema);
    this.items = [];
  }
  add(value) {
    this.items.push(value);
  }
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  set(key, value) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value))
      prev.value = value;
    else
      this.items[idx] = value;
  }
  toJSON(_, ctx) {
    const seq = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq);
    let i = 0;
    for (const item of this.items)
      seq.push(toJS(item, String(i++), ctx));
    return seq;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema, obj, ctx) {
    const { replacer } = ctx;
    const seq = new this(schema);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq.items.push(createNode(it, undefined, ctx));
      }
    }
    return seq;
  }
}
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq, onError) {
    if (!isSeq(seq))
      onError("Expected a sequence for this tag");
    return seq;
  },
  createNode: (schema, obj, ctx) => YAMLSeq.from(schema, obj, ctx)
};

// node_modules/yaml/browser/dist/schema/common/string.js
var string = {
  identify: (value) => typeof value === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str) => str,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value) => value == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value) => typeof value === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
  stringify({ source, value }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value === sv)
        return source;
    }
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value }) {
  if (typeof value === "bigint")
    return String(value);
  const num = typeof value === "number" ? value : Number(value);
  if (!isFinite(num))
    return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
  let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
  if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^\d/.test(n)) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node.minFractionDigits = str.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value } = node;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
  stringify: (node) => intStringify(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value) {
  return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON = ({ value }) => JSON.stringify(value);
var jsonScalars = [
  {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify: stringifyJSON
  },
  {
    identify: (value) => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str) => str === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
    stringify: ({ value }) => intIdentify2(value) ? value.toString() : JSON.stringify(value)
  },
  {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str) => parseFloat(str),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
    return str;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// stub-yaml-binary:stub-yaml-binary
var binary = {
  identify: () => false,
  default: false,
  tag: "tag:yaml.org,2002:binary",
  resolve(src, onError) {
    if (typeof onError === "function") {
      onError("Binary YAML tags are not supported in this build");
    }
    return src;
  },
  stringify() {
    throw new Error("Binary YAML tags are not supported in this build");
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq, onError) {
  if (isSeq(seq)) {
    for (let i = 0;i < seq.items.length; ++i) {
      let item = seq.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
      }
      seq.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq;
}
function createPairs(schema, iterable, ctx) {
  const { replacer } = ctx;
  const pairs = new YAMLSeq(schema);
  pairs.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys = Object.keys(it);
        if (keys.length === 1) {
          key = keys[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
        }
      } else {
        key = it;
      }
      pairs.items.push(createPair(key, value, ctx));
    }
  return pairs;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
class YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = YAMLOMap.tag;
  }
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map = new Map;
    if (ctx?.onCreate)
      ctx.onCreate(map);
    for (const pair of this.items) {
      let key, value;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map.set(key, value);
    }
    return map;
  }
  static from(schema, iterable, ctx) {
    const pairs = createPairs(schema, iterable, ctx);
    const omap = new this;
    omap.items = pairs.items;
    return omap;
  }
}
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value) => value instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq, onError) {
    const pairs = resolvePairs(seq, onError);
    const seenKeys = [];
    for (const { key } of pairs.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap, pairs);
  },
  createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
  const boolObj = value ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value) => value === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value) => value === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str.replace(/_/g, "")),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value) => typeof value === "bigint" || Number.isInteger(value);
function intResolve2(str, offset, radix, { intAsBigInt }) {
  const sign = str[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str = str.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str = `0b${str}`;
        break;
      case 8:
        str = `0o${str}`;
        break;
      case 16:
        str = `0x${str}`;
        break;
    }
    const n = BigInt(str);
    return sign === "-" ? BigInt(-1) * n : n;
  }
  const n = parseInt(str, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node, radix, prefix) {
  const { value } = node;
  if (intIdentify3(value)) {
    const str = value.toString(radix);
    return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str, _onError, opt) => intResolve2(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 16, opt),
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
class YAMLSet extends YAMLMap {
  constructor(schema) {
    super(schema);
    this.tag = YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
  }
  set(key, value) {
    if (typeof value !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
    const prev = findPair(this.items, key);
    if (prev && !value) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema, iterable, ctx) {
    const { replacer } = ctx;
    const set = new this(schema);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value of iterable) {
        if (typeof replacer === "function")
          value = replacer.call(iterable, value, value);
        set.items.push(createPair(value, null, ctx));
      }
    return set;
  }
}
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value) => value instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
  resolve(map, onError) {
    if (isMap(map)) {
      if (map.hasAllNullValues(true))
        return Object.assign(new YAMLSet, map);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map;
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str, asBigInt) {
  const sign = str[0];
  const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
  const num = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res, p) => res * num(60) + num(p), num(0));
  return sign === "-" ? num(-1) * res : res;
}
function stringifySexagesimal(node) {
  let { value } = node;
  let num = (n) => n;
  if (typeof value === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node);
  let sign = "";
  if (value < 0) {
    sign = "-";
    value *= num(-1);
  }
  const _60 = num(60);
  const parts = [value % _60];
  if (value < 60) {
    parts.unshift(0);
  } else {
    value = (value - parts[0]) / _60;
    parts.unshift(value % _60);
    if (value >= 60) {
      value = (value - parts[0]) / _60;
      parts.unshift(value);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value) => typeof value === "bigint" || Number.isInteger(value),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str) => parseSexagesimal(str, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value) => value instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})" + "(?:" + "(?:t|T|[ \\t]+)" + "([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)" + "(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?" + ")?$"),
  resolve(str) {
    const match = str.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date -= 60000 * d;
    }
    return new Date(date);
  },
  stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/yaml/browser/dist/schema/tags.js
var schemas = new Map([
  ["core", schema],
  ["failsafe", [map, seq, string]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
    }
    if (!tags.includes(tagObj))
      tags.push(tagObj);
    return tags;
  }, []);
}

// node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;

class Schema {
  constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema === "string" && schema || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines.length !== 1)
      lines.unshift("");
    const cs = commentString(doc.commentBefore);
    lines.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? undefined : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
      lines[lines.length - 1] = `--- ${body}`;
    } else
      lines.push(body);
  } else {
    lines.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes(`
`)) {
        lines.push("...");
        lines.push(indentComment(cs, ""));
      } else {
        lines.push(`... ${cs}`);
      }
    } else {
      lines.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(indentComment(commentString(dc), ""));
    }
  }
  return lines.join(`
`) + `
`;
}

// node_modules/yaml/browser/dist/doc/Document.js
class Document {
  constructor(value, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === undefined && replacer) {
      options = replacer;
      replacer = undefined;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value === undefined ? null : this.createNode(value, _replacer, options);
  }
  clone() {
    const copy = Object.create(Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  add(value) {
    if (assertCollection(this.contents))
      this.contents.add(value);
  }
  addIn(path, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value);
  }
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
  }
  createNode(value, replacer, options) {
    let _replacer = undefined;
    if (typeof replacer === "function") {
      value = replacer.call({ "": value }, "", value);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === undefined && replacer) {
      options = replacer;
      replacer = undefined;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(this, anchorPrefix || "a");
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node = createNode(value, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
  }
  createPair(key, value, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value, null, options);
    return new Pair(k, v);
  }
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
  }
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : undefined;
  }
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : undefined;
  }
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== undefined;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
  }
  set(key, value) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value);
    }
  }
  setIn(path, value) {
    if (isEmptyPath(path)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value);
    }
  }
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: new Map,
      doc: this,
      keep: !json,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res } of ctx.anchors.values())
        onAnchor(res, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
}
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/yaml/browser/dist/errors.js
class YAMLError extends Error {
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
}

class YAMLParseError extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
}

class YAMLWarning extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
  }
}
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "…" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "…";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + `…
`;
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("\t")) {
          tab = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start ?? end
  };
}

// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes(`
`))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value } = collItem;
    const keyProps = resolveProps(start, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map.comment)
            map.comment += `
` + keyProps.comment;
          else
            map.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value, onError);
      offset = valueNode.range[2];
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += `
` + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map.range = [bm.offset, offset, commentEnd ?? offset];
  return map;
}

// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start, value } of bs.items) {
    const props = resolveProps(start, {
      indicator: "seq-item-ind",
      next: value,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value) {
        if (value?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq.comment = props.comment;
        continue;
      }
    }
    const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node.range[2];
    seq.items.push(node);
  }
  seq.range = [bs.offset, offset, commentEnd ?? offset];
  return seq;
}

// node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
  const isMap = fc.start.source === "{";
  const fcName = isMap ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0;i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start, key, sep, value } = collItem;
    const props = resolveProps(start, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += `
` + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap && ctx.options.strict && containsNewline(key))
        onError(key, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop:
          for (const st of start) {
            switch (st.type) {
              case "comma":
              case "space":
                break;
              case "comment":
                prevItemComment = st.source.substring(1);
                break loop;
              default:
                break loop;
            }
          }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += `
` + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap && !sep && !props.found) {
      const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value) {
        if ("source" in value && value.source?.[0] === ":")
          onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += `
` + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap) {
        const map = coll;
        if (mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map.items.push(pair);
      } else {
        const map = new YAMLMap(ctx.schema);
        map.flow = true;
        map.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += `
` + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection(CN, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1;i >= 0; --i) {
    const content = lines[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value = header.chomp === "+" && lines.length > 0 ? `
`.repeat(Math.max(1, lines.length - 1)) : "";
    let end = start + header.length;
    if (scalar.source)
      end += scalar.source.length;
    return { value, type, comment: header.comment, range: [start, end, end] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0;i < chompStart; ++i) {
    const [indent, content] = lines[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
  }
  for (let i = lines.length - 1;i >= chompStart; --i) {
    if (lines[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0;i < contentStart; ++i)
    value += lines[i][0].slice(trimIndent) + `
`;
  for (let i = contentStart;i < chompStart; ++i) {
    let [indent, content] = lines[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent.slice(trimIndent) + content;
      sep = `
`;
    } else if (indent.length > trimIndent || content[0] === "\t") {
      if (sep === " ")
        sep = `
`;
      else if (!prevMoreIndented && sep === `
`)
        sep = `

`;
      value += sep + indent.slice(trimIndent) + content;
      sep = `
`;
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === `
`)
        value += `
`;
      else
        sep = `
`;
    } else {
      value += sep + content;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart;i < lines.length; ++i)
        value += `
` + lines[i][0].slice(trimIndent);
      if (value[value.length - 1] !== `
`)
        value += `
`;
      break;
    default:
      value += `
`;
  }
  const end = start + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1;i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1;i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines = [line0];
  for (let i = 1;i < split.length; i += 2)
    lines.push([split[i], split[i + 1]]);
  return lines;
}

// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value;
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value = doubleQuotedValue(source, _onError);
      break;
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    case "\t":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return foldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return foldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function foldLines(source) {
  let first, line;
  try {
    first = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy");
    line = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
  } catch {
    first = /(.*?)[ \t]*\r?\n/sy;
    line = /[ \t]*(.*?)[ \t]*\r?\n/sy;
  }
  let match = first.exec(source);
  if (!match)
    return source;
  let res = match[1];
  let sep = " ";
  let pos = first.lastIndex;
  line.lastIndex = pos;
  while (match = line.exec(source)) {
    if (match[1] === "") {
      if (sep === `
`)
        res += sep;
      else
        sep = `
`;
    } else {
      res += sep + match[1];
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1;i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === `
`)
      continue;
    if (ch === `
`) {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === `
`) {
        next = source[i + 1];
        while (next === " " || next === "\t")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === `
`) {
        next = source[++i + 1];
        while (next === " " || next === "\t")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = { x: 2, u: 4, U: 8 }[next];
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "\t") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "\t")
        next = source[++i + 1];
      if (next !== `
` && !(next === "\r" && source[i + 2] === `
`))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "\t" || ch === `
` || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== `
`)
      break;
    if (ch === `
`)
      fold += `
`;
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\x00",
  a: "\x07",
  b: "\b",
  e: "\x1B",
  f: "\f",
  n: `
`,
  r: "\r",
  t: "\t",
  v: "\v",
  N: "",
  _: " ",
  L: "\u2028",
  P: "\u2029",
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "\t": "\t"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  if (isNaN(code)) {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
  return String.fromCodePoint(code);
}

// node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value);
  }
  scalar.range = range;
  scalar.source = value;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema, value, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema[SCALAR];
  const matchWithTest = [];
  for (const tag of schema.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value))
      return tag;
  const kt = schema.knownTags[tagName];
  if (kt && !kt.collection) {
    schema.tags.push(Object.assign({}, kt, { default: false, test: undefined }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
  const tag = schema.tags.find((tag) => (tag.default === true || atKey && tag.default === "key") && tag.test?.test(value)) || schema[SCALAR];
  if (schema.compat) {
    const compat = schema.compat.find((tag) => tag.default && tag.test?.test(value)) ?? schema[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1;i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      node = composeCollection(CN, ctx, token, props, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      node = composeEmptyNode(ctx, token.offset, undefined, null, props, onError);
      isSrcToken = false;
    }
  }
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(undefined, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
    indicator: "doc-start",
    next: value ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
  return doc;
}

// node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0;i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? `

` : `
`) + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}

class Composer {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      Array.prototype.push.apply(doc.errors, this.errors);
      Array.prototype.push.apply(doc.warnings, this.warnings);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(undefined, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
}
// node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = Symbol("break visit");
var SKIP2 = Symbol("skip children");
var REMOVE2 = Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0;i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}

// node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "\x02";
var FLOW_END = "\x18";
var SCALAR2 = "\x1F";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "\t":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case undefined:
    case " ":
    case `
`:
    case "\r":
    case "\t":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(` ,[]{}
\r	`);
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);

class Lexer {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "\t")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === `
`)
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === `
`;
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === `
` || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === `
` || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf(`
`, this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "\t") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "\t")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return yield* this.parseBlockStart();
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      case undefined:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case undefined:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf(`
`, this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf(`
`, cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent = 0;
    let ch;
    loop:
      for (let i = this.pos;ch = this.buffer[i]; ++i) {
        switch (ch) {
          case " ":
            indent += 1;
            break;
          case `
`:
            nl = i;
            indent = 0;
            break;
          case "\r": {
            const next = this.buffer[i + 1];
            if (!next && !this.atEnd)
              return this.setNext("block-scalar");
            if (next === `
`)
              break;
          }
          default:
            break loop;
        }
      }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf(`
`, cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "\t") {
      while (ch === "\t" || ch === " " || ch === "\r" || ch === `
`)
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i = nl - 1;
        let ch = this.buffer[i];
        if (ch === "\r")
          ch = this.buffer[--i];
        const lastChar = i;
        while (ch === " ")
          ch = this.buffer[--i];
        if (ch === `
` && i >= this.pos && i + 1 + indent > lastChar)
          nl = i;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === `
`) {
            i += 1;
            ch = `
`;
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === `
`) {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    switch (this.charAt(0)) {
      case "!":
        return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
      case "&":
        return (yield* this.pushUntil(isNotAnchorChar)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
      case "-":
      case "?":
      case ":": {
        const inFlow = this.flowLevel > 0;
        const ch1 = this.charAt(1);
        if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
          if (!inFlow)
            this.indentNext = this.indentValue + 1;
          else if (this.flowKey)
            this.flowKey = false;
          return (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
    }
    return 0;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === `
`)
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === `
`)
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "\t");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
}
// node_modules/yaml/browser/dist/parse/line-counter.js
class LineCounter {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
}
// node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0;i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0;i < list.length; ++i) {
    switch (list[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop:
    while (--i >= 0) {
      switch (prev[i].type) {
        case "doc-start":
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
        case "newline":
          break loop;
      }
    }
  while (prev[++i]?.type === "space") {}
  return prev.splice(i, prev.length);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            Array.prototype.push.apply(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          Array.prototype.push.apply(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}

class Parser {
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer;
    this.onNewLine = onNewLine;
  }
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf(`
`) + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf(`
`, nl) + 1;
          }
        }
        yield* this.pop();
        break;
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map) {
    const it = map.items[map.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : undefined;
          const last = Array.isArray(end) ? end[end.length - 1] : undefined;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map.indent)) {
            const prev = map.items[map.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              Array.prototype.push.apply(end, it.start);
              end.push(this.sourceToken);
              map.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0;i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map.items.push({ start });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map.items.push({ start, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map.items.push({ start, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map.items.push({ start, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map.items.push({ start });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq) {
    const it = seq.items[seq.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : undefined;
          const last = Array.isArray(end) ? end[end.length - 1] : undefined;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq.indent)) {
            const prev = seq.items[seq.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              Array.prototype.push.apply(end, it.start);
              end.push(this.sourceToken);
              seq.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq.indent) {
      const bv = this.startBlockValue(seq);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf(`
`) + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf(`
`, nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
}
// node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function parse(src, reviver, options) {
  let _reviver = undefined;
  if (typeof reviver === "function") {
    _reviver = reviver;
  } else if (options === undefined && reviver && typeof reviver === "object") {
    options = reviver;
  }
  const doc = parseDocument(src, options);
  if (!doc)
    return null;
  doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
  if (doc.errors.length > 0) {
    if (doc.options.logLevel !== "silent")
      throw doc.errors[0];
    else
      doc.errors = [];
  }
  return doc.toJS(Object.assign({ reviver: _reviver }, options));
}
// src/trackerData.ts
function cleanupPlusSigns(input) {
  return input.replace(/([\s:[,{])\+(\d+(?:\.\d+)?)([\s,}\]\n\r]|$)/g, "$1$2$3");
}
function parseTrackerBlock(raw) {
  const cleaned = cleanupPlusSigns(raw.trim());
  if (!cleaned)
    return null;
  try {
    const json = JSON.parse(cleaned);
    if (json && typeof json === "object") {
      return normalizeTrackerData(json);
    }
  } catch {}
  try {
    const yaml = parse(cleaned);
    if (yaml && typeof yaml === "object") {
      return normalizeTrackerData(yaml);
    }
  } catch {
    return null;
  }
  return null;
}
function normalizeTrackerData(data) {
  if (Array.isArray(data.characters)) {
    return data;
  }
  const characters = [];
  for (const [key, value] of Object.entries(data)) {
    if (key === "worldData")
      continue;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      characters.push({ name: key, ...value });
    }
  }
  return {
    ...data,
    characters
  };
}

// src/inlineTemplates.ts
var import_handlebars = __toESM(require_handlebars(), 1);
var LEGACY_MARKER_REGEX = /\[\[(?:DISPLAY|D)=([^,\]]+),\s*DATA=(\{[\s\S]*?\})\s*\]\]/g;
var INLINE_TAG = "sst-inline";
var MARKER_CLASS = "sst-inline-render";
var MAX_ITERATIONS = 32;
var templateCache = new Map;
function hashString(s) {
  let h = 0;
  for (let i = 0;i < s.length; i += 1) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return h.toString(36);
}
function compileInline(name, html) {
  const key = `${name}:${hashString(html)}`;
  let fn = templateCache.get(key);
  if (!fn) {
    fn = import_handlebars.default.compile(html);
    templateCache.set(key, fn);
  }
  return fn;
}
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function renderErrorSpan(name, reason, detail) {
  const suffix = detail ? ` ${escapeHtml(detail)}` : "";
  return `<span class="sst-inline-error" style="color:#e66;font-style:italic;">[${reason}: ${escapeHtml(name)}${suffix}]</span>`;
}
function collectInlineDefs(config, preset) {
  const out = [];
  const presetInline = preset.inlineTemplates;
  if (preset.inlineTemplatesEnabled === true && Array.isArray(presetInline)) {
    out.push(...presetInline);
  }
  for (const pack of config.inlinePacks) {
    if (pack && pack.enabled === false)
      continue;
    const packInline = pack?.inlineTemplates;
    if (Array.isArray(packInline))
      out.push(...packInline);
  }
  return out;
}
function parseJsonish(raw) {
  const cleaned = raw.replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();
  const normalized = cleaned.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '$1"$2":');
  try {
    const parsed = JSON.parse(normalized);
    if (!parsed || typeof parsed !== "object")
      return null;
    return parsed;
  } catch {
    return null;
  }
}
function renderTemplateHtml(name, data, def, allDefs, config) {
  if (!def || typeof def.htmlContent !== "string") {
    const enabledPacks = config.inlinePacks.filter((p) => p && p.enabled !== false).length;
    const detail = `(${enabledPacks} pack${enabledPacks === 1 ? "" : "s"}, ${allDefs.length} template${allDefs.length === 1 ? "" : "s"} loaded)`;
    return renderErrorSpan(name, "Unknown inline template", detail);
  }
  try {
    return compileInline(name, def.htmlContent)(data);
  } catch {
    return renderErrorSpan(name, "Inline render error");
  }
}
function buildContainer(name, html) {
  const container = document.createElement("span");
  container.className = MARKER_CLASS;
  container.setAttribute("data-sst-inline-template", name);
  container.innerHTML = html;
  return container;
}
function collectTextNodes(root) {
  const out = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n = walker.nextNode();
  while (n) {
    out.push(n);
    n = walker.nextNode();
  }
  return out;
}
function locateOffset(nodes, globalOffset) {
  let pos = 0;
  for (const node of nodes) {
    const len = (node.nodeValue ?? "").length;
    if (globalOffset <= pos + len) {
      return { node, offset: globalOffset - pos };
    }
    pos += len;
  }
  const last = nodes[nodes.length - 1];
  if (last && globalOffset === pos)
    return { node: last, offset: (last.nodeValue ?? "").length };
  return null;
}
function processTagElements(root, config, preset, artifacts) {
  const tagNodes = Array.from(root.querySelectorAll(INLINE_TAG));
  if (tagNodes.length === 0)
    return;
  const allDefs = collectInlineDefs(config, preset);
  for (const el of tagNodes) {
    const name = (el.getAttribute("name") || el.getAttribute("template") || "").trim();
    if (!name)
      continue;
    const attrData = el.getAttribute("data");
    const dataRaw = attrData !== null && attrData !== "" ? attrData : el.textContent ?? "{}";
    const data = parseJsonish(dataRaw);
    const def = allDefs.find((t) => t.insertName === name) ?? null;
    const rendered = data === null ? renderErrorSpan(name, "Invalid inline template data") : renderTemplateHtml(name, data, def, allDefs, config);
    const container = buildContainer(name, rendered);
    el.replaceWith(container);
    artifacts.push(container);
  }
}
function processLegacyMarkers(root, config, preset, artifacts) {
  for (let i = 0;i < MAX_ITERATIONS; i += 1) {
    const textNodes = collectTextNodes(root);
    if (textNodes.length === 0)
      return;
    const fullText = textNodes.map((n) => n.nodeValue ?? "").join("");
    if (!fullText.includes("[["))
      return;
    LEGACY_MARKER_REGEX.lastIndex = 0;
    const match = LEGACY_MARKER_REGEX.exec(fullText);
    if (!match)
      return;
    const startLoc = locateOffset(textNodes, match.index);
    const endLoc = locateOffset(textNodes, match.index + match[0].length);
    if (!startLoc || !endLoc)
      return;
    const name = (match[1] || "").trim();
    const data = parseJsonish(match[2] || "{}");
    const allDefs = collectInlineDefs(config, preset);
    const def = allDefs.find((t) => t.insertName === name) ?? null;
    const rendered = data === null ? renderErrorSpan(name, "Invalid inline template data") : renderTemplateHtml(name, data, def, allDefs, config);
    const range = document.createRange();
    try {
      range.setStart(startLoc.node, startLoc.offset);
      range.setEnd(endLoc.node, endLoc.offset);
    } catch {
      return;
    }
    range.deleteContents();
    const container = buildContainer(name, rendered);
    range.insertNode(container);
    artifacts.push(container);
  }
}
function createInlineTemplateProcessor(deps) {
  const artifactsByMessage = new Map;
  const clearMessage = (messageId) => {
    const list = artifactsByMessage.get(messageId);
    if (!list)
      return;
    for (const el of list) {
      if (el.isConnected)
        el.remove();
    }
    artifactsByMessage.delete(messageId);
  };
  const processMessage = (messageId) => {
    if (!messageId)
      return;
    const config = deps.getConfig();
    const preset = deps.getPreset();
    const presetInline = preset.inlineTemplates;
    const hasPresetInline = preset.inlineTemplatesEnabled === true && Array.isArray(presetInline) && presetInline.length > 0;
    clearMessage(messageId);
    if (!config.enableInlineTemplates && !hasPresetInline)
      return;
    const effectiveConfig = config.enableInlineTemplates ? config : { ...config, inlinePacks: [] };
    const messageNode = document.querySelector(`[data-message-id="${messageId}"]`);
    if (!messageNode)
      return;
    const proseNodes = Array.from(messageNode.querySelectorAll("div[class*='prose']"));
    const roots = proseNodes.length > 0 ? proseNodes : [messageNode];
    const messageArtifacts = [];
    for (const root of roots) {
      processTagElements(root, effectiveConfig, preset, messageArtifacts);
      processLegacyMarkers(root, effectiveConfig, preset, messageArtifacts);
    }
    if (messageArtifacts.length > 0) {
      artifactsByMessage.set(messageId, messageArtifacts);
    }
  };
  const processAll = () => {
    const hosts = Array.from(document.querySelectorAll("[data-message-id]"));
    for (const el of hosts) {
      const id = el.getAttribute("data-message-id");
      if (id)
        processMessage(id);
    }
  };
  const collectMessageIdsInNode = (node) => {
    const ids = [];
    if (!(node instanceof Element))
      return ids;
    if (node.hasAttribute("data-message-id")) {
      const id = node.getAttribute("data-message-id");
      if (id)
        ids.push(id);
    }
    const nested = node.querySelectorAll?.("[data-message-id]");
    if (nested) {
      for (let i = 0;i < nested.length; i += 1) {
        const id = nested[i].getAttribute("data-message-id");
        if (id)
          ids.push(id);
      }
    }
    return ids;
  };
  const observeDocument = () => {
    const pending = new Set;
    let scheduled = false;
    const flush = () => {
      scheduled = false;
      for (const id of pending) {
        const prior = artifactsByMessage.get(id);
        if (prior && prior.length > 0 && prior.some((el) => el.isConnected))
          continue;
        processMessage(id);
      }
      pending.clear();
    };
    const schedule = () => {
      if (scheduled)
        return;
      scheduled = true;
      queueMicrotask(flush);
    };
    const isOurNode = (node) => node instanceof Element && node.classList.contains("sst-inline-render");
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.target instanceof Element && m.target.closest?.(".sst-inline-render"))
          continue;
        if (m.type === "childList") {
          let added = 0;
          for (const node of Array.from(m.addedNodes)) {
            if (isOurNode(node))
              continue;
            added += 1;
            for (const id of collectMessageIdsInNode(node))
              pending.add(id);
          }
          let removed = 0;
          for (const node of Array.from(m.removedNodes)) {
            if (!isOurNode(node))
              removed += 1;
          }
          if (added === 0 && removed === 0)
            continue;
          if (m.target instanceof Element && m.target.closest?.("[data-message-id]")) {
            const host = m.target.closest("[data-message-id]");
            const id = host?.getAttribute("data-message-id");
            if (id)
              pending.add(id);
          }
        } else if (m.type === "characterData" && m.target.parentNode instanceof Element) {
          const host = m.target.parentNode.closest("[data-message-id]");
          const id = host?.getAttribute("data-message-id");
          if (id)
            pending.add(id);
        } else if (m.type === "attributes" && m.target instanceof Element && m.attributeName === "data-message-id") {
          const id = m.target.getAttribute("data-message-id");
          if (id)
            pending.add(id);
        }
      }
      if (pending.size > 0)
        schedule();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["data-message-id"]
    });
    return () => observer.disconnect();
  };
  const destroy = () => {
    for (const id of Array.from(artifactsByMessage.keys()))
      clearMessage(id);
    artifactsByMessage.clear();
  };
  return { processMessage, processAll, clearMessage, observeDocument, destroy };
}

// src/frontend.ts
var FERTILITY_CYCLE_BIAS_VALUES = [
  "random",
  "menstruating",
  "start_follicular",
  "close_ovulation",
  "ovulating",
  "start_luteal",
  "end_luteal"
];
var DEFAULT_CONFIG = {
  trackerTagName: "tracker",
  codeBlockIdentifier: "sim",
  hideSimBlocks: true,
  templateId: "bento-style-tracker",
  trackerFormat: "json",
  retainTrackerCount: 3,
  enableInlineTemplates: false,
  userPresets: [],
  inlinePacks: [],
  useSecondaryLLM: false,
  secondaryLLMConnectionId: "",
  secondaryLLMModel: "",
  secondaryLLMMessageCount: 5,
  secondaryLLMTemperature: 0.7,
  secondaryLLMStripHTML: true,
  fertilityCycleBias: "random",
  typeSafeEnabled: false,
  typeSafeApiKey: "",
  typeSafeModel: "jev-latest",
  typeSafeQuickAppend: true,
  typeSafeVerify: true,
  typeSafeConception: true,
  typeSafeConfidenceFloor: 0.6
};
var BUILTIN_PRESETS = getTemplatePresets();
var runtimeSeededPresets = [];
var TEMPLATE_CACHE = new Map;
var helpersRegistered = false;
var panelRoot = null;
var READY_MIN_VERSION = [1, 0, 6];
function parseVersionSegment(segment) {
  if (!segment)
    return 0;
  const match = segment.match(/\d+/);
  return match ? Number(match[0]) : 0;
}
function isVersionAtLeast(version, minimum) {
  const parts = version.split(".");
  for (let index = 0;index < minimum.length; index += 1) {
    const current = parseVersionSegment(parts[index]);
    const required = minimum[index];
    if (current > required)
      return true;
    if (current < required)
      return false;
  }
  return true;
}
async function shouldBroadcastReadyForHost() {
  try {
    const response = await fetch("/api/v1/system/info", { credentials: "same-origin" });
    if (!response.ok)
      return true;
    const payload = await response.json();
    const version = typeof payload?.backend?.version === "string" ? payload.backend.version : null;
    return version ? isVersionAtLeast(version, READY_MIN_VERSION) : true;
  } catch {
    return true;
  }
}
function createReadyGate(ctx) {
  const readyContext = ctx;
  if (typeof readyContext.deferReady !== "function" || typeof readyContext.ready !== "function") {
    return {
      dispose() {},
      release() {}
    };
  }
  readyContext.deferReady();
  const shouldBroadcastReady = shouldBroadcastReadyForHost();
  let disposed = false;
  let released = false;
  return {
    dispose() {
      disposed = true;
    },
    release() {
      if (disposed || released)
        return;
      released = true;
      shouldBroadcastReady.then((allowed) => {
        if (!disposed && allowed) {
          readyContext.ready?.();
        }
      });
    }
  };
}
var FERTILITY_STAGE_BY_ID = {
  1: "menstruation",
  2: "follicular",
  3: "ovulation",
  4: "luteal",
  5: "pregnancy",
  6: "rut"
};
var FERTILITY_STAGE_ID_BY_NAME = Object.fromEntries(Object.entries(FERTILITY_STAGE_BY_ID).map(([id, name]) => [name, Number(id)]));
var CERVIX_STATE_BY_ID = {
  0: "",
  1: "sealed",
  2: "firm",
  3: "soft",
  4: "open",
  5: "dilated",
  6: "kissed",
  7: "split"
};
function cycleStage(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "";
  const record = stats;
  const stageId = Number(record.cycle_stage_id || record.cycleStageId || 0);
  if (FERTILITY_STAGE_BY_ID[stageId])
    return FERTILITY_STAGE_BY_ID[stageId];
  return typeof record.cycle_stage === "string" ? record.cycle_stage.toLowerCase() : "";
}
function cycleStageId(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return 0;
  const record = stats;
  const stageId = Number(record.cycle_stage_id || record.cycleStageId || 0);
  if (FERTILITY_STAGE_BY_ID[stageId])
    return stageId;
  return FERTILITY_STAGE_ID_BY_NAME[cycleStage(record)] || 0;
}
function cycleStageLabel(stats) {
  const stage = cycleStage(stats);
  if (!stage)
    return "Unknown";
  return stage.charAt(0).toUpperCase() + stage.slice(1);
}
function cervixState(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "";
  const record = stats;
  const id = Number(record.cervix_state_id || record.cervixStateId || 0);
  if (CERVIX_STATE_BY_ID[id])
    return CERVIX_STATE_BY_ID[id];
  const legacy = typeof record.cervix_state === "string" ? record.cervix_state.toLowerCase() : "";
  return legacy;
}
function cervixStateLabel(stats) {
  const state = cervixState(stats);
  if (!state)
    return "Unknown";
  return state.charAt(0).toUpperCase() + state.slice(1);
}
function fertilityRiskLabel(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "Unknown";
  const record = stats;
  const stage = cycleStage(record);
  if (record.preg === true || stage === "pregnancy")
    return "Pregnant";
  if (stage === "ovulation")
    return "High";
  if (stage === "luteal")
    return "Medium";
  if (stage === "menstruation" || stage === "follicular")
    return "Low";
  return "Unknown";
}
function fertilityRiskClass(stats) {
  const risk = fertilityRiskLabel(stats).toLowerCase();
  if (risk === "high")
    return "risk-high";
  if (risk === "medium")
    return "risk-med";
  if (risk === "pregnant")
    return "risk-preg";
  if (risk === "low")
    return "risk-low";
  return "risk-unknown";
}
function sexValue(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "";
  return String(stats.sex || "").toLowerCase();
}
function hasMaleBiology(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  const sex = sexValue(record);
  return ["male", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) || Number(record.refractory_minutes) > 0 || Number(record.semen_capacity_ml) > 0 || Number(record.semen_ml) > 0 || Number(record.male_fertility_pct) > 0;
}
function hasFemaleBiology(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  const sex = sexValue(record);
  const stage = cycleStage(record);
  return ["female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) || record.preg === true || record.conceived === true || Number(record.cycle_day) > 0 || Number(record.womb_fullness_pct) > 0 || Number(record.vag_depth_pct) > 0 || ["pregnancy", "ovulation", "menstruation", "follicular", "luteal"].includes(stage);
}
function hasAnalTracking(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  const sex = sexValue(record);
  return ["male", "female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) || Number(record.anal_fullness_pct) > 0 || Number(record.anal_tightness_pct) > 0 || Number(record.anal_depth_pct) > 0 || Number(record.prostate_stimulation_pct) > 0;
}
function hasProstateTracking(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  const sex = sexValue(record);
  return ["male", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) || Number(record.prostate_stimulation_pct) > 0;
}
function hasLactationTracking(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  const sex = sexValue(record);
  return ["female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) || record.lactating === true || Number(record.milk_ml) > 0 || Number(record.milk_capacity_ml) > 0 || Number(record.breast_fullness_pct) > 0 || Number(record.nipple_sensitivity_pct) > 0;
}
function milkPercent(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return 0;
  const record = stats;
  return percentOf(record.milk_ml, record.milk_capacity_ml);
}
var CUP_SIZE_SCALE = {
  AA: { x: 0.55, y: 0.58 },
  A: { x: 0.65, y: 0.7 },
  B: { x: 0.78, y: 0.82 },
  C: { x: 0.88, y: 0.9 },
  D: { x: 1, y: 1 },
  DD: { x: 1.08, y: 1.08 },
  E: { x: 1.08, y: 1.08 },
  F: { x: 1.13, y: 1.14 },
  G: { x: 1.18, y: 1.21 },
  H: { x: 1.22, y: 1.28 },
  I: { x: 1.25, y: 1.32 },
  J: { x: 1.28, y: 1.36 },
  K: { x: 1.3, y: 1.4 }
};
var CUP_SIZE_ALIASES = {
  DDD: "F",
  FF: "G",
  GG: "H",
  HH: "I",
  II: "J",
  JJ: "K",
  KK: "K"
};
var CUP_SIZE_DEFAULT = CUP_SIZE_SCALE.C;
function sanitizeCupSize(raw) {
  if (typeof raw !== "string")
    return "";
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (!cleaned)
    return "";
  const aliased = CUP_SIZE_ALIASES[cleaned];
  if (aliased)
    return aliased;
  return CUP_SIZE_SCALE[cleaned] ? cleaned : "";
}
function cupScaleFor(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return CUP_SIZE_DEFAULT;
  const key = sanitizeCupSize(stats.cup_size);
  return key ? CUP_SIZE_SCALE[key] : CUP_SIZE_DEFAULT;
}
function cupSizeLabel(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "";
  const record = stats;
  if (typeof record.cup_size !== "string")
    return "";
  const raw = record.cup_size.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (!raw)
    return "";
  return sanitizeCupSize(raw) ? raw : "";
}
function roundCoord(n) {
  return Math.round(n * 100) / 100;
}
function fmtCoord(n) {
  const r = roundCoord(n);
  if (Number.isInteger(r))
    return String(r);
  return r.toFixed(2).replace(/\.?0+$/, "");
}
function breastMetrics(xS, yS) {
  const topY = 39;
  const height = 16 + 40 * yS;
  const bottomY = topY + height;
  const apexY = topY + height * 0.62;
  const innerY = topY + height * 0.58;
  const innerOffset = Math.max(0.75, 5.4 - (xS - 0.55) * 6.2);
  const outerOffset = 15 + 25.5 * xS;
  const width = outerOffset - innerOffset;
  const bottomOffset = innerOffset + width * 0.52;
  const topOffset = innerOffset + width * 0.49;
  return { topY, height, bottomY, apexY, innerY, innerOffset, outerOffset, width, bottomOffset, topOffset };
}
function buildBreastPath(side, xS, yS) {
  const sgn = side === "left" ? -1 : 1;
  const center = 50;
  const m = breastMetrics(xS, yS);
  const topX = center + sgn * m.topOffset;
  const outerX = center + sgn * m.outerOffset;
  const bottomX = center + sgn * m.bottomOffset;
  const innerX = center + sgn * m.innerOffset;
  const c1aX = topX + sgn * m.width * 0.36;
  const c1aY = m.topY;
  const c1bX = outerX + sgn * m.width * 0.01;
  const c1bY = m.apexY - m.height * 0.34;
  const c2aX = outerX + sgn * m.width * 0.05;
  const c2aY = m.apexY + m.height * 0.25;
  const c2bX = bottomX + sgn * m.width * 0.36;
  const c2bY = m.bottomY + m.height * 0.02;
  const c3aX = bottomX - sgn * m.width * 0.36;
  const c3aY = m.bottomY + m.height * 0.01;
  const c3bX = innerX - sgn * m.width * 0.02;
  const c3bY = m.innerY + m.height * 0.26;
  const c4aX = innerX + sgn * m.width * 0.02;
  const c4aY = m.innerY - m.height * 0.34;
  const c4bX = topX - sgn * m.width * 0.34;
  const c4bY = m.topY;
  const F = fmtCoord;
  return [
    `M ${F(topX)} ${F(m.topY)}`,
    `C ${F(c1aX)} ${F(c1aY)}, ${F(c1bX)} ${F(c1bY)}, ${F(outerX)} ${F(m.apexY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(m.bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(m.innerY)}`,
    `C ${F(c4aX)} ${F(c4aY)}, ${F(c4bX)} ${F(c4bY)}, ${F(topX)} ${F(m.topY)}`,
    "Z"
  ].join(" ");
}
function buildBreastContourPath(side, xS, yS) {
  const sgn = side === "left" ? -1 : 1;
  const center = 50;
  const m = breastMetrics(xS, yS);
  const startX = center + sgn * (m.outerOffset - m.width * 0.12);
  const startY = m.topY + m.height * 0.24;
  const outerX = center + sgn * m.outerOffset;
  const bottomX = center + sgn * m.bottomOffset;
  const innerX = center + sgn * m.innerOffset;
  const endX = center + sgn * (m.innerOffset + m.width * 0.12);
  const endY = m.topY + m.height * 0.3;
  const F = fmtCoord;
  return [
    `M ${F(startX)} ${F(startY)}`,
    `C ${F(outerX - sgn * m.width * 0.02)} ${F(m.apexY - m.height * 0.22)}, ${F(outerX + sgn * m.width * 0.01)} ${F(m.apexY - m.height * 0.06)}, ${F(outerX)} ${F(m.apexY)}`,
    `C ${F(outerX + sgn * m.width * 0.05)} ${F(m.apexY + m.height * 0.24)}, ${F(bottomX + sgn * m.width * 0.36)} ${F(m.bottomY + m.height * 0.02)}, ${F(bottomX)} ${F(m.bottomY)}`,
    `C ${F(bottomX - sgn * m.width * 0.36)} ${F(m.bottomY + m.height * 0.01)}, ${F(innerX - sgn * m.width * 0.02)} ${F(m.innerY + m.height * 0.25)}, ${F(innerX)} ${F(m.innerY)}`,
    `C ${F(innerX)} ${F(m.innerY - m.height * 0.14)}, ${F(innerX + sgn * m.width * 0.04)} ${F(m.topY + m.height * 0.38)}, ${F(endX)} ${F(endY)}`
  ].join(" ");
}
function buildBreastUnderShadePath(side, xS, yS) {
  const sgn = side === "left" ? -1 : 1;
  const center = 50;
  const m = breastMetrics(xS, yS);
  const outerX = center + sgn * m.outerOffset;
  const bottomX = center + sgn * m.bottomOffset;
  const innerX = center + sgn * m.innerOffset;
  const F = fmtCoord;
  return [
    `M ${F(outerX)} ${F(m.apexY + m.height * 0.02)}`,
    `C ${F(outerX + sgn * m.width * 0.05)} ${F(m.apexY + m.height * 0.24)}, ${F(bottomX + sgn * m.width * 0.36)} ${F(m.bottomY + m.height * 0.02)}, ${F(bottomX)} ${F(m.bottomY)}`,
    `C ${F(bottomX - sgn * m.width * 0.36)} ${F(m.bottomY + m.height * 0.01)}, ${F(innerX - sgn * m.width * 0.02)} ${F(m.innerY + m.height * 0.25)}, ${F(innerX)} ${F(m.innerY + m.height * 0.04)}`,
    `Q ${F(bottomX)} ${F(m.bottomY - m.height * 0.15)}, ${F(outerX)} ${F(m.apexY + m.height * 0.02)}`,
    "Z"
  ].join(" ");
}
function buildBreastSpecularPath(side, xS, yS) {
  const sgn = side === "left" ? -1 : 1;
  const center = 50;
  const m = breastMetrics(xS, yS);
  const p1X = center + sgn * (m.innerOffset + m.width * 0.26);
  const p1Y = m.topY + m.height * 0.32;
  const p2X = center + sgn * (m.innerOffset + m.width * 0.72);
  const p2Y = m.topY + m.height * 0.44;
  const ctrlX = center + sgn * (m.innerOffset + m.width * 0.54);
  const ctrlY = m.topY + m.height * 0.22;
  const F = fmtCoord;
  return `M ${F(p1X)} ${F(p1Y)} Q ${F(ctrlX)} ${F(ctrlY)} ${F(p2X)} ${F(p2Y)}`;
}
function buildBreastDuctPath(side, apexX, areolaY, xS, yS) {
  const sgn = side === "left" ? -1 : 1;
  const m = breastMetrics(xS, yS);
  const rX = m.width * 0.36;
  const rY = m.height * 0.32;
  const F = fmtCoord;
  return [
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.42)} ${F(areolaY - rY * 0.64)} ${F(apexX + sgn * rX * 0.78)} ${F(areolaY - rY * 1.12)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.06)} ${F(areolaY - rY * 0.68)} ${F(apexX - sgn * rX * 0.08)} ${F(areolaY - rY * 1.18)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX - sgn * rX * 0.34)} ${F(areolaY - rY * 0.62)} ${F(apexX - sgn * rX * 0.62)} ${F(areolaY - rY * 0.92)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.66)} ${F(areolaY - rY * 0.14)} ${F(apexX + sgn * rX * 0.94)} ${F(areolaY - rY * 0.32)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.5)} ${F(areolaY + rY * 0.32)} ${F(apexX + sgn * rX * 0.68)} ${F(areolaY + rY * 0.56)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX - sgn * rX * 0.44)} ${F(areolaY + rY * 0.24)} ${F(apexX - sgn * rX * 0.64)} ${F(areolaY + rY * 0.46)}`
  ].join(" ");
}
function computeBreastGeometry(stats) {
  const { x: xS, y: yS } = cupScaleFor(stats);
  const m = breastMetrics(xS, yS);
  const pathLeft = buildBreastPath("left", xS, yS);
  const pathRight = buildBreastPath("right", xS, yS);
  const contourLeftPath = buildBreastContourPath("left", xS, yS);
  const contourRightPath = buildBreastContourPath("right", xS, yS);
  const underShadeLeftPath = buildBreastUnderShadePath("left", xS, yS);
  const underShadeRightPath = buildBreastUnderShadePath("right", xS, yS);
  const specularLeftPath = buildBreastSpecularPath("left", xS, yS);
  const specularRightPath = buildBreastSpecularPath("right", xS, yS);
  const fullness = stats && typeof stats === "object" && !Array.isArray(stats) ? clampPercent(stats.breast_fullness_pct) : 0;
  const range = m.bottomY - m.topY;
  const fillTop = m.bottomY - fullness / 100 * range;
  const fillHeight = fullness / 100 * range;
  const apexXLeft = 50 - (m.innerOffset + m.width * 0.55);
  const apexXRight = 50 + (m.innerOffset + m.width * 0.55);
  const areolaY = m.topY + m.height * 0.66;
  const areolaR = Math.max(3.2, Math.min(6.8, 4.8 * Math.sqrt(yS)));
  const nippleR = Math.max(1.4, Math.min(2.8, 1.9 * Math.sqrt(yS)));
  const nippleShadowY = areolaY + nippleR * 0.55;
  const nippleHighlightXLeft = apexXLeft - nippleR * 0.34;
  const nippleHighlightXRight = apexXRight - nippleR * 0.34;
  const nippleHighlightY = areolaY - nippleR * 0.34;
  const milkDropY = areolaY + nippleR + 1.8;
  const ductLeftPath = buildBreastDuctPath("left", apexXLeft, areolaY, xS, yS);
  const ductRightPath = buildBreastDuctPath("right", apexXRight, areolaY, xS, yS);
  const cleavTop = m.innerY - m.height * 0.24;
  const cleavMid = m.innerY + m.height * 0.04;
  const cleavBot = m.innerY + m.height * 0.28;
  const cleavagePath = `M 50 ${fmtCoord(cleavTop)} Q 49.5 ${fmtCoord(cleavMid)} 50 ${fmtCoord(cleavBot)}`;
  const foldY = m.bottomY + 1.6;
  const foldDipY = m.bottomY + 5.6;
  const foldLeftOuter = 50 - (m.outerOffset - m.width * 0.14);
  const foldLeftInner = 50 - (m.innerOffset + m.width * 0.14);
  const foldRightOuter = 50 + (m.outerOffset - m.width * 0.14);
  const foldRightInner = 50 + (m.innerOffset + m.width * 0.14);
  const foldLeftPath = `M ${fmtCoord(foldLeftOuter)} ${fmtCoord(foldY - 1.4)} Q ${fmtCoord((foldLeftOuter + foldLeftInner) / 2)} ${fmtCoord(foldDipY)} ${fmtCoord(foldLeftInner)} ${fmtCoord(foldY - 0.2)}`;
  const foldRightPath = `M ${fmtCoord(foldRightOuter)} ${fmtCoord(foldY - 1.4)} Q ${fmtCoord((foldRightOuter + foldRightInner) / 2)} ${fmtCoord(foldDipY)} ${fmtCoord(foldRightInner)} ${fmtCoord(foldY - 0.2)}`;
  const glossY = m.topY + m.height * 0.35;
  const glossXLeft = 50 - (m.innerOffset + m.width * 0.45);
  const glossXRight = 50 + (m.innerOffset + m.width * 0.45);
  const glossRX = Math.max(5.5, Math.min(15.5, m.width * 0.35));
  const glossRY = Math.max(3.5, Math.min(10.5, m.height * 0.16));
  return {
    pathLeft,
    pathRight,
    contourLeftPath,
    contourRightPath,
    underShadeLeftPath,
    underShadeRightPath,
    specularLeftPath,
    specularRightPath,
    ductLeftPath,
    ductRightPath,
    fillTop: roundCoord(fillTop),
    fillHeight: roundCoord(fillHeight),
    fillSurfaceMid: roundCoord(fillTop + 3),
    apexY: roundCoord(m.apexY),
    bottomY: roundCoord(m.bottomY),
    apexXLeft: roundCoord(apexXLeft),
    apexXRight: roundCoord(apexXRight),
    areolaY: roundCoord(areolaY),
    areolaR: roundCoord(areolaR),
    nippleR: roundCoord(nippleR),
    nippleShadowY: roundCoord(nippleShadowY),
    nippleHighlightXLeft: roundCoord(nippleHighlightXLeft),
    nippleHighlightXRight: roundCoord(nippleHighlightXRight),
    nippleHighlightY: roundCoord(nippleHighlightY),
    milkDropY: roundCoord(milkDropY),
    cleavagePath,
    foldLeftPath,
    foldRightPath,
    glossXLeft: roundCoord(glossXLeft),
    glossXRight: roundCoord(glossXRight),
    glossY: roundCoord(glossY),
    glossRX: roundCoord(glossRX),
    glossRY: roundCoord(glossRY),
    pivotXLeft: roundCoord(50 - (m.innerOffset + m.width * 0.42)),
    pivotXRight: roundCoord(50 + (m.innerOffset + m.width * 0.42)),
    pivotY: roundCoord(m.topY + 4),
    mass: roundCoord(Math.max(0.65, Math.min(1.65, xS * yS * 0.85 + fullness / 100 * 0.35))),
    cupLabel: cupSizeLabel(stats)
  };
}
function isConceived(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return false;
  const record = stats;
  return record.conceived === true && record.preg !== true;
}
function clampPercent(value) {
  const n = Number(value);
  if (!Number.isFinite(n))
    return 0;
  return Math.round(Math.max(0, Math.min(100, n)));
}
function percentOf(value, total) {
  const denominator = Number(total);
  if (!Number.isFinite(denominator) || denominator <= 0)
    return 0;
  return clampPercent((Number(value) || 0) / denominator * 100);
}
function maleFertilityLabel(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return "Unknown";
  const record = stats;
  const pct = Number(record.male_fertility_pct ?? record.sperm_count_pct);
  if (!Number.isFinite(pct))
    return "Unknown";
  if (pct >= 80)
    return "Very high";
  if (pct >= 60)
    return "High";
  if (pct >= 35)
    return "Average";
  if (pct >= 15)
    return "Low";
  return "Very low";
}
function maleFertilityPercent(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return 0;
  const record = stats;
  return clampPercent(record.male_fertility_pct ?? record.sperm_count_pct);
}
function semenPercent(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return 0;
  const record = stats;
  return percentOf(record.semen_ml, record.semen_capacity_ml);
}
function wombFillTop(value) {
  const pct = clampPercent(value);
  return 88 - pct / 100 * 64;
}
function wombFillHeight(value) {
  const pct = clampPercent(value);
  return pct / 100 * 64;
}
function analFillTop(value) {
  const pct = clampPercent(value);
  return 105 - pct / 100 * 90;
}
function analFillHeight(value) {
  const pct = clampPercent(value);
  return pct / 100 * 90;
}
function semenFillTop(value) {
  const pct = clampPercent(value);
  return 130 - pct / 100 * 44;
}
function semenFillHeight(value) {
  const pct = clampPercent(value);
  return pct / 100 * 44;
}
var CERVIX_OS_RADIUS = {
  "": 1.6,
  sealed: 0.6,
  firm: 1.3,
  soft: 2.2,
  open: 3.2,
  dilated: 4.2,
  kissed: 4.6,
  split: 5.4
};
var VAG_INTROITUS_Y = 148;
var VAG_OS_Y = 90;
var VAG_OVERDRIVE_MAX = 30;
var VAG_OVERDRIVE_SPAN = 32;
var ANAL_OPENING_Y = 103;
var ANAL_DEEP_Y = 22;
function cervixOsR(stats) {
  const state = cervixState(stats);
  return CERVIX_OS_RADIUS[state] ?? CERVIX_OS_RADIUS[""];
}
function cervixOsClass(stats) {
  const state = cervixState(stats);
  return state ? `os-${state}` : "os-unknown";
}
function vagDepthValue(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return 0;
  const depth = Number(stats.vag_depth_pct);
  return Number.isFinite(depth) && depth > 0 ? depth : 0;
}
function vagShaftTopY(stats) {
  const depth = vagDepthValue(stats);
  if (depth <= 0)
    return VAG_INTROITUS_Y;
  if (depth <= 100)
    return VAG_INTROITUS_Y - depth / 100 * (VAG_INTROITUS_Y - VAG_OS_Y);
  const over = Math.min(depth - 100, VAG_OVERDRIVE_MAX);
  return VAG_OS_Y - over / VAG_OVERDRIVE_MAX * VAG_OVERDRIVE_SPAN;
}
function vagDepthBar(stats) {
  const depth = vagDepthValue(stats);
  return Math.round(Math.min(depth, 100 + VAG_OVERDRIVE_MAX) / (100 + VAG_OVERDRIVE_MAX) * 100);
}
function analShaftTopY(stats) {
  if (!stats || typeof stats !== "object" || Array.isArray(stats))
    return ANAL_OPENING_Y;
  const depth = clampPercent(stats.anal_depth_pct);
  if (depth <= 0)
    return ANAL_OPENING_Y;
  return ANAL_OPENING_Y - depth / 100 * (ANAL_OPENING_Y - ANAL_DEEP_Y);
}
function computePulsePhysiology(stats, prevStats) {
  const dp = clampPercent(stats.dp);
  const desire = clampPercent(stats.desire);
  const receptivity = clampPercent(stats.womb_receptivity_pct);
  const wombFull = clampPercent(stats.womb_fullness_pct);
  const vagDepth = vagDepthValue(stats);
  const analDepth = clampPercent(stats.anal_depth_pct);
  const analFull = clampPercent(stats.anal_fullness_pct);
  const analTight = clampPercent(stats.anal_tightness_pct);
  const prostateStim = clampPercent(stats.prostate_stimulation_pct);
  const breastFull = clampPercent(stats.breast_fullness_pct);
  const nippleSens = clampPercent(stats.nipple_sensitivity_pct);
  const bladderFull = clampPercent(stats.bladder_fullness_pct);
  const bladderUrg = clampPercent(stats.urination_need_pct);
  const bladderPress = clampPercent(stats.bladder_pressure_pct);
  const semenPct = semenPercent(stats);
  const refMin = Number(stats.refractory_minutes) || 0;
  const stage = cycleStage(stats);
  const cState = cervixState(stats);
  const cLabel = cervixStateLabel(stats);
  const osR = cervixOsR(stats);
  const conceived = isConceived(stats);
  const lactating = Boolean(stats.lactating);
  const cup = cupSizeLabel(stats);
  const arousal = Math.min(100, Math.max(dp, desire, receptivity * 0.72, prostateStim * 0.88, nippleSens * 0.65, vagDepth > 0 ? Math.min(95, 38 + vagDepth * 0.45) : 0, analDepth > 0 ? Math.min(95, 35 + analDepth * 0.45) : 0));
  const arousalNorm = arousal / 100;
  const depthNorm = Math.min(1, vagDepth / 120);
  const bpmPeriodSec = `${(3.1 - arousalNorm * 2.05).toFixed(2)}s`;
  const clenchPeriodSec = `${(2.25 - Math.min(1, arousalNorm * 0.6 + depthNorm * 0.4) * 1.25).toFixed(2)}s`;
  const clenchScaleX = (0.945 - Math.min(1, arousalNorm * 0.5 + depthNorm * 0.5) * 0.085).toFixed(3);
  const analClampScaleX = (0.95 - analTight / 100 * 0.11).toFixed(3);
  const sloshDeg = `${(1.1 + Math.min(1, arousalNorm * 0.45 + (vagDepth > 100 ? 0.55 : depthNorm * 0.35)) * 2.5).toFixed(2)}deg`;
  const tremorAmpPx = `${(0.22 + Math.max(0, bladderPress - 55) / 45 * 0.68).toFixed(2)}px`;
  const dripPeriodSec = `${(2.35 - Math.max(breastFull, bladderPress) / 100 * 1.15).toFixed(2)}s`;
  const ductPulseSec = `${(2.8 - breastFull / 100 * 1.25).toFixed(2)}s`;
  const ureterPeriodSec = `${(3.8 - bladderFull / 100 * 1.55).toFixed(2)}s`;
  const isOvulating = stage === "ovulation";
  const isFertileMucus = isOvulating || receptivity >= 65;
  const isVagPenetrated = vagDepth > 0;
  const isCervixKissed = vagDepth >= 95 || cState === "kissed" || cState === "split";
  const isWombBreached = vagDepth > 100;
  const isAnalPenetrated = analDepth > 0;
  const isProstateHit = hasProstateTracking(stats) && analDepth >= 45 && prostateStim >= 25;
  const isHighArousal = arousal >= 60;
  const isBladderStrained = bladderPress >= 65 || bladderUrg >= 70;
  const isMilkLetdown = lactating || breastFull >= 60;
  const isMaleLoaded = semenPct >= 60 && refMin <= 0;
  const isMaleRecovering = refMin > 0;
  let evtWombFillSurge = false;
  let evtVagThrustIn = false;
  let evtConceivedNow = false;
  let evtEjaculated = false;
  let evtMilkLetdown = false;
  let evtAnalFillSurge = false;
  let evtAnalThrustIn = false;
  let evtProstateSpike = false;
  let evtBladderSurge = false;
  let wombFillDeltaY = 0;
  let vagThrustDeltaY = 0;
  let analFillDeltaY = 0;
  let analThrustDeltaY = 0;
  let semenDeltaY = 0;
  if (prevStats) {
    const prevWombFull = clampPercent(prevStats.womb_fullness_pct);
    const prevVagDepth = vagDepthValue(prevStats);
    const prevAnalFull = clampPercent(prevStats.anal_fullness_pct);
    const prevAnalDepth = clampPercent(prevStats.anal_depth_pct);
    const prevProstate = clampPercent(prevStats.prostate_stimulation_pct);
    const prevBladder = clampPercent(prevStats.bladder_fullness_pct);
    const prevSemenPct = semenPercent(prevStats);
    const prevRefMin = Number(prevStats.refractory_minutes) || 0;
    const prevMilkMl = Number(prevStats.milk_ml) || 0;
    const currMilkMl = Number(stats.milk_ml) || 0;
    if (wombFull > prevWombFull) {
      evtWombFillSurge = true;
      wombFillDeltaY = roundCoord(wombFillTop(prevWombFull) - wombFillTop(wombFull));
    }
    if (vagDepth > prevVagDepth) {
      evtVagThrustIn = true;
      vagThrustDeltaY = roundCoord(vagShaftTopY(prevStats) - vagShaftTopY(stats));
    }
    evtConceivedNow = !isConceived(prevStats) && conceived;
    if (semenPct < prevSemenPct || refMin > prevRefMin) {
      evtEjaculated = true;
      semenDeltaY = roundCoord(semenFillTop(prevSemenPct) - semenFillTop(semenPct));
    }
    evtMilkLetdown = currMilkMl < prevMilkMl || !prevStats.lactating && lactating;
    if (analFull > prevAnalFull) {
      evtAnalFillSurge = true;
      analFillDeltaY = roundCoord(analFillTop(prevAnalFull) - analFillTop(analFull));
    }
    if (analDepth > prevAnalDepth) {
      evtAnalThrustIn = true;
      analThrustDeltaY = roundCoord(analShaftTopY(prevStats) - analShaftTopY(stats));
    }
    evtProstateSpike = prostateStim - prevProstate >= 12;
    evtBladderSurge = bladderFull - prevBladder >= 12;
  }
  const cervixTip = `Cervix · ${cLabel} · Os ${osR.toFixed(1)}mm`;
  const wombTip = conceived ? `Uterus · Pregnant (${Number(stats.days_preg) || 0}d) · ${wombFull}%` : `Uterus · ${wombFull}% Full · ${receptivity}% Receptive`;
  const ovaryTip = isOvulating ? `Ovaries · Ovulating · ${fertilityRiskLabel(stats)} Risk` : `Ovaries · ${cycleStageLabel(stats)} · ${fertilityRiskLabel(stats)}`;
  const vagTip = isWombBreached ? `Canal · ${vagDepth}% Womb Breach` : isVagPenetrated ? `Canal · ${vagDepth}% Depth · Clenching` : isFertileMucus ? `Canal · Fertile Mucus Active` : `Canal · Resting`;
  const breastTip = `Breasts${cup ? ` (${cup})` : ""} · ${breastFull}% Full${lactating ? " · Lactating" : ""}`;
  const nippleTip = `Nipples · ${nippleSens}% Sensitivity${lactating ? " · Letdown" : ""}`;
  const maleTip = refMin > 0 ? `Phallus · Recovery (~${refMin}m)` : `Phallus · Ready · ${semenPct}% Loaded`;
  const testesTip = `Testes · ${Number(stats.semen_ml ?? stats.semen_volume_ml) || 0}/${Number(stats.semen_capacity_ml) || 0} ml · ${maleFertilityLabel(stats)}`;
  const analTip = isAnalPenetrated ? `Rectum · ${analDepth}% Depth · ${analTight}% Tight` : `Rectum · ${analFull}% Full · ${analTight}% Tight`;
  const prostateTip = `Prostate · ${prostateStim}% Stimulated${isProstateHit ? " · Contact" : ""}`;
  const bladderTip = `Bladder · ${bladderFull}% Full · ${bladderPress}% Pressure`;
  const kidneyTip = `Renal · Ureters Active · ${bladderUrg}% Urge`;
  return {
    bpmPeriodSec,
    clenchPeriodSec,
    clenchScaleX,
    analClampScaleX,
    sloshDeg,
    tremorAmpPx,
    dripPeriodSec,
    ductPulseSec,
    ureterPeriodSec,
    isOvulating,
    isFertileMucus,
    isVagPenetrated,
    isCervixKissed,
    isWombBreached,
    isAnalPenetrated,
    isProstateHit,
    isHighArousal,
    isBladderStrained,
    isMilkLetdown,
    isMaleLoaded,
    isMaleRecovering,
    evtWombFillSurge,
    evtVagThrustIn,
    evtConceivedNow,
    evtEjaculated,
    evtMilkLetdown,
    evtAnalFillSurge,
    evtAnalThrustIn,
    evtProstateSpike,
    evtBladderSurge,
    wombFillDeltaY,
    vagThrustDeltaY,
    analFillDeltaY,
    analThrustDeltaY,
    semenDeltaY,
    cervixTip,
    wombTip,
    ovaryTip,
    vagTip,
    breastTip,
    nippleTip,
    maleTip,
    testesTip,
    analTip,
    prostateTip,
    bladderTip,
    kidneyTip,
    scrotumMass: roundCoord(0.85 + semenPct / 100 * 0.65),
    wombMass: roundCoord(0.85 + wombFull / 100 * 0.55 + (conceived ? 0.2 : 0)),
    bladderMass: roundCoord(0.8 + bladderFull / 100 * 0.7)
  };
}
var BOUND_PT_INTERACTION_HOSTS = new WeakSet;
var BOUND_PT_TAB_BARS = new WeakSet;
var JIGGLE_PRESETS = {
  "breast-l": {
    stiffness: 182,
    damping: 6.9,
    rotStiffness: 158,
    rotDamping: 6.4,
    sqStiffness: 222,
    sqDamping: 8,
    maxX: 6.8,
    maxY: 8.2,
    maxRot: 12.5,
    maxSq: 0.17,
    maxSkew: 5.2,
    rotFromX: -1.15,
    rotFromY: -0.38,
    sloshGain: 1.15,
    tipGain: 1,
    shortName: "Left Breast",
    dragVerb: "Pull",
    hudLabel: "Recoil · Left Breast"
  },
  "breast-r": {
    stiffness: 182,
    damping: 6.9,
    rotStiffness: 158,
    rotDamping: 6.4,
    sqStiffness: 222,
    sqDamping: 8,
    maxX: 6.8,
    maxY: 8.2,
    maxRot: 12.5,
    maxSq: 0.17,
    maxSkew: 5.2,
    rotFromX: -1.15,
    rotFromY: 0.38,
    sloshGain: 1.15,
    tipGain: 1,
    shortName: "Right Breast",
    dragVerb: "Pull",
    hudLabel: "Recoil · Right Breast"
  },
  scrotum: {
    stiffness: 122,
    damping: 5.4,
    rotStiffness: 106,
    rotDamping: 4.9,
    sqStiffness: 192,
    sqDamping: 7.2,
    maxX: 5.8,
    maxY: 6.8,
    maxRot: 18.5,
    maxSq: 0.15,
    maxSkew: 5.8,
    rotFromX: -2.2,
    rotFromY: 0,
    sloshGain: 0.45,
    tipGain: 0,
    shortName: "Scrotal Sac",
    dragVerb: "Swing",
    hudLabel: "Pendulum · Scrotum"
  },
  "testis-l": {
    stiffness: 165,
    damping: 6.2,
    rotStiffness: 142,
    rotDamping: 5.6,
    sqStiffness: 230,
    sqDamping: 8.2,
    maxX: 4.2,
    maxY: 5.4,
    maxRot: 14.5,
    maxSq: 0.16,
    maxSkew: 4.4,
    rotFromX: -1.8,
    rotFromY: -0.25,
    sloshGain: 1.25,
    tipGain: 0,
    shortName: "Left Testis",
    dragVerb: "Pull",
    hudLabel: "Bounce · Left Testis"
  },
  "testis-r": {
    stiffness: 165,
    damping: 6.2,
    rotStiffness: 142,
    rotDamping: 5.6,
    sqStiffness: 230,
    sqDamping: 8.2,
    maxX: 4.2,
    maxY: 5.4,
    maxRot: 14.5,
    maxSq: 0.16,
    maxSkew: 4.4,
    rotFromX: -1.8,
    rotFromY: 0.25,
    sloshGain: 1.25,
    tipGain: 0,
    shortName: "Right Testis",
    dragVerb: "Pull",
    hudLabel: "Bounce · Right Testis"
  },
  penis: {
    stiffness: 236,
    damping: 6.8,
    rotStiffness: 210,
    rotDamping: 6,
    sqStiffness: 265,
    sqDamping: 8.5,
    maxX: 4.8,
    maxY: 6,
    maxRot: 22.5,
    maxSq: 0.15,
    maxSkew: 6.2,
    rotFromX: 2.3,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0.95,
    shortName: "Phallus",
    dragVerb: "Flex",
    hudLabel: "Spring · Phallus"
  },
  womb: {
    stiffness: 162,
    damping: 7.8,
    rotStiffness: 170,
    rotDamping: 8,
    sqStiffness: 210,
    sqDamping: 8.4,
    maxX: 4,
    maxY: 5,
    maxRot: 7.5,
    maxSq: 0.14,
    maxSkew: 3.8,
    rotFromX: 0.9,
    rotFromY: 0,
    sloshGain: 1.35,
    tipGain: 1.1,
    shortName: "Uterus",
    dragVerb: "Stretch",
    hudLabel: "Ripple · Uterus"
  },
  "ovary-l": {
    stiffness: 204,
    damping: 6.8,
    rotStiffness: 174,
    rotDamping: 6.2,
    sqStiffness: 242,
    sqDamping: 8.2,
    maxX: 2.6,
    maxY: 3.4,
    maxRot: 9.5,
    maxSq: 0.12,
    maxSkew: 3.2,
    rotFromX: 0.8,
    rotFromY: -1.85,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Left Ovary",
    dragVerb: "Tug",
    hudLabel: "Flutter · Left Ovary"
  },
  "ovary-r": {
    stiffness: 204,
    damping: 6.8,
    rotStiffness: 174,
    rotDamping: 6.2,
    sqStiffness: 242,
    sqDamping: 8.2,
    maxX: 2.6,
    maxY: 3.4,
    maxRot: 9.5,
    maxSq: 0.12,
    maxSkew: 3.2,
    rotFromX: 0.8,
    rotFromY: 1.85,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Right Ovary",
    dragVerb: "Tug",
    hudLabel: "Flutter · Right Ovary"
  },
  vagina: {
    stiffness: 196,
    damping: 7.8,
    rotStiffness: 182,
    rotDamping: 7.6,
    sqStiffness: 224,
    sqDamping: 8.2,
    maxX: 3.4,
    maxY: 4.4,
    maxRot: 6,
    maxSq: 0.14,
    maxSkew: 4,
    rotFromX: -0.9,
    rotFromY: 0,
    sloshGain: 0.45,
    tipGain: 0,
    shortName: "Vaginal Canal",
    dragVerb: "Stretch",
    hudLabel: "Clench · Vaginal Canal"
  },
  "vag-shaft": {
    stiffness: 242,
    damping: 7.6,
    rotStiffness: 226,
    rotDamping: 8.2,
    sqStiffness: 252,
    sqDamping: 8.6,
    maxX: 2.2,
    maxY: 6.2,
    maxRot: 4.2,
    maxSq: 0.11,
    maxSkew: 2.4,
    rotFromX: 0.7,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Canal Shaft",
    dragVerb: "Thrust",
    hudLabel: "Thrust · Vaginal Canal"
  },
  prostate: {
    stiffness: 232,
    damping: 8.6,
    rotStiffness: 208,
    rotDamping: 8.4,
    sqStiffness: 256,
    sqDamping: 9,
    maxX: 3.2,
    maxY: 3.6,
    maxRot: 8.5,
    maxSq: 0.16,
    maxSkew: 3.4,
    rotFromX: 0.6,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Prostate",
    dragVerb: "Press",
    hudLabel: "Throb · Prostate"
  },
  anal: {
    stiffness: 206,
    damping: 8.4,
    rotStiffness: 192,
    rotDamping: 8.4,
    sqStiffness: 236,
    sqDamping: 8.8,
    maxX: 3.4,
    maxY: 4.2,
    maxRot: 5.8,
    maxSq: 0.13,
    maxSkew: 3.8,
    rotFromX: -0.6,
    rotFromY: 0,
    sloshGain: 1.2,
    tipGain: 0,
    shortName: "Rectal Canal",
    dragVerb: "Stretch",
    hudLabel: "Clamp · Rectal Canal"
  },
  "anal-shaft": {
    stiffness: 242,
    damping: 7.6,
    rotStiffness: 226,
    rotDamping: 8.2,
    sqStiffness: 252,
    sqDamping: 8.6,
    maxX: 2.2,
    maxY: 5.8,
    maxRot: 4.2,
    maxSq: 0.11,
    maxSkew: 2.4,
    rotFromX: 0.7,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Rectal Shaft",
    dragVerb: "Thrust",
    hudLabel: "Thrust · Rectal Canal"
  },
  bladder: {
    stiffness: 145,
    damping: 6,
    rotStiffness: 142,
    rotDamping: 6.2,
    sqStiffness: 188,
    sqDamping: 6.6,
    maxX: 4.8,
    maxY: 5.8,
    maxRot: 9,
    maxSq: 0.17,
    maxSkew: 4.6,
    rotFromX: 1,
    rotFromY: 0,
    sloshGain: 1.5,
    tipGain: 0,
    shortName: "Bladder",
    dragVerb: "Slosh",
    hudLabel: "Slosh · Bladder"
  },
  "kidney-l": {
    stiffness: 214,
    damping: 7.4,
    rotStiffness: 184,
    rotDamping: 6.8,
    sqStiffness: 248,
    sqDamping: 8.6,
    maxX: 2.2,
    maxY: 2.8,
    maxRot: 8.5,
    maxSq: 0.12,
    maxSkew: 2.8,
    rotFromX: 0.9,
    rotFromY: -1.4,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Left Kidney",
    dragVerb: "Cushion",
    hudLabel: "Bolus · Left Kidney"
  },
  "kidney-r": {
    stiffness: 214,
    damping: 7.4,
    rotStiffness: 184,
    rotDamping: 6.8,
    sqStiffness: 248,
    sqDamping: 8.6,
    maxX: 2.2,
    maxY: 2.8,
    maxRot: 8.5,
    maxSq: 0.12,
    maxSkew: 2.8,
    rotFromX: 0.9,
    rotFromY: 1.4,
    sloshGain: 0,
    tipGain: 0,
    shortName: "Right Kidney",
    dragVerb: "Cushion",
    hudLabel: "Bolus · Right Kidney"
  }
};
var JIGGLE_STATES = new WeakMap;
var ACTIVE_JIGGLES = new Set;
var jiggleRafId = null;
var jiggleLastTs = 0;
function prefersReducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function softClamp(value, limit) {
  if (limit <= 0)
    return 0;
  return limit * Math.tanh(value / limit);
}
function getOrCreateJiggleState(el) {
  const existing = JIGGLE_STATES.get(el);
  if (existing)
    return existing;
  const kind = el.getAttribute("data-pt-jiggle") || "";
  const preset = JIGGLE_PRESETS[kind];
  if (!preset)
    return null;
  const rawMass = Number(el.getAttribute("data-pt-mass"));
  const mass = Number.isFinite(rawMass) && rawMass > 0.3 ? Math.max(0.5, Math.min(2, rawMass)) : 1;
  const originParts = (el.getAttribute("data-pt-origin") || "50 50").trim().split(/\s+/);
  const originX = Number(originParts[0]) || 50;
  const originY = Number(originParts[1]) || 50;
  const state = {
    el,
    zone: el.closest(".pt-bio-zone"),
    kind,
    preset,
    mass,
    originX,
    originY,
    x: 0,
    y: 0,
    rot: 0,
    sq: 0,
    skew: 0,
    vx: 0,
    vy: 0,
    vRot: 0,
    vSq: 0,
    vSkew: 0,
    slosh: 0,
    vSlosh: 0,
    tipX: 0,
    tipY: 0,
    vTipX: 0,
    vTipY: 0,
    tugX: 0,
    tugY: 0,
    grabbed: false,
    targetX: 0,
    targetY: 0,
    targetRot: 0,
    targetSq: 0,
    targetSkew: 0
  };
  JIGGLE_STATES.set(el, state);
  return state;
}
function applyJiggleTransform(s) {
  const p = s.preset;
  const sx = 1 + s.sq;
  const sy = 1 / Math.max(0.74, sx);
  const skewStr = Math.abs(s.skew) > 0.04 ? ` skewX(${s.skew.toFixed(2)}deg)` : "";
  s.el.style.transformOrigin = `${s.originX}px ${s.originY}px`;
  s.el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.rot.toFixed(2)}deg)${skewStr} scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  const normX = Math.max(-1.35, Math.min(1.35, s.x / Math.max(1, p.maxX)));
  const normY = Math.max(-1.35, Math.min(1.35, s.y / Math.max(1, p.maxY)));
  const tension = Math.min(1, Math.hypot(normX, normY) * 0.76 + Math.abs(s.sq) * 1.6);
  s.el.style.setProperty("--jg-x", normX.toFixed(3));
  s.el.style.setProperty("--jg-y", normY.toFixed(3));
  s.el.style.setProperty("--jg-tension", tension.toFixed(3));
  if (s.zone && s.grabbed) {
    s.zone.style.setProperty("--zone-tension", tension.toFixed(3));
  }
  if (p.sloshGain > 0) {
    s.el.style.setProperty("--jg-slosh", `${s.slosh.toFixed(2)}deg`);
    s.el.style.setProperty("--jg-slosh-y", `${(-Math.abs(s.slosh) * 0.07 + s.sq * 2).toFixed(2)}px`);
  }
  if (p.tipGain > 0) {
    s.el.style.setProperty("--jg-tip-x", `${s.tipX.toFixed(2)}px`);
    s.el.style.setProperty("--jg-tip-y", `${s.tipY.toFixed(2)}px`);
  }
}
function clearJiggleTransform(s) {
  s.x = 0;
  s.y = 0;
  s.rot = 0;
  s.sq = 0;
  s.skew = 0;
  s.vx = 0;
  s.vy = 0;
  s.vRot = 0;
  s.vSq = 0;
  s.vSkew = 0;
  s.slosh = 0;
  s.vSlosh = 0;
  s.tipX = 0;
  s.tipY = 0;
  s.vTipX = 0;
  s.vTipY = 0;
  s.tugX = 0;
  s.tugY = 0;
  s.el.style.transform = "";
  s.el.style.removeProperty("--jg-x");
  s.el.style.removeProperty("--jg-y");
  s.el.style.removeProperty("--jg-tension");
  s.el.style.removeProperty("--jg-slosh");
  s.el.style.removeProperty("--jg-slosh-y");
  s.el.style.removeProperty("--jg-tip-x");
  s.el.style.removeProperty("--jg-tip-y");
  s.zone?.style.removeProperty("--zone-tension");
}
function stepJiggleLoop(now) {
  const rawDt = jiggleLastTs ? (now - jiggleLastTs) / 1000 : 1 / 60;
  jiggleLastTs = now;
  const dt = Math.min(0.032, Math.max(0.004, rawDt));
  const subSteps = dt > 0.016 ? 2 : 1;
  const h = dt / subSteps;
  for (const s of Array.from(ACTIVE_JIGGLES)) {
    if (!s.el.isConnected) {
      ACTIVE_JIGGLES.delete(s);
      continue;
    }
    const p = s.preset;
    const kScale = 1 / Math.pow(s.mass, 0.72);
    const dScale = 1 / Math.pow(s.mass, 0.34);
    const k = p.stiffness * kScale;
    const c = p.damping * dScale;
    const rk = p.rotStiffness * kScale;
    const rc = p.rotDamping * dScale;
    const sk = p.sqStiffness * kScale;
    const sc = p.sqDamping * dScale;
    for (let i = 0;i < subSteps; i += 1) {
      let ax;
      let ay;
      let aRot;
      let aSq;
      let aSkew;
      if (s.grabbed) {
        ax = (s.targetX - s.x) * 540 - s.vx * 44;
        ay = (s.targetY - s.y) * 540 - s.vy * 44;
        aRot = (s.targetRot - s.rot) * 490 - s.vRot * 42;
        aSq = (s.targetSq - s.sq) * 520 - s.vSq * 42;
        aSkew = (s.targetSkew - s.skew) * 490 - s.vSkew * 42;
      } else {
        const eqRot = s.tugX * p.rotFromX * 0.55 + s.tugY * p.rotFromY * 0.55;
        const eqSkew = softClamp(s.tugX * 0.5, p.maxSkew * 0.6);
        ax = -k * (s.x - s.tugX) - c * s.vx;
        ay = -k * (s.y - s.tugY) - c * s.vy;
        aRot = -rk * (s.rot - eqRot) - rc * s.vRot;
        aSq = -sk * s.sq - sc * s.vSq;
        aSkew = -rk * 1.15 * (s.skew - eqSkew) - rc * 1.1 * s.vSkew;
      }
      s.vx += ax * h;
      s.vy += ay * h;
      s.vRot += aRot * h;
      s.vSq += aSq * h;
      s.vSkew += aSkew * h;
      s.x += s.vx * h;
      s.y += s.vy * h;
      s.rot += s.vRot * h;
      s.sq += s.vSq * h;
      s.skew += s.vSkew * h;
      if (p.sloshGain > 0) {
        const sloshDrive = (-ax * 0.26 - s.rot * 56) * p.sloshGain;
        const aSlosh = -92 * s.slosh - 2.9 * s.vSlosh + sloshDrive;
        s.vSlosh += aSlosh * h;
        s.slosh = softClamp(s.slosh + s.vSlosh * h, 14);
      }
      if (p.tipGain > 0) {
        const aTipX = -175 * s.tipX - 5.8 * s.vTipX - ax * 0.56 * p.tipGain;
        const aTipY = -175 * s.tipY - 5.8 * s.vTipY - ay * 0.58 * p.tipGain;
        s.vTipX += aTipX * h;
        s.vTipY += aTipY * h;
        s.tipX = softClamp(s.tipX + s.vTipX * h, 3.2);
        s.tipY = softClamp(s.tipY + s.vTipY * h, 3.6);
      }
    }
    if (!s.grabbed) {
      s.x = softClamp(s.x, p.maxX * 1.45);
      s.y = softClamp(s.y, p.maxY * 1.45);
      s.rot = softClamp(s.rot, p.maxRot * 1.45);
      s.sq = softClamp(s.sq, p.maxSq * 1.35);
      s.skew = softClamp(s.skew, p.maxSkew * 1.35);
    }
    if (s.grabbed) {
      applyJiggleTransform(s);
      continue;
    }
    const energy = Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.tugX) + Math.abs(s.tugY) + Math.abs(s.rot) * 0.25 + Math.abs(s.skew) * 0.2 + Math.abs(s.sq) * 20 + Math.abs(s.slosh) * 0.16 + Math.abs(s.tipX) + Math.abs(s.tipY) + (Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vRot) * 0.15 + Math.abs(s.vSq) * 8 + Math.abs(s.vSlosh) * 0.04 + Math.abs(s.vTipX) * 0.1 + Math.abs(s.vTipY) * 0.1) * 0.08;
    if (energy < 0.032) {
      clearJiggleTransform(s);
      ACTIVE_JIGGLES.delete(s);
    } else {
      applyJiggleTransform(s);
    }
  }
  if (ACTIVE_JIGGLES.size > 0) {
    jiggleRafId = window.requestAnimationFrame(stepJiggleLoop);
  } else {
    jiggleRafId = null;
    jiggleLastTs = 0;
  }
}
function ensureJiggleLoop() {
  if (jiggleRafId !== null || ACTIVE_JIGGLES.size === 0)
    return;
  jiggleLastTs = performance.now();
  jiggleRafId = window.requestAnimationFrame(stepJiggleLoop);
}
function impulseJigglePart(el, ivx, ivy, isq = 0, iRot) {
  if (!el || prefersReducedMotion())
    return;
  const s = getOrCreateJiggleState(el);
  if (!s)
    return;
  const p = s.preset;
  s.vx = Math.max(-185, Math.min(185, s.vx + ivx));
  s.vy = Math.max(-185, Math.min(185, s.vy + ivy));
  const rotKick = iRot !== undefined ? iRot : ivx * p.rotFromX * 0.9 + ivy * p.rotFromY * 0.8;
  s.vRot = Math.max(-360, Math.min(360, s.vRot + rotKick));
  s.vSkew = Math.max(-140, Math.min(140, s.vSkew + ivx * 0.42));
  const sqKick = isq || -ivy * 0.013 + Math.abs(ivx) * 0.006;
  s.vSq = Math.max(-4.8, Math.min(4.8, s.vSq + sqKick));
  if (p.sloshGain > 0) {
    s.vSlosh = Math.max(-240, Math.min(240, s.vSlosh - ivx * 1.6 * p.sloshGain));
  }
  ACTIVE_JIGGLES.add(s);
  ensureJiggleLoop();
}
function setNeighborTug(el, tx, ty, bucket) {
  if (!el || prefersReducedMotion())
    return;
  const n = getOrCreateJiggleState(el);
  if (!n || n.grabbed)
    return;
  n.tugX = softClamp(tx, n.preset.maxX * 0.55);
  n.tugY = softClamp(ty, n.preset.maxY * 0.55);
  bucket.add(n);
  ACTIVE_JIGGLES.add(n);
  ensureJiggleLoop();
}
function applySympatheticDragTension(source, bucket) {
  const svg = source.el.closest("svg");
  if (!svg)
    return;
  const { kind, targetX: tx, targetY: ty } = source;
  switch (kind) {
    case "breast-l":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="breast-r"]'), tx * 0.22, ty * 0.26, bucket);
      break;
    case "breast-r":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="breast-l"]'), tx * 0.22, ty * 0.26, bucket);
      break;
    case "penis":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="scrotum"]'), tx * 0.28, ty * 0.34, bucket);
      break;
    case "testis-l":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="testis-r"]'), tx * 0.26, ty * 0.24, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="penis"]'), tx * 0.14, ty * 0.16, bucket);
      break;
    case "testis-r":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="testis-l"]'), tx * 0.26, ty * 0.24, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="penis"]'), tx * 0.14, ty * 0.16, bucket);
      break;
    case "womb":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="ovary-l"]'), tx * 0.34, ty * 0.38, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="ovary-r"]'), tx * 0.34, ty * 0.38, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="vagina"]'), tx * 0.2, ty * 0.24, bucket);
      break;
    case "ovary-l":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="womb"]'), tx * 0.24, ty * 0.26, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="ovary-r"]'), tx * 0.1, ty * 0.1, bucket);
      break;
    case "ovary-r":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="womb"]'), tx * 0.24, ty * 0.26, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="ovary-l"]'), tx * 0.1, ty * 0.1, bucket);
      break;
    case "vagina":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="womb"]'), tx * 0.26, ty * 0.3, bucket);
      break;
    case "vag-shaft":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="womb"]'), tx * 0.32, Math.min(0, ty) * 0.48 + ty * 0.14, bucket);
      break;
    case "anal":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="prostate"]'), tx * 0.28, ty * 0.26, bucket);
      break;
    case "prostate":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="anal"]'), tx * 0.24, ty * 0.22, bucket);
      break;
    case "anal-shaft":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="prostate"]'), -Math.abs(ty) * 0.22 + tx * 0.3, ty * 0.28, bucket);
      break;
    case "bladder":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="kidney-l"]'), tx * 0.18, Math.max(0, ty) * 0.24, bucket);
      setNeighborTug(svg.querySelector('[data-pt-jiggle="kidney-r"]'), tx * 0.18, Math.max(0, ty) * 0.24, bucket);
      break;
    case "kidney-l":
    case "kidney-r":
      setNeighborTug(svg.querySelector('[data-pt-jiggle="bladder"]'), tx * 0.22, ty * 0.24, bucket);
      break;
    default:
      break;
  }
}
function triggerSympatheticJiggle(sourceEl, kind, ivx, ivy, isq) {
  const svg = sourceEl.closest("svg");
  const zone = sourceEl.closest(".pt-bio-zone");
  const page = sourceEl.closest(".pt-page");
  if (zone) {
    triggerZoneTransientClass(zone, "pt-fx-jiggle", 720);
  }
  if (!svg)
    return;
  switch (kind) {
    case "breast-l":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="breast-r"]'), ivx * 0.36, ivy * 0.4, isq * 0.32);
      break;
    case "breast-r":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="breast-l"]'), ivx * 0.36, ivy * 0.4, isq * 0.32);
      break;
    case "testis-l":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-r"]'), ivx * 0.34, ivy * 0.3, isq * 0.26);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="scrotum"]'), ivx * 0.4, ivy * 0.36, isq * 0.25);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="penis"]'), ivx * 0.18, ivy * 0.2, isq * 0.16);
      break;
    case "testis-r":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-l"]'), ivx * 0.34, ivy * 0.3, isq * 0.26);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="scrotum"]'), ivx * 0.4, ivy * 0.36, isq * 0.25);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="penis"]'), ivx * 0.18, ivy * 0.2, isq * 0.16);
      break;
    case "scrotum":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-l"]'), ivx * 0.3, ivy * 0.34, isq * 0.28);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-r"]'), ivx * 0.3, ivy * 0.34, isq * 0.28);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="penis"]'), ivx * 0.26, ivy * 0.26, isq * 0.22);
      break;
    case "penis":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="scrotum"]'), ivx * 0.36, ivy * 0.38, isq * 0.26);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-l"]'), ivx * 0.22, ivy * 0.26, isq * 0.2);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="testis-r"]'), ivx * 0.22, ivy * 0.26, isq * 0.2);
      break;
    case "womb":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="ovary-l"]'), ivx * 0.34, ivy * 0.36, isq * 0.24);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="ovary-r"]'), ivx * 0.34, ivy * 0.36, isq * 0.24);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="vagina"]'), ivx * 0.22, ivy * 0.26, isq * 0.2);
      break;
    case "ovary-l":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="womb"]'), ivx * 0.28, ivy * 0.3, isq * 0.22);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="ovary-r"]'), ivx * 0.16, ivy * 0.16, isq * 0.14);
      break;
    case "ovary-r":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="womb"]'), ivx * 0.28, ivy * 0.3, isq * 0.22);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="ovary-l"]'), ivx * 0.16, ivy * 0.16, isq * 0.14);
      break;
    case "vagina":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="womb"]'), ivx * 0.32, ivy * 0.34, isq * 0.26);
      break;
    case "vag-shaft":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="womb"]'), ivx * 0.36, -Math.abs(ivy) * 0.48 - 18, 0.85);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="vagina"]'), ivx * 0.28, ivy * 0.3, isq * 0.28);
      break;
    case "prostate":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="anal"]'), ivx * 0.26, ivy * 0.26, isq * 0.22);
      if (page) {
        impulseJigglePart(page.querySelector('[data-pt-jiggle="penis"]'), ivx * 0.34, -Math.abs(ivy) * 0.45 - 26, -0.8);
      }
      break;
    case "anal":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="prostate"]'), ivx * 0.32, ivy * 0.3, isq * 0.26);
      break;
    case "anal-shaft":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="prostate"]'), -Math.abs(ivy) * 0.32 + ivx * 0.26, ivy * 0.32, 0.75);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="anal"]'), ivx * 0.3, ivy * 0.32, isq * 0.3);
      if (page) {
        impulseJigglePart(page.querySelector('[data-pt-jiggle="penis"]'), ivx * 0.24, -Math.abs(ivy) * 0.36 - 18, -0.65);
      }
      break;
    case "bladder":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="kidney-l"]'), ivx * 0.22, ivy * 0.24, isq * 0.18);
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="kidney-r"]'), ivx * 0.22, ivy * 0.24, isq * 0.18);
      break;
    case "kidney-l":
    case "kidney-r":
      impulseJigglePart(svg.querySelector('[data-pt-jiggle="bladder"]'), ivx * 0.28, Math.abs(ivy) * 0.32 + 16, 0.65);
      break;
    default:
      break;
  }
}
function svgMetricsFor(el) {
  const svg = el.closest("svg");
  if (!svg)
    return { svg: null, sx: 1, sy: 1, vbX: 0, vbY: 0, rect: null };
  const rect = svg.getBoundingClientRect();
  const vb = svg.viewBox?.baseVal;
  const vbX = vb ? vb.x : 0;
  const vbY = vb ? vb.y : 0;
  const vbW = vb && vb.width > 0 ? vb.width : rect.width || 100;
  const vbH = vb && vb.height > 0 ? vb.height : rect.height || 100;
  return {
    svg,
    sx: rect.width > 0 ? vbW / rect.width : 1,
    sy: rect.height > 0 ? vbH / rect.height : 1,
    vbX,
    vbY,
    rect
  };
}
function triggerSvgTouchRipple(svg, clientX, clientY) {
  if (!svg || prefersReducedMotion())
    return;
  const ripple = svg.querySelector(".pt-touch-ripple");
  if (!ripple)
    return;
  const { sx, sy, vbX, vbY, rect } = svgMetricsFor(svg);
  if (!rect || rect.width <= 0 || rect.height <= 0)
    return;
  const cx = vbX + (clientX - rect.left) * sx;
  const cy = vbY + (clientY - rect.top) * sy;
  ripple.setAttribute("cx", cx.toFixed(1));
  ripple.setAttribute("cy", cy.toFixed(1));
  ripple.classList.remove("is-rippling");
  ripple.getBoundingClientRect();
  ripple.classList.add("is-rippling");
}
function updateTabBarFadeClasses(bar) {
  const maxScroll = Math.max(0, bar.scrollWidth - bar.clientWidth);
  const hasOverflow = maxScroll > 2;
  bar.classList.toggle("has-overflow", hasOverflow);
  bar.classList.toggle("can-scroll-left", hasOverflow && bar.scrollLeft > 4);
  bar.classList.toggle("can-scroll-right", hasOverflow && bar.scrollLeft < maxScroll - 4);
}
function bindHorizontalTabBars(host) {
  const bars = Array.from(host.querySelectorAll(".pt-tab-bar"));
  for (const bar of bars) {
    updateTabBarFadeClasses(bar);
    if (BOUND_PT_TAB_BARS.has(bar))
      continue;
    BOUND_PT_TAB_BARS.add(bar);
    let touchStartX = 0;
    let touchStartY = 0;
    let touchAxis = "none";
    let mouseDown = false;
    let mousePointerId = null;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let didDrag = false;
    let suppressClickUntil = 0;
    const isOverflowing = () => bar.scrollWidth > bar.clientWidth + 2;
    bar.addEventListener("scroll", () => updateTabBarFadeClasses(bar), { passive: true });
    bar.addEventListener("touchstart", (event) => {
      if (!isOverflowing())
        return;
      const t = event.touches[0];
      if (!t)
        return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchAxis = "none";
      event.stopPropagation();
    }, { passive: true });
    bar.addEventListener("touchmove", (event) => {
      if (!isOverflowing())
        return;
      const t = event.touches[0];
      if (!t)
        return;
      const dx = Math.abs(t.clientX - touchStartX);
      const dy = Math.abs(t.clientY - touchStartY);
      if (touchAxis === "none" && (dx > 5 || dy > 5)) {
        touchAxis = dx >= dy * 0.85 ? "x" : "y";
      }
      if (touchAxis !== "y") {
        event.stopPropagation();
      }
    }, { passive: true });
    bar.addEventListener("touchend", (event) => {
      if (isOverflowing() && touchAxis !== "y")
        event.stopPropagation();
      touchAxis = "none";
    }, { passive: true });
    bar.addEventListener("touchcancel", () => {
      touchAxis = "none";
    }, { passive: true });
    bar.addEventListener("wheel", (event) => {
      if (!isOverflowing())
        return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta === 0)
        return;
      const next = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, bar.scrollLeft + delta));
      if (next !== bar.scrollLeft || Math.abs(event.deltaX) > 0) {
        bar.scrollLeft = next;
        event.preventDefault();
        event.stopPropagation();
        updateTabBarFadeClasses(bar);
      }
    }, { passive: false });
    bar.addEventListener("pointerdown", (event) => {
      if (!isOverflowing())
        return;
      event.stopPropagation();
      if (event.pointerType === "touch" || event.button !== 0)
        return;
      mouseDown = true;
      mousePointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartScroll = bar.scrollLeft;
      didDrag = false;
    });
    bar.addEventListener("pointermove", (event) => {
      if (isOverflowing())
        event.stopPropagation();
      if (!mouseDown || event.pointerId !== mousePointerId)
        return;
      const dx = event.clientX - dragStartX;
      if (!didDrag && Math.abs(dx) > 5) {
        didDrag = true;
        bar.classList.add("is-dragging");
        try {
          bar.setPointerCapture(event.pointerId);
        } catch {}
      }
      if (didDrag) {
        bar.scrollLeft = dragStartScroll - dx;
        event.preventDefault();
        updateTabBarFadeClasses(bar);
      }
    });
    const endMouseDrag = (event) => {
      if (isOverflowing())
        event.stopPropagation();
      if (!mouseDown || mousePointerId !== null && event.pointerId !== mousePointerId)
        return;
      if (didDrag) {
        suppressClickUntil = performance.now() + 220;
        bar.classList.remove("is-dragging");
        try {
          bar.releasePointerCapture(event.pointerId);
        } catch {}
      }
      mouseDown = false;
      mousePointerId = null;
      didDrag = false;
    };
    bar.addEventListener("pointerup", endMouseDrag);
    bar.addEventListener("pointercancel", endMouseDrag);
    bar.addEventListener("click", (event) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const tab = event.target?.closest?.(".pt-tab");
      if (tab && bar.contains(tab) && isOverflowing()) {
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      }
    }, true);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => updateTabBarFadeClasses(bar));
      ro.observe(bar);
    }
    window.requestAnimationFrame(() => updateTabBarFadeClasses(bar));
  }
}
function triggerZoneTransientClass(el, className, durationMs = 780) {
  if (!el || !(el instanceof HTMLElement))
    return;
  const timers = el.__ptFxTimers || new Map;
  el.__ptFxTimers = timers;
  const existing = timers.get(className);
  if (existing !== undefined)
    window.clearTimeout(existing);
  el.classList.remove(className);
  el.offsetWidth;
  el.classList.add(className);
  timers.set(className, window.setTimeout(() => {
    el.classList.remove(className);
    timers.delete(className);
  }, durationMs));
}
function showZoneHud(zone, text, autoHideMs, tension) {
  if (!zone)
    return;
  const hud = zone.querySelector(".pt-part-hud");
  if (!hud)
    return;
  const flagged = hud;
  if (flagged.__ptHudTimer !== undefined) {
    window.clearTimeout(flagged.__ptHudTimer);
    flagged.__ptHudTimer = undefined;
  }
  hud.textContent = text;
  hud.classList.add("is-visible");
  if (tension !== undefined) {
    hud.classList.add("is-dragging-hud");
    hud.style.setProperty("--hud-tension", Math.max(0, Math.min(1, tension)).toFixed(3));
  } else {
    hud.classList.remove("is-dragging-hud");
    hud.style.removeProperty("--hud-tension");
  }
  if (autoHideMs) {
    hud.classList.add("is-reflex");
    flagged.__ptHudTimer = window.setTimeout(() => {
      hud.classList.remove("is-visible", "is-reflex", "is-dragging-hud");
      hud.style.removeProperty("--hud-tension");
      flagged.__ptHudTimer = undefined;
    }, autoHideMs);
  } else {
    hud.classList.remove("is-reflex");
  }
}
function hideZoneHud(zone) {
  if (!zone)
    return;
  const hud = zone.querySelector(".pt-part-hud");
  if (!hud || hud.classList.contains("is-reflex"))
    return;
  hud.classList.remove("is-visible", "is-dragging-hud");
  hud.style.removeProperty("--hud-tension");
}
function describeCycleDay(day) {
  if (day <= 5)
    return { phase: "Menstruation", shortPhase: "Period", risk: "Low", accentVar: "var(--cy-men)" };
  if (day <= 13)
    return { phase: "Follicular", shortPhase: "Follicular", risk: day >= 11 ? "Rising" : "Low", accentVar: "var(--cy-fol)" };
  if (day <= 16)
    return { phase: "Ovulation", shortPhase: "Ovulating", risk: "Peak", accentVar: "var(--cy-ovu)" };
  return { phase: "Luteal", shortPhase: "Luteal", risk: day <= 18 ? "Fading" : "Low", accentVar: "var(--cy-lut)" };
}
function bindPulseThreadInteractions(host) {
  if (!host)
    return;
  bindHorizontalTabBars(host);
  if (BOUND_PT_INTERACTION_HOSTS.has(host))
    return;
  BOUND_PT_INTERACTION_HOSTS.add(host);
  let activeDrag = null;
  let activeRingDrag = null;
  let suppressActionClickUntil = 0;
  let lastBrushX = 0;
  let lastBrushY = 0;
  let lastBrushTs = 0;
  const lastPartBrushAt = new WeakMap;
  const updateRingScrubAt = (ring, clientX, clientY, isDraggingRing) => {
    const rect = ring.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0)
      return 1;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const deg = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360;
    const day = Math.max(1, Math.min(28, Math.floor(deg / (360 / 28)) + 1));
    const info = describeCycleDay(day);
    ring.style.setProperty("--scrub-deg", `${deg.toFixed(1)}deg`);
    const tiltX = Math.max(-1, Math.min(1, -dy / (rect.height / 2))) * (isDraggingRing ? 11 : 6);
    const tiltY = Math.max(-1, Math.min(1, dx / (rect.width / 2))) * (isDraggingRing ? 11 : 6);
    ring.style.setProperty("--ring-rx", `${tiltX.toFixed(2)}deg`);
    ring.style.setProperty("--ring-ry", `${tiltY.toFixed(2)}deg`);
    ring.classList.add("is-scrubbing");
    showZoneHud(ring.closest(".pt-bio-zone"), `Day ${day} · ${info.phase} · ${info.risk} Risk`, undefined, isDraggingRing ? day / 28 : undefined);
    if (activeRingDrag && activeRingDrag.ring === ring) {
      activeRingDrag.lastDay = day;
      ring.style.setProperty("--cycle-accent", info.accentVar);
      if (activeRingDrag.strongEl)
        activeRingDrag.strongEl.textContent = String(day);
      if (activeRingDrag.spanEl)
        activeRingDrag.spanEl.textContent = info.shortPhase;
    }
    return day;
  };
  const triggerDeepDragReflex = (state) => {
    const zone = state.zone;
    const page = state.el.closest(".pt-page");
    switch (state.kind) {
      case "breast-l":
      case "breast-r":
        triggerZoneTransientClass(zone, "pt-fx-letdown", 880);
        if (page) {
          const wombZone = page.querySelector(".pt-zone-womb");
          if (wombZone) {
            triggerZoneTransientClass(wombZone, "pt-fx-oxytocin", 900);
            showZoneHud(wombZone, "Coupled · Oxytocin Pulse", 1050);
            impulseJigglePart(wombZone.querySelector('[data-pt-jiggle="womb"]'), 0, -24, 0.85);
          }
        }
        break;
      case "womb":
      case "vag-shaft":
        triggerZoneTransientClass(zone, "pt-fx-cervix", 820);
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        if (page) {
          const breastZone = page.querySelector(".pt-zone-breast");
          if (breastZone) {
            triggerZoneTransientClass(breastZone, "pt-fx-oxytocin", 900);
            showZoneHud(breastZone, "Coupled · Oxytocin Surge", 1050);
            impulseJigglePart(breastZone.querySelector('[data-pt-jiggle="breast-l"]'), -10, -26, 0.8);
            impulseJigglePart(breastZone.querySelector('[data-pt-jiggle="breast-r"]'), 10, -26, 0.8);
          }
        }
        break;
      case "ovary-l":
      case "ovary-r":
        triggerZoneTransientClass(zone, "pt-fx-ovary", 860);
        break;
      case "vagina":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        break;
      case "penis":
      case "scrotum":
      case "testis-l":
      case "testis-r":
        triggerZoneTransientClass(zone, "pt-fx-twitch", 780);
        break;
      case "prostate":
      case "anal-shaft":
        triggerZoneTransientClass(zone, "pt-fx-prostate", 880);
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        if (page) {
          const maleZone = page.querySelector(".pt-zone-male");
          if (maleZone) {
            triggerZoneTransientClass(maleZone, "pt-fx-twitch", 880);
            showZoneHud(maleZone, "Coupled · Arousal Twitch", 1050);
            impulseJigglePart(maleZone.querySelector('[data-pt-jiggle="penis"]'), 14, -38, -1);
          }
        }
        break;
      case "anal":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        break;
      case "bladder":
      case "kidney-l":
      case "kidney-r":
        triggerZoneTransientClass(zone, "pt-fx-strain", 800);
        break;
      default:
        break;
    }
  };
  host.addEventListener("touchstart", (event) => {
    const target = event.target;
    if (target?.closest?.("[data-pt-jiggle], [data-pt-ring]")) {
      event.stopPropagation();
    }
  }, { passive: true });
  host.addEventListener("touchmove", (event) => {
    if (activeDrag || activeRingDrag) {
      event.stopPropagation();
    }
  }, { passive: true });
  host.addEventListener("pointerdown", (event) => {
    const pointer = event;
    if (pointer.pointerType === "mouse" && pointer.button !== 0)
      return;
    const target = pointer.target;
    if (!target || !host.contains(target))
      return;
    const ring = target.closest?.("[data-pt-ring]");
    if (ring && host.contains(ring)) {
      pointer.stopPropagation();
      const strongEl = ring.querySelector(".pt-fertility-label strong");
      const spanEl = ring.querySelector(".pt-fertility-label span");
      activeRingDrag = {
        ring,
        pointerId: pointer.pointerId,
        strongEl,
        spanEl,
        origStrong: strongEl?.textContent || "",
        origSpan: spanEl?.textContent || "",
        origAccent: ring.style.getPropertyValue("--cycle-accent"),
        lastDay: 1
      };
      ring.classList.add("is-grabbed");
      updateRingScrubAt(ring, pointer.clientX, pointer.clientY, true);
      try {
        ring.setPointerCapture(pointer.pointerId);
      } catch {}
      return;
    }
    const jiggleEl = target.closest?.("[data-pt-jiggle]");
    if (!jiggleEl || !host.contains(jiggleEl))
      return;
    const state = getOrCreateJiggleState(jiggleEl);
    if (!state)
      return;
    pointer.stopPropagation();
    const { svg, sx, sy, vbX, vbY, rect } = svgMetricsFor(jiggleEl);
    const grabSvgX = rect ? vbX + (pointer.clientX - rect.left) * sx : state.originX;
    const grabSvgY = rect ? vbY + (pointer.clientY - rect.top) * sy : state.originY;
    const leverX = grabSvgX - state.originX;
    const leverY = grabSvgY - state.originY;
    state.grabbed = true;
    state.targetX = state.x;
    state.targetY = state.y;
    state.targetRot = state.rot;
    state.targetSq = softClamp(state.sq + 0.032, state.preset.maxSq);
    state.targetSkew = state.skew;
    jiggleEl.classList.add("is-grabbed");
    state.zone?.classList.add("has-grabbed-part");
    triggerSvgTouchRipple(svg, pointer.clientX, pointer.clientY);
    ACTIVE_JIGGLES.add(state);
    ensureJiggleLoop();
    const tipEl = target.closest?.("[data-pt-tip]");
    const initialTip = tipEl?.getAttribute("data-pt-tip") || state.preset.shortName;
    showZoneHud(state.zone, initialTip);
    activeDrag = {
      state,
      pointerId: pointer.pointerId,
      startX: pointer.clientX,
      startY: pointer.clientY,
      lastX: pointer.clientX,
      lastY: pointer.clientY,
      lastTs: performance.now(),
      velX: 0,
      velY: 0,
      scaleX: sx,
      scaleY: sy,
      leverX,
      leverY,
      peakTension: 0,
      tugged: new Set,
      moved: false
    };
    try {
      jiggleEl.setPointerCapture(pointer.pointerId);
    } catch {}
  });
  const finishInteractionDrag = (pointer) => {
    if (activeRingDrag && pointer.pointerId === activeRingDrag.pointerId) {
      const rDrag = activeRingDrag;
      activeRingDrag = null;
      const { ring, strongEl, spanEl, origStrong, origSpan, origAccent, lastDay } = rDrag;
      ring.classList.remove("is-grabbed", "is-scrubbing");
      ring.style.removeProperty("--ring-rx");
      ring.style.removeProperty("--ring-ry");
      if (origAccent) {
        ring.style.setProperty("--cycle-accent", origAccent);
      } else {
        ring.style.removeProperty("--cycle-accent");
      }
      if (strongEl)
        strongEl.textContent = origStrong;
      if (spanEl)
        spanEl.textContent = origSpan;
      try {
        ring.releasePointerCapture(pointer.pointerId);
      } catch {}
      const zone = ring.closest(".pt-bio-zone");
      triggerZoneTransientClass(zone, "pt-fx-ring-snap", 620);
      const info = describeCycleDay(lastDay);
      showZoneHud(zone, `Dial · Day ${lastDay} (${info.phase})`, 950);
      return;
    }
    if (!activeDrag || pointer.pointerId !== activeDrag.pointerId)
      return;
    const drag = activeDrag;
    activeDrag = null;
    const { state } = drag;
    state.grabbed = false;
    state.el.classList.remove("is-grabbed");
    state.zone?.classList.remove("has-grabbed-part");
    state.zone?.style.removeProperty("--zone-tension");
    for (const neighbor of drag.tugged) {
      neighbor.tugX = 0;
      neighbor.tugY = 0;
    }
    try {
      state.el.releasePointerCapture(pointer.pointerId);
    } catch {}
    const zone = state.zone;
    const svg = state.el.closest("svg");
    if (drag.moved) {
      suppressActionClickUntil = performance.now() + 260;
      const idleMs = Math.max(0, performance.now() - drag.lastTs);
      const velDecay = Math.exp(-idleMs / 55);
      const fvx = Math.max(-145, Math.min(145, drag.velX * velDecay * drag.scaleX * 0.56));
      const fvy = Math.max(-145, Math.min(145, drag.velY * velDecay * drag.scaleY * 0.56));
      const fsq = Math.max(-2.8, Math.min(2.8, -fvy * 0.014 + Math.abs(fvx) * 0.008));
      impulseJigglePart(state.el, fvx, fvy, fsq);
      triggerSympatheticJiggle(state.el, state.kind, fvx - state.x * 11, fvy - state.y * 11, fsq);
      triggerSvgTouchRipple(svg, pointer.clientX, pointer.clientY);
      const flickSpeed = Math.hypot(fvx, fvy);
      if (drag.peakTension >= 0.64 || flickSpeed > 65) {
        triggerDeepDragReflex(state);
      }
      const releaseLabel = flickSpeed > 58 ? `Flick · ${state.preset.shortName}` : state.preset.hudLabel;
      showZoneHud(zone, releaseLabel, 1050);
    } else {
      const rect = state.el.getBoundingClientRect();
      const relX = rect.width > 0 ? (pointer.clientX - (rect.left + rect.width / 2)) / (rect.width / 2) : 0;
      const relY = rect.height > 0 ? (pointer.clientY - (rect.top + rect.height / 2)) / (rect.height / 2) : 0;
      const isUpwardOrgan = state.kind === "penis" || state.kind === "vag-shaft" || state.kind === "anal-shaft";
      const pokeX = -relX * 44 + (Math.random() - 0.5) * 12;
      const pokeY = isUpwardOrgan ? -54 - relY * 18 : 58 - relY * 22;
      const pokeSq = isUpwardOrgan ? -1.45 : 1.85;
      impulseJigglePart(state.el, pokeX, pokeY, pokeSq);
      triggerSympatheticJiggle(state.el, state.kind, pokeX, pokeY, pokeSq);
    }
  };
  host.addEventListener("pointerup", (event) => finishInteractionDrag(event));
  host.addEventListener("pointercancel", (event) => finishInteractionDrag(event));
  host.addEventListener("click", (event) => {
    if (performance.now() < suppressActionClickUntil) {
      event.stopPropagation();
      return;
    }
    const target = event.target;
    const actionEl = target?.closest?.("[data-pt-action]");
    if (!actionEl || !host.contains(actionEl))
      return;
    const zone = actionEl.closest(".pt-bio-zone");
    const page = actionEl.closest(".pt-page");
    const action = actionEl.getAttribute("data-pt-action") || "";
    switch (action) {
      case "clench-vag":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        showZoneHud(zone, "Reflex · Peristaltic Clench", 1150);
        break;
      case "pulse-cervix":
        triggerZoneTransientClass(zone, "pt-fx-cervix", 820);
        showZoneHud(zone, "Reflex · Cervical Spasm", 1150);
        if (page) {
          const breastZone = page.querySelector(".pt-zone-breast");
          if (breastZone) {
            triggerZoneTransientClass(breastZone, "pt-fx-oxytocin", 900);
            showZoneHud(breastZone, "Coupled · Oxytocin Surge", 1100);
            impulseJigglePart(breastZone.querySelector('[data-pt-jiggle="breast-l"]'), -10, -28, 0.8);
            impulseJigglePart(breastZone.querySelector('[data-pt-jiggle="breast-r"]'), 10, -28, 0.8);
          }
        }
        break;
      case "pulse-ovary":
        triggerZoneTransientClass(zone, "pt-fx-ovary", 860);
        showZoneHud(zone, "Reflex · Follicular Pulse", 1150);
        break;
      case "pulse-breast":
        triggerZoneTransientClass(zone, "pt-fx-letdown", 880);
        showZoneHud(zone, "Reflex · Letdown Wave", 1150);
        if (page) {
          const wombZone = page.querySelector(".pt-zone-womb");
          if (wombZone) {
            triggerZoneTransientClass(wombZone, "pt-fx-oxytocin", 920);
            showZoneHud(wombZone, "Coupled · Oxytocin Pulse", 1100);
            impulseJigglePart(wombZone.querySelector('[data-pt-jiggle="womb"]'), 0, -24, 0.9);
          }
        }
        break;
      case "clench-anal":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        showZoneHud(zone, "Reflex · Sphincter Clamp", 1150);
        break;
      case "pulse-prostate":
        triggerZoneTransientClass(zone, "pt-fx-prostate", 880);
        showZoneHud(zone, "Reflex · Prostate Shockwave", 1150);
        if (page) {
          const maleZone = page.querySelector(".pt-zone-male");
          if (maleZone) {
            triggerZoneTransientClass(maleZone, "pt-fx-twitch", 880);
            showZoneHud(maleZone, "Coupled · Arousal Twitch", 1100);
            impulseJigglePart(maleZone.querySelector('[data-pt-jiggle="penis"]'), 16, -42, -1.1);
            impulseJigglePart(maleZone.querySelector('[data-pt-jiggle="scrotum"]'), -10, -22, 0.7);
          }
        }
        break;
      case "pulse-male":
        triggerZoneTransientClass(zone, "pt-fx-twitch", 780);
        showZoneHud(zone, "Reflex · Vascular Throb", 1150);
        break;
      case "pulse-bladder":
        triggerZoneTransientClass(zone, "pt-fx-strain", 800);
        showZoneHud(zone, "Reflex · Detrusor Spasm", 1150);
        break;
      default:
        break;
    }
  });
  host.addEventListener("pointermove", (event) => {
    const pointer = event;
    if (activeRingDrag && pointer.pointerId === activeRingDrag.pointerId) {
      pointer.stopPropagation();
      updateRingScrubAt(activeRingDrag.ring, pointer.clientX, pointer.clientY, true);
      return;
    }
    if (activeDrag && pointer.pointerId === activeDrag.pointerId) {
      pointer.stopPropagation();
      const now = performance.now();
      const dt = Math.max(0.006, (now - activeDrag.lastTs) / 1000);
      const instVx = (pointer.clientX - activeDrag.lastX) / dt;
      const instVy = (pointer.clientY - activeDrag.lastY) / dt;
      activeDrag.velX = activeDrag.velX * 0.48 + instVx * 0.52;
      activeDrag.velY = activeDrag.velY * 0.48 + instVy * 0.52;
      activeDrag.lastX = pointer.clientX;
      activeDrag.lastY = pointer.clientY;
      activeDrag.lastTs = now;
      const dxPx = pointer.clientX - activeDrag.startX;
      const dyPx = pointer.clientY - activeDrag.startY;
      if (!activeDrag.moved && Math.hypot(dxPx, dyPx) >= 4) {
        activeDrag.moved = true;
      }
      if (activeDrag.moved) {
        const { state, leverX, leverY } = activeDrag;
        const p = state.preset;
        const svgDx = dxPx * activeDrag.scaleX;
        const svgDy = dyPx * activeDrag.scaleY;
        state.targetX = softClamp(svgDx * 0.8, p.maxX);
        state.targetY = softClamp(svgDy * 0.8, p.maxY);
        const leverLen = Math.max(14, Math.hypot(leverX, leverY));
        const torqueDeg = (leverX * state.targetY - leverY * state.targetX) / leverLen * 1.65;
        const presetDeg = state.targetX * p.rotFromX + state.targetY * p.rotFromY;
        state.targetRot = softClamp(presetDeg * 0.62 + torqueDeg * 0.38, p.maxRot);
        state.targetSkew = softClamp(state.targetX / Math.max(1, p.maxX) * p.maxSkew * 0.72, p.maxSkew);
        state.targetSq = softClamp(-state.targetY * 0.015 + Math.abs(state.targetX) * 0.009, p.maxSq);
        applySympatheticDragTension(state, activeDrag.tugged);
        const tension = Math.min(1, Math.hypot(state.targetX / Math.max(1, p.maxX), state.targetY / Math.max(1, p.maxY)) * 0.76);
        if (tension > activeDrag.peakTension)
          activeDrag.peakTension = tension;
        const pct = Math.max(5, Math.min(100, Math.round(tension * 100)));
        showZoneHud(state.zone, `${p.shortName} · ${pct}% ${p.dragVerb}`, undefined, tension);
      }
      return;
    }
    const target = pointer.target;
    if (!target || !host.contains(target))
      return;
    if (pointer.pointerType === "mouse" && pointer.buttons === 0 && !prefersReducedMotion()) {
      const now = performance.now();
      const dt = Math.max(0.01, (now - lastBrushTs) / 1000);
      const bvx = lastBrushTs ? (pointer.clientX - lastBrushX) / dt : 0;
      const bvy = lastBrushTs ? (pointer.clientY - lastBrushY) / dt : 0;
      lastBrushX = pointer.clientX;
      lastBrushY = pointer.clientY;
      lastBrushTs = now;
      const speed = Math.hypot(bvx, bvy);
      if (speed > 240 && dt < 0.14) {
        const jiggleEl = target.closest?.("[data-pt-jiggle]");
        const motionToggle = jiggleEl?.closest?.(".pulse-tabbed-root")?.querySelector(".pt-motion-toggle");
        if (jiggleEl && host.contains(jiggleEl) && (!motionToggle || motionToggle.checked)) {
          const prevAt = lastPartBrushAt.get(jiggleEl) || 0;
          if (now - prevAt > 105) {
            lastPartBrushAt.set(jiggleEl, now);
            const { sx, sy } = svgMetricsFor(jiggleEl);
            const ivx = Math.max(-72, Math.min(72, bvx * sx * 0.1));
            const ivy = Math.max(-72, Math.min(72, bvy * sy * 0.1));
            const isq = Math.max(-1.3, Math.min(1.3, -ivy * 0.012));
            impulseJigglePart(jiggleEl, ivx, ivy, isq);
            const kind = jiggleEl.getAttribute("data-pt-jiggle") || "";
            triggerSympatheticJiggle(jiggleEl, kind, ivx * 0.65, ivy * 0.65, isq * 0.55);
          }
        }
      }
    }
    const ring = target.closest?.("[data-pt-ring]");
    if (ring && host.contains(ring)) {
      updateRingScrubAt(ring, pointer.clientX, pointer.clientY, false);
      return;
    }
    const tipEl = target.closest?.("[data-pt-tip]");
    if (tipEl && host.contains(tipEl)) {
      const tip = tipEl.getAttribute("data-pt-tip");
      if (tip)
        showZoneHud(tipEl.closest(".pt-bio-zone"), tip);
    }
  });
  host.addEventListener("pointerout", (event) => {
    const pointer = event;
    const target = pointer.target;
    const related = pointer.relatedTarget;
    if (!target)
      return;
    const ring = target.closest?.("[data-pt-ring]");
    if (ring && (!activeRingDrag || activeRingDrag.ring !== ring) && (!related || !ring.contains(related))) {
      ring.classList.remove("is-scrubbing");
      ring.style.removeProperty("--ring-rx");
      ring.style.removeProperty("--ring-ry");
      hideZoneHud(ring.closest(".pt-bio-zone"));
    }
    const zone = target.closest?.(".pt-bio-zone");
    if (zone && !activeDrag && !activeRingDrag && (!related || !zone.contains(related))) {
      hideZoneHud(zone);
    }
  });
}
function byId(id) {
  const scoped = panelRoot?.querySelector(`#${id}`);
  if (scoped)
    return scoped;
  return document.getElementById(id);
}
var DEFAULT_PANEL_STATUS = "Waiting for tracker tag...";
var LOADING_CONFIG_STATUS = "Loading config...";
var CONFIG_ERROR_STATUS_PREFIX = "Config load failed:";
var PANEL_HTML = `
  <section id="sst-lumi-panel" class="sst-lumi-panel">
    <header class="sst-lumi-header">
      <h3>Silly Sim Tracker</h3>
      <span class="sst-lumi-status" id="sst-lumi-status">${DEFAULT_PANEL_STATUS}</span>
    </header>
    <div class="sst-lumi-controls">
      <label>Template<select id="sst-lumi-template"></select></label>
      <label>Tracker tag<input id="sst-lumi-tag" type="text" value="tracker" maxlength="30" /></label>
      <label>Identifier<input id="sst-lumi-identifier" type="text" value="sim" maxlength="30" /></label>
      <label>Preferred format<select id="sst-lumi-format"><option value="json">JSON</option><option value="yaml">YAML</option></select></label>
      <label>Retain tracker tags in prompt<input id="sst-lumi-retain" type="number" min="0" max="20" value="3" /></label>
      <label class="sst-lumi-checkbox"><input id="sst-lumi-inline" type="checkbox" />Enable inline displays</label>
      <label class="sst-lumi-checkbox"><input id="sst-lumi-hide" type="checkbox" checked />Hide tracker tags in chat</label>
      <label>New-chat fertility cycle start
        <select id="sst-lumi-cycle-bias">
          <option value="random">Random</option>
          <option value="menstruating">Menstruating</option>
          <option value="start_follicular">Start of Follicular</option>
          <option value="close_ovulation">Close to Ovulation</option>
          <option value="ovulating">Ovulating</option>
          <option value="start_luteal">Start of Luteal</option>
          <option value="end_luteal">End of Luteal</option>
        </select>
      </label>
      <div class="sst-lumi-actions">
        <button id="sst-lumi-save" type="button">Save Settings</button>
        <button id="sst-lumi-export" type="button">Export Preset</button>
        <button id="sst-lumi-import" type="button">Import Preset</button>
      </div>
      <div id="sst-lumi-capabilities" class="sst-lumi-capabilities">Capabilities: loading...</div>
    </div>
    <details id="sst-lumi-packs-section" class="sst-lumi-packs-section">
      <summary class="sst-lumi-packs-summary">Inline Display Packs <span id="sst-lumi-packs-count" class="sst-lumi-packs-count">(0)</span></summary>
      <div class="sst-lumi-packs-controls">
        <div id="sst-lumi-packs-list" class="sst-lumi-packs-list"></div>
        <button id="sst-lumi-import-pack" type="button" class="sst-lumi-pack-import">Import Inline Pack</button>
        <div class="sst-lumi-pack-hint">Packs apply globally whenever "Enable inline displays" is on, independent of the selected template.</div>
      </div>
    </details>
    <details id="sst-lumi-llm-section" class="sst-lumi-llm-section">
      <summary class="sst-lumi-llm-summary">Secondary LLM Generation</summary>
      <div class="sst-lumi-llm-controls">
        <label class="sst-lumi-checkbox"><input id="sst-lumi-llm-enable" type="checkbox" />Enable secondary LLM generation</label>
        <label>Connection Profile
          <select id="sst-lumi-llm-connection"><option value="">Loading connections...</option></select>
        </label>
        <label>Model
          <div id="sst-lumi-llm-model-mount" class="sst-lumi-llm-model-mount"></div>
        </label>
        <label>Context Messages<input id="sst-lumi-llm-msgcount" type="number" min="1" max="50" value="5" /></label>
        <label>Temperature<input id="sst-lumi-llm-temp" type="number" min="0" max="2" step="0.1" value="0.7" /></label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-llm-strip" type="checkbox" checked />Strip structural HTML from context</label>
        <button id="sst-lumi-llm-regenerate" type="button" class="sst-lumi-llm-regenerate" disabled>Regenerate Last Tracker</button>
        <div id="sst-lumi-llm-status" class="sst-lumi-llm-status"></div>
      </div>
    </details>
    <details id="sst-lumi-typesafe-section" class="sst-lumi-llm-section">
      <summary class="sst-lumi-llm-summary">TypeSafe AI Quick Appends (Jev)</summary>
      <div class="sst-lumi-llm-controls">
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-enable" type="checkbox" />Enable TypeSafe gate &amp; quick appends</label>
        <label>API Key
          <input id="sst-lumi-ts-key" type="password" autocomplete="off" spellcheck="false" placeholder="Key from console.typesafe.ai" />
        </label>
        <label>Model<input id="sst-lumi-ts-model" type="text" placeholder="jev-latest" /></label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-quick" type="checkbox" checked />Quick-append fast lane (minor changes skip the full LLM)</label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-verify" type="checkbox" checked />Verify full-LLM appends before applying</label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-conception" type="checkbox" checked />Jev decides gray-zone conceptions (replaces the coin flip)</label>
        <label>Confidence Floor<input id="sst-lumi-ts-confidence" type="number" min="0.3" max="0.95" step="0.05" value="0.6" /></label>
        <div class="sst-lumi-pack-hint">Requires "Enable secondary LLM generation" plus the cors_proxy permission. One Jev call gates each turn: no change → no append, minor change → numeric patch without an LLM call, anything else (or low confidence) → the full secondary LLM.</div>
      </div>
    </details>
    <div id="sst-lumi-body" class="sst-lumi-body"></div>
    <div id="sst-lumi-command" class="sst-lumi-command" style="display:none"></div>
  </section>
`;
var PANEL_CSS = `
  .sst-lumi-panel { width: 100%; max-height: min(80vh, 900px); overflow: auto; border: 1px solid var(--lumiverse-border); border-radius: calc(var(--lumiverse-radius) + 2px); background: linear-gradient(180deg, var(--lumiverse-fill) 0%, var(--lumiverse-fill-subtle) 100%); color: var(--lumiverse-text); box-shadow: 0 14px 50px rgba(0, 0, 0, 0.28); }
  .sst-lumi-header { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-header h3 { margin: 0; font-size: 13px; }
  .sst-lumi-status { color: var(--lumiverse-text-muted); font-size: 11px; }
  .sst-lumi-controls { padding: 10px 12px; border-bottom: 1px solid var(--lumiverse-border); display: grid; gap: 8px; }
  .sst-lumi-controls label { font-size: 11px; color: var(--lumiverse-text-muted); display: grid; gap: 5px; }
  .sst-lumi-controls input[type="text"], .sst-lumi-controls input[type="number"], .sst-lumi-controls select { font-size: 12px; padding: 6px 8px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); }
  .sst-lumi-checkbox { align-items: center; display: flex !important; gap: 8px; }
  .sst-lumi-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .sst-lumi-actions button { font-size: 12px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-capabilities { font-size: 11px; color: var(--lumiverse-text-muted); border: 1px dashed var(--lumiverse-border); border-radius: 8px; padding: 7px 8px; }
  .sst-lumi-body { padding: 12px; display: grid; gap: 8px; }
  .sst-lumi-raw { font-size: 11px; border: 1px dashed var(--lumiverse-border); border-radius: 8px; padding: 8px; color: var(--lumiverse-text-muted); white-space: pre-wrap; word-break: break-word; }
  .sst-inline-section { border: 1px solid var(--lumiverse-border); border-radius: 10px; padding: 10px; background: var(--lumiverse-fill-subtle); }
  .sst-inline-title { font-size: 11px; color: var(--lumiverse-text-muted); margin-bottom: 8px; }
  .sst-inline-item { margin-bottom: 8px; }
  .sst-lumi-command { margin: 10px 12px 12px; padding: 10px; border: 1px solid var(--lumiverse-border); border-radius: 10px; background: var(--lumiverse-fill-subtle); display: grid; gap: 8px; }
  .sst-lumi-command textarea { width: 100%; min-height: 96px; resize: vertical; font-size: 11px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill); color: var(--lumiverse-text); padding: 8px; }
  .sst-lumi-command button { width: fit-content; font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-packs-section { border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-packs-summary { padding: 10px 12px; font-size: 12px; cursor: pointer; color: var(--lumiverse-text); user-select: none; }
  .sst-lumi-packs-summary:hover { background: var(--lumiverse-fill-subtle); }
  .sst-lumi-packs-count { color: var(--lumiverse-text-muted); font-size: 11px; margin-left: 4px; }
  .sst-lumi-packs-controls { padding: 0 12px 10px; display: grid; gap: 8px; }
  .sst-lumi-packs-list { display: grid; gap: 6px; }
  .sst-lumi-packs-list:empty::before { content: "No packs imported. Click below to import one."; font-size: 11px; color: var(--lumiverse-text-muted); font-style: italic; }
  .sst-lumi-pack-row { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); }
  .sst-lumi-pack-row.sst-pack-disabled { opacity: 0.55; }
  .sst-lumi-pack-info { flex: 1 1 auto; min-width: 0; display: grid; gap: 2px; }
  .sst-lumi-pack-name { font-size: 12px; color: var(--lumiverse-text); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sst-lumi-pack-meta { font-size: 10px; color: var(--lumiverse-text-muted); }
  .sst-lumi-pack-toggle { display: flex; align-items: center; gap: 4px; font-size: 10px; color: var(--lumiverse-text-muted); cursor: pointer; }
  .sst-lumi-pack-remove { font-size: 11px; padding: 3px 7px; border: 1px solid var(--lumiverse-border); border-radius: 6px; background: var(--lumiverse-fill); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-pack-remove:hover { color: #ff6b6b; border-color: #ff6b6b; }
  .sst-lumi-pack-import { font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; width: fit-content; }
  .sst-lumi-pack-hint { font-size: 10px; color: var(--lumiverse-text-muted); font-style: italic; }
  .sst-lumi-llm-section { border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-llm-summary { padding: 10px 12px; font-size: 12px; cursor: pointer; color: var(--lumiverse-text); user-select: none; }
  .sst-lumi-llm-summary:hover { background: var(--lumiverse-fill-subtle); }
  .sst-lumi-llm-controls { padding: 0 12px 10px; display: grid; gap: 8px; }
  .sst-lumi-llm-controls label { font-size: 11px; color: var(--lumiverse-text-muted); display: grid; gap: 5px; }
  .sst-lumi-llm-controls input[type="text"], .sst-lumi-llm-controls input[type="password"], .sst-lumi-llm-controls input[type="number"], .sst-lumi-llm-controls select { font-size: 12px; padding: 6px 8px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); }
  .sst-lumi-llm-model-mount { width: 100%; }
  .sst-tracker-generating { display: inline-flex; align-items: center; gap: 6px; margin: 8px 0 0; padding: 4px 10px; font-size: 11px; line-height: 1.4; color: var(--lumiverse-text-muted); background: color-mix(in srgb, var(--lumiverse-accent, #7c6aef) 12%, transparent); border: 1px solid color-mix(in srgb, var(--lumiverse-accent, #7c6aef) 30%, transparent); border-radius: 999px; }
  .sst-tracker-generating::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--lumiverse-accent, #7c6aef); animation: sst-tracker-generating-pulse 1.2s ease-in-out infinite; }
  @keyframes sst-tracker-generating-pulse { 0%, 100% { opacity: 0.35; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.1); } }
  .sst-lumi-llm-regenerate { font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; width: fit-content; }
  .sst-lumi-llm-regenerate:disabled { opacity: 0.5; cursor: not-allowed; }
  .sst-lumi-llm-status { font-size: 11px; color: var(--lumiverse-text-muted); min-height: 16px; }
  .sst-lumi-llm-status.sst-generating { color: var(--lumiverse-accent, #7c6aef); }
  .sst-lumi-llm-status.sst-error { color: #ff6b6b; }
  .sst-disabled { opacity: 0.5; pointer-events: none; }
  .sst-app-side-panel { position: fixed; top: 0; bottom: 0; width: 340px; z-index: 50; pointer-events: none; }
  .sst-app-side-panel.sst-app-side-right { right: 48px; }
  .sst-app-side-panel.sst-app-side-left { left: 0; }
  .sst-side-tracker-root { width: 100%; height: 100%; position: relative; overflow-y: auto; overflow-x: hidden; box-sizing: border-box; padding: 8px; display: flex; flex-direction: column; pointer-events: none; scrollbar-width: none; -ms-overflow-style: none; }
  .sst-side-tracker-root::-webkit-scrollbar { width: 0; height: 0; display: none; }
  .sst-side-tracker-root::-webkit-scrollbar-track { background: transparent; }
  .sst-side-tracker-root::-webkit-scrollbar-thumb { background: transparent; }
  .sst-side-tracker-root > #silly-sim-tracker-container { flex: 1 1 auto; min-height: 0; min-width: 0; max-width: 100%; display: flex; flex-direction: column; width: 100%; }
  .sst-side-tracker-root .sim-tracker-tab, .sst-side-tracker-root .sim-tracker-card, .sst-side-tracker-root .pulse-tabbed-root { pointer-events: auto; }
  .sst-message-tracker-host { width: 100%; max-width: 100%; min-width: 0; }
  .sst-theme-tactical #silly-sim-tracker-container { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumiverse-accent) 15%, transparent); }
`;
function sanitizeIdentifier(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") || "sim";
}
function sanitizeTagName(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") || "tracker";
}
function sanitizeRetainCount(value) {
  const num = Number(value);
  if (Number.isNaN(num))
    return 3;
  return Math.max(0, Math.min(20, Math.floor(num)));
}
var SECONDARY_LLM_MODEL_PLACEHOLDERS = new Set(["", "string", "model", "your-model-here", "null", "undefined"]);
function sanitizeSecondaryLLMModel(value) {
  if (typeof value !== "string")
    return "";
  const trimmed = value.trim();
  return SECONDARY_LLM_MODEL_PLACEHOLDERS.has(trimmed.toLowerCase()) ? "" : trimmed;
}
function getAllPresets(config) {
  return mergeTemplatePresets(BUILTIN_PRESETS, runtimeSeededPresets, config.userPresets);
}
function getPresetById(config, id) {
  return getAllPresets(config).find((preset) => preset.id === id) || BUILTIN_PRESETS[0];
}
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function extractTrackerBlock(content, identifier) {
  const tagName = sanitizeTagName(configTrackerTagNameHint || "tracker");
  const tagRe = new RegExp(String.raw`<${escapeRegex(tagName)}\b([^>]*)>([\s\S]*?)<\/${escapeRegex(tagName)}>`, "ig");
  const cleanIdentifier = sanitizeIdentifier(identifier);
  let tagMatch;
  while ((tagMatch = tagRe.exec(content)) !== null) {
    const attrsRaw = tagMatch[1] || "";
    const attrs = parseTagAttrs(attrsRaw);
    const foundType = sanitizeIdentifier(attrs.type || "");
    if (foundType && foundType !== cleanIdentifier)
      continue;
    return tagMatch[2]?.trim() || null;
  }
  if (!cleanIdentifier)
    return null;
  const id = escapeRegex(cleanIdentifier);
  const re = new RegExp(String.raw`(?:^|\n)\s*\`\`\`[ \t]*${id}(?=[ \t\r\n]|$)[^\n\r]*\r?\n([\s\S]*?)\r?\n?\s*\`\`\``, "i");
  return content.match(re)?.[1]?.trim() || null;
}
function parseTagAttrs(raw) {
  const out = {};
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  let match;
  while ((match = attrRe.exec(raw)) !== null) {
    const key = match[1];
    const value = match[2] ?? match[3] ?? match[4] ?? "";
    out[key] = value;
  }
  return out;
}
var configTrackerTagNameHint = "tracker";
function readMessageContext(payload) {
  if (!payload || typeof payload !== "object")
    return null;
  const value = payload;
  const messageIdCandidate = typeof value.messageId === "string" ? value.messageId : typeof value.message_id === "string" ? value.message_id : null;
  if (typeof value.content === "string") {
    return {
      content: value.content,
      messageId: messageIdCandidate,
      isUser: typeof value.is_user === "boolean" ? value.is_user : null
    };
  }
  const nested = value.message;
  return {
    content: typeof nested?.content === "string" ? nested.content : null,
    messageId: typeof nested?.id === "string" ? nested.id : typeof nested?.messageId === "string" ? nested.messageId : messageIdCandidate,
    isUser: typeof nested?.is_user === "boolean" ? nested.is_user : null
  };
}
function resolveTrackerMountMode(preset) {
  const fromPreset = typeof preset.templatePosition === "string" ? preset.templatePosition : "";
  const htmlTemplate = decodeTemplateHtml(preset.htmlTemplate);
  const fromHtml = htmlTemplate ? htmlTemplate.match(/<!--\s*POSITION:\s*([A-Za-z_ -]+)\s*-->/i)?.[1] || "" : "";
  const raw = (fromPreset || fromHtml || "BOTTOM").trim().toUpperCase();
  if (raw === "TOP")
    return "message_top";
  if (raw === "LEFT")
    return "side_left";
  if (raw === "RIGHT")
    return "side_right";
  return "message_bottom";
}
function setStatus(text) {
  const el = byId("sst-lumi-status");
  if (el)
    el.textContent = text;
}
function shouldResetStatusAfterConfigLoad() {
  const text = byId("sst-lumi-status")?.textContent?.trim() || "";
  return !text || text === LOADING_CONFIG_STATUS || text.startsWith(CONFIG_ERROR_STATUS_PREFIX);
}
function renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus) {
  const perms = grantedPermissions.length ? grantedPermissions.join(", ") : "none";
  const missing = requestedPermissions.filter((p) => !grantedPermissions.includes(p));
  const missingText = missing.length ? ` | missing: ${missing.join(", ")}` : "";
  const extAvail = typeof ephemeralPoolStatus?.extensionAvailableBytes === "number" ? ` | ephemeral available: ${ephemeralPoolStatus.extensionAvailableBytes} bytes` : "";
  const text = `Capabilities: ${perms}${missingText}${extAvail}`;
  const el = byId("sst-lumi-capabilities");
  if (el)
    el.textContent = text;
}
function renderEmpty(message) {
  const body = byId("sst-lumi-body");
  if (!body)
    return;
  body.innerHTML = "";
  const p = document.createElement("p");
  p.className = "sst-lumi-raw";
  p.textContent = message;
  body.appendChild(p);
}
function getReactionEmoji(value) {
  const num = Number(value);
  if (num === 1)
    return "❤️";
  if (num === 2)
    return "\uD83D\uDE21";
  return "\uD83D\uDE10";
}
function darkenColor(hex, amount = 20) {
  const clean = hex.replace("#", "");
  const r = Math.max(0, parseInt(clean.slice(0, 2), 16) - amount);
  const g = Math.max(0, parseInt(clean.slice(2, 4), 16) - amount);
  const b = Math.max(0, parseInt(clean.slice(4, 6), 16) - amount);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
function normalizeHexColor(value, fallback = "#6a5acd") {
  const clean = typeof value === "string" ? value.trim().replace(/^#/, "") : "";
  if (/^[0-9a-f]{6}$/i.test(clean))
    return `#${clean}`;
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return `#${clean.split("").map((digit) => `${digit}${digit}`).join("")}`;
  }
  return fallback;
}
function adjustColorBrightness(hex, brightnessPercent) {
  const clean = (hex || "#000000").replace("#", "");
  const factor = Math.max(0, Math.min(100, brightnessPercent)) / 100;
  const r = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}
function hslToRgb(h, s, l) {
  const hn = h / 360;
  const sn = s / 100;
  const ln = l / 100;
  if (sn === 0) {
    const gray = Math.round(ln * 255);
    return { r: gray, g: gray, b: gray };
  }
  const hue2rgb = (p, q, t) => {
    let tn = t;
    if (tn < 0)
      tn += 1;
    if (tn > 1)
      tn -= 1;
    if (tn < 1 / 6)
      return p + (q - p) * 6 * tn;
    if (tn < 1 / 2)
      return q;
    if (tn < 2 / 3)
      return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255)
  };
}
function adjustHslColor(hex, hueShift, saturationAdjust, lightnessAdjust) {
  const clean = (hex || "#000000").replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const hsl = rgbToHsl(r, g, b);
  let h = (hsl.h + hueShift) % 360;
  if (h < 0)
    h += 360;
  const s = Math.max(0, Math.min(100, hsl.s + saturationAdjust));
  const l = Math.max(0, Math.min(100, hsl.l + lightnessAdjust));
  const rgb = hslToRgb(h, s, l);
  return `#${rgb.r.toString(16).padStart(2, "0")}${rgb.g.toString(16).padStart(2, "0")}${rgb.b.toString(16).padStart(2, "0")}`;
}
function decodeTemplateHtml(htmlTemplate) {
  const raw = htmlTemplate || "";
  if (!/&lt;(?:!--|style|div|script|section|article|span)\b/i.test(raw))
    return raw;
  return raw.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'");
}
function extractTemplateLogic(htmlTemplate) {
  const decoded = decodeTemplateHtml(htmlTemplate);
  if (!decoded)
    return null;
  const scriptRegex = /<script\s+type=["']text\/x-handlebars-template-logic["'][^>]*>([\s\S]*?)<\/script>/i;
  const match = decoded.match(scriptRegex);
  if (!match?.[1])
    return null;
  return match[1].trim();
}
function executeTemplateLogic(input, templateType, preset) {
  const logic = extractTemplateLogic(preset.htmlTemplate);
  if (!logic)
    return input;
  try {
    const fn = new Function("data", "templateType", `"use strict";
${logic}
; return data;`);
    return fn(input, templateType);
  } catch {
    return input;
  }
}
function normalizeCharacters(data) {
  if (Array.isArray(data.characters))
    return data.characters;
  const out = [];
  for (const [key, value] of Object.entries(data)) {
    if (key === "worldData")
      continue;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      out.push({ name: key, ...value });
    }
  }
  return out;
}
function getDeepValue(obj, path) {
  const parts = path.split(".");
  let current = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && !Array.isArray(current)) {
      current = current[part];
    } else {
      return;
    }
  }
  return current;
}
function findNumericPaths(obj, prefix = "") {
  const paths = [];
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [key, value] of Object.entries(obj)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof value === "number") {
        paths.push(path);
      } else if (value && typeof value === "object" && !Array.isArray(value)) {
        paths.push(...findNumericPaths(value, path));
      }
    }
  }
  return paths;
}
function calculateStatChanges(currentCharacters, previous) {
  const changes = {};
  if (!previous) {
    for (const char of currentCharacters) {
      const name = typeof char.name === "string" ? char.name : "Character";
      changes[name] = {};
    }
    return changes;
  }
  const prevChars = normalizeCharacters(previous);
  const prevByName = new Map;
  for (const char of prevChars) {
    const name = typeof char.name === "string" ? char.name : "";
    if (name)
      prevByName.set(name, char);
  }
  for (const current of currentCharacters) {
    const name = typeof current.name === "string" ? current.name : "Character";
    const prev = prevByName.get(name);
    if (!prev) {
      changes[name] = {};
      continue;
    }
    const out = {};
    for (const path of findNumericPaths(prev)) {
      const curVal = getDeepValue(current, path);
      const prevVal = getDeepValue(prev, path);
      if (typeof curVal === "number" && typeof prevVal === "number") {
        out[`${path}Change`] = curVal - prevVal;
      }
    }
    changes[name] = out;
  }
  return changes;
}
function registerTemplateHelpers() {
  if (helpersRegistered)
    return;
  helpersRegistered = true;
  import_handlebars2.default.registerHelper("eq", (a, b) => a === b);
  import_handlebars2.default.registerHelper("eqi", (a, b) => String(a || "").toLowerCase() === String(b || "").toLowerCase());
  import_handlebars2.default.registerHelper("cycleStage", cycleStage);
  import_handlebars2.default.registerHelper("cycleStageId", cycleStageId);
  import_handlebars2.default.registerHelper("cycleStageLabel", cycleStageLabel);
  import_handlebars2.default.registerHelper("cervixState", cervixState);
  import_handlebars2.default.registerHelper("cervixStateLabel", cervixStateLabel);
  import_handlebars2.default.registerHelper("cervixOsR", cervixOsR);
  import_handlebars2.default.registerHelper("cervixOsClass", cervixOsClass);
  import_handlebars2.default.registerHelper("fertilityRiskLabel", fertilityRiskLabel);
  import_handlebars2.default.registerHelper("fertilityRiskClass", fertilityRiskClass);
  import_handlebars2.default.registerHelper("hasFertilityTracking", hasFemaleBiology);
  import_handlebars2.default.registerHelper("hasRefractoryTracking", hasMaleBiology);
  import_handlebars2.default.registerHelper("hasMaleBiology", hasMaleBiology);
  import_handlebars2.default.registerHelper("hasFemaleBiology", hasFemaleBiology);
  import_handlebars2.default.registerHelper("isConceived", isConceived);
  import_handlebars2.default.registerHelper("clampPercent", clampPercent);
  import_handlebars2.default.registerHelper("percentOf", percentOf);
  import_handlebars2.default.registerHelper("maleFertilityLabel", maleFertilityLabel);
  import_handlebars2.default.registerHelper("maleFertilityPercent", maleFertilityPercent);
  import_handlebars2.default.registerHelper("semenPercent", semenPercent);
  import_handlebars2.default.registerHelper("wombFillTop", wombFillTop);
  import_handlebars2.default.registerHelper("wombFillHeight", wombFillHeight);
  import_handlebars2.default.registerHelper("vagShaftTopY", vagShaftTopY);
  import_handlebars2.default.registerHelper("vagDepthBar", vagDepthBar);
  import_handlebars2.default.registerHelper("analShaftTopY", analShaftTopY);
  import_handlebars2.default.registerHelper("hasAnalTracking", hasAnalTracking);
  import_handlebars2.default.registerHelper("hasProstateTracking", hasProstateTracking);
  import_handlebars2.default.registerHelper("hasLactationTracking", hasLactationTracking);
  import_handlebars2.default.registerHelper("milkPercent", milkPercent);
  import_handlebars2.default.registerHelper("analFillTop", analFillTop);
  import_handlebars2.default.registerHelper("analFillHeight", analFillHeight);
  import_handlebars2.default.registerHelper("semenFillTop", semenFillTop);
  import_handlebars2.default.registerHelper("semenFillHeight", semenFillHeight);
  import_handlebars2.default.registerHelper("or", function(...args) {
    const values = args.slice(0, -1);
    return values.some((v) => !!v);
  });
  import_handlebars2.default.registerHelper("and", function(...args) {
    const values = args.slice(0, -1);
    return values.every((v) => !!v);
  });
  import_handlebars2.default.registerHelper("not", (value) => !value);
  import_handlebars2.default.registerHelper("gt", (a, b) => Number(a) > Number(b));
  import_handlebars2.default.registerHelper("gte", (a, b) => Number(a) >= Number(b));
  import_handlebars2.default.registerHelper("lt", (a, b) => Number(a) < Number(b));
  import_handlebars2.default.registerHelper("lte", (a, b) => Number(a) <= Number(b));
  import_handlebars2.default.registerHelper("abs", (a) => Math.abs(Number(a) || 0));
  import_handlebars2.default.registerHelper("multiply", (a, b) => (Number(a) || 0) * (Number(b) || 0));
  import_handlebars2.default.registerHelper("subtract", (a, b) => (Number(a) || 0) - (Number(b) || 0));
  import_handlebars2.default.registerHelper("add", (a, b) => (Number(a) || 0) + (Number(b) || 0));
  import_handlebars2.default.registerHelper("divide", (a, b) => {
    const divisor = Number(b) || 0;
    return divisor === 0 ? 0 : (Number(a) || 0) / divisor;
  });
  import_handlebars2.default.registerHelper("divideRoundUp", (a, b) => {
    const divisor = Number(b) || 0;
    return divisor === 0 ? 0 : Math.ceil((Number(a) || 0) / divisor);
  });
  import_handlebars2.default.registerHelper("tabZIndex", (i) => 5 - (Number(i) || 0));
  import_handlebars2.default.registerHelper("tabOffset", (i) => (Number(i) || 0) * 65);
  import_handlebars2.default.registerHelper("initials", (name) => typeof name === "string" && name.length ? name.charAt(0).toUpperCase() : "?");
  import_handlebars2.default.registerHelper("rawFirstLetter", (name) => typeof name === "string" && name.length ? name.charAt(0) : "?");
  import_handlebars2.default.registerHelper("slugifyUnderscore", (name) => typeof name === "string" ? name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s-]+/g, "_") : "");
  import_handlebars2.default.registerHelper("slugifyDash", (name) => typeof name === "string" ? name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-") : "");
  import_handlebars2.default.registerHelper("camelCase", (name) => {
    if (typeof name !== "string")
      return "";
    return name.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").trim().split(/\s+/).map((part, idx) => idx === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)).join("");
  });
  import_handlebars2.default.registerHelper("adjustColorBrightness", (hexColor, brightnessPercent) => adjustColorBrightness(String(hexColor || "#000000"), Number(brightnessPercent) || 100));
  import_handlebars2.default.registerHelper("adjustHSL", (hexColor, hueShift, saturationAdjust, lightnessAdjust) => adjustHslColor(String(hexColor || "#000000"), Number(hueShift) || 0, Number(saturationAdjust) || 0, Number(lightnessAdjust) || 0));
}
function extractCardTemplate(htmlTemplate) {
  const raw = decodeTemplateHtml(htmlTemplate);
  const start = raw.indexOf("<!-- CARD_TEMPLATE_START -->");
  const end = raw.indexOf("<!-- CARD_TEMPLATE_END -->");
  if (start !== -1 && end !== -1 && end > start) {
    return raw.substring(start + "<!-- CARD_TEMPLATE_START -->".length, end).trim();
  }
  return raw.trim();
}
function compileTemplate(preset) {
  const html = extractCardTemplate(preset.htmlTemplate);
  if (!html)
    return null;
  const cached = TEMPLATE_CACHE.get(preset.id);
  if (cached?.source === html)
    return cached.compiled;
  try {
    const compiled = import_handlebars2.default.compile(html);
    TEMPLATE_CACHE.set(preset.id, { source: html, compiled });
    return compiled;
  } catch {
    return null;
  }
}
function buildTemplateData(data, preset, previousData) {
  const worldData = data.worldData || {};
  const configuredMaxCharacters = Number(preset.extSettings?.maxCharacters);
  const maxCharacters = Number.isFinite(configuredMaxCharacters) && configuredMaxCharacters > 0 ? Math.floor(configuredMaxCharacters) : Number.POSITIVE_INFINITY;
  const characters = normalizeCharacters(data).slice(0, maxCharacters);
  const currentDate = typeof worldData.current_date === "string" ? worldData.current_date : "Unknown Date";
  const currentTime = typeof worldData.current_time === "string" ? worldData.current_time : "Unknown Time";
  const tabbed = (preset.htmlTemplate || "").includes("sim-tracker-tabs") || preset.id.includes("tabs");
  const trackerLevel = preset.extSettings?.renderMode === "tracker";
  const statChanges = calculateStatChanges(characters, previousData);
  const prevCharByName = new Map;
  if (previousData) {
    for (const prevChar of normalizeCharacters(previousData)) {
      const pStats = prevChar;
      const pName = typeof pStats.name === "string" ? pStats.name : "";
      if (!pName)
        continue;
      const pNested = pStats && typeof pStats === "object" && typeof pStats.stats === "object" && pStats.stats !== null;
      const mergedPrev = pNested ? { ...pStats, ...pStats.stats } : { ...pStats };
      if (pNested)
        delete mergedPrev.stats;
      prevCharByName.set(pName, mergedPrev);
    }
  }
  const characterPayload = characters.map((character) => {
    const stats = character;
    const name = typeof stats.name === "string" ? stats.name : "Character";
    const bgColor = normalizeHexColor(stats.bg);
    const isNestedStats = stats && typeof stats === "object" && typeof stats.stats === "object" && stats.stats !== null;
    const templateStats = isNestedStats ? { ...stats, ...stats.stats } : { ...stats };
    if (isNestedStats) {
      delete templateStats.stats;
    }
    const normalizedCycleStage = typeof templateStats.cycle_stage === "string" ? templateStats.cycle_stage.toLowerCase() : templateStats.cycle_stage;
    const normalizedSex = typeof templateStats.sex === "string" ? templateStats.sex.toLowerCase() : templateStats.sex;
    const resolvedStats = {
      ...templateStats,
      sex: normalizedSex,
      cycle_stage: normalizedCycleStage,
      ...statChanges[name] || {},
      internal_thought: stats.internal_thought || stats.thought || "No thought recorded.",
      relationshipStatus: stats.relationshipStatus || "Unknown Status",
      desireStatus: stats.desireStatus || "Unknown Desire",
      inactive: Boolean(stats.inactive),
      inactiveReason: Number(stats.inactiveReason || 0)
    };
    const prevStats = prevCharByName.get(name) || null;
    return {
      name,
      characterName: name,
      currentDate,
      currentTime,
      stats: resolvedStats,
      breastGeometry: computeBreastGeometry(resolvedStats),
      physiology: computePulsePhysiology(resolvedStats, prevStats),
      bgColor,
      darkerBgColor: darkenColor(bgColor),
      reactionEmoji: getReactionEmoji(stats.last_react),
      healthIcon: Number(stats.health) === 1 ? "\uD83E\uDD15" : Number(stats.health) === 2 ? "\uD83D\uDC80" : null,
      showThoughtBubble: true
    };
  });
  if (tabbed || trackerLevel) {
    return {
      renderMode: trackerLevel ? "tracker" : "tabbed",
      input: {
        characters: characterPayload,
        worldData,
        currentDate,
        currentTime
      },
      fallbackRaw: JSON.stringify(data, null, 2)
    };
  }
  return {
    renderMode: "single",
    input: {
      characters: characterPayload,
      worldData,
      currentDate,
      currentTime
    },
    fallbackRaw: JSON.stringify(data, null, 2)
  };
}
function applyThemeClass(preset) {
  const panel = byId("sst-lumi-panel");
  if (!panel)
    return;
  panel.classList.remove("sst-theme-dating", "sst-theme-tactical");
  if (preset.id.includes("tactical"))
    panel.classList.add("sst-theme-tactical");
  else if (preset.id.includes("dating"))
    panel.classList.add("sst-theme-dating");
}
function renderTracker(data, raw, preset, previousData, injectSanitized) {
  const body = byId("sst-lumi-body");
  if (!body)
    return;
  body.innerHTML = "";
  const markup = buildTrackerMarkup(data, preset, previousData);
  if (!markup.html) {
    renderEmpty(raw);
    return;
  }
  injectSanitized(markup.html);
  bindPulseThreadInteractions(body);
}
function buildTrackerMarkup(data, preset, previousData) {
  const compiled = compileTemplate(preset);
  if (!compiled) {
    return { html: null, fallbackRaw: rawJson(data) };
  }
  const prep = buildTemplateData(data, preset, previousData);
  try {
    let cardsHtml = "";
    if (prep.renderMode !== "single") {
      const transformed = executeTemplateLogic(prep.input, prep.renderMode, preset);
      cardsHtml = compiled(transformed);
    } else {
      const inputChars = prep.input.characters || [];
      cardsHtml = inputChars.map((item) => compiled(executeTemplateLogic(item, "single", preset))).join("");
    }
    const wrapped = `<div id="silly-sim-tracker-container" style="width:100%;">${cardsHtml}</div>`;
    return { html: wrapped, fallbackRaw: prep.fallbackRaw };
  } catch {
    return { html: null, fallbackRaw: prep.fallbackRaw };
  }
}
function rawJson(data) {
  try {
    return JSON.stringify(data, null, 2);
  } catch {
    return "{}";
  }
}
function showCommandResult(payload) {
  const panel = byId("sst-lumi-command");
  if (!panel)
    return;
  const ok = Boolean(payload.ok);
  const message = typeof payload.message === "string" ? payload.message : "";
  const block = typeof payload.block === "string" ? payload.block : "";
  if (!message && !block) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }
  const escaped = message.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  panel.style.display = "grid";
  panel.innerHTML = `
    <div style="font-size:11px;color:${ok ? "var(--lumiverse-text)" : "#ff6b6b"};">${escaped}</div>
    ${block ? `<textarea id="sst-lumi-command-block" readonly></textarea><button id="sst-lumi-copy-block" type="button">Copy Block</button>` : ""}
  `;
  if (block) {
    const textarea = byId("sst-lumi-command-block");
    if (textarea)
      textarea.value = block;
    const copyBtn = byId("sst-lumi-copy-block");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(block);
      } catch {
        if (textarea) {
          textarea.focus();
          textarea.select();
        }
      }
    });
  }
}
function mountTemplateOptions(config) {
  const select = byId("sst-lumi-template");
  if (!select)
    return;
  select.innerHTML = "";
  const presets = getAllPresets(config);
  for (const preset of presets) {
    const option = document.createElement("option");
    option.value = preset.id;
    option.textContent = preset.templateName;
    select.appendChild(option);
  }
  if (presets.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No templates available";
    select.appendChild(option);
  }
}
function downloadJson(filename, content) {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function setup(ctx) {
  const readyGate = createReadyGate(ctx);
  registerTemplateHelpers();
  ctx.dom.cleanup();
  let config = { ...DEFAULT_CONFIG };
  let removeHideStyle = null;
  let removeTagInterceptor = null;
  let tagInterceptorSignature = null;
  let previousTrackerData = null;
  let latestContent = null;
  let latestTrackerMessageId = null;
  let latestTrackerRaw = null;
  let latestTrackerSourceContent = null;
  let configReady = false;
  let pendingTrackerPayload = null;
  let awaitingLatestTrackerChatId = null;
  let initialTrackerRehydrateRequested = false;
  const latestTrackerRequestsInFlight = new Map;
  let trackerSelectionRevision = 0;
  let trackerRequestId = 0;
  let trackerSelectionKey = JSON.stringify([config.trackerTagName, config.codeBlockIdentifier]);
  const trackerMessageIds = new Set;
  const trackerMessageMounts = new Map;
  const trackerMessageRenders = new Map;
  const trackerComparisonBaselines = new Map;
  const trackerGeneratingIndicators = new Map;
  let latestMessageRenderIntent = null;
  let pendingGeneratingIndicatorMessageId = null;
  const inlineProcessor = createInlineTemplateProcessor({
    getConfig: () => ({
      enableInlineTemplates: config.enableInlineTemplates,
      inlinePacks: config.inlinePacks
    }),
    getPreset: () => getPresetById(config, config.templateId)
  });
  let sideTrackerMount = null;
  let sideAppMount = null;
  let grantedPermissions = [];
  let requestedPermissions = [];
  let ephemeralPoolStatus = null;
  let connections = [];
  let modelCombobox = null;
  let currentChatId = null;
  const removePanelStyle = ctx.dom.addStyle(PANEL_CSS);
  const mountRoot = ctx.ui.mount("settings_extensions");
  const stalePanels = document.querySelectorAll("#sst-lumi-panel");
  stalePanels.forEach((node) => node.remove());
  panelRoot = ctx.dom.inject(mountRoot, PANEL_HTML, "beforeend");
  renderCapabilities([], [], null);
  mountTemplateOptions(config);
  const applyHideStyle = () => {
    if (removeHideStyle) {
      removeHideStyle();
      removeHideStyle = null;
    }
    removeHideStyle = ctx.dom.addStyle(`pre[data-code-lang="${config.codeBlockIdentifier}"] { display: ${config.hideSimBlocks ? "none" : "block"} !important; }`);
  };
  const buildConnectionRef = (connectionId) => connectionId ? { kind: "llm", id: connectionId } : { kind: "llm" };
  const ensureModelCombobox = () => {
    if (modelCombobox)
      return modelCombobox;
    const mount = byId("sst-lumi-llm-model-mount");
    if (!mount)
      return null;
    modelCombobox = ctx.components.mountModelCombobox(mount, {
      value: config.secondaryLLMModel,
      connection: buildConnectionRef(config.secondaryLLMConnectionId),
      appearance: "standard",
      placeholder: "Leave empty to use connection default",
      browseHint: "Search the connection's catalog",
      onChange: (value) => {
        config = { ...config, secondaryLLMModel: value };
      }
    });
    return modelCombobox;
  };
  const populateConnectionDropdown = () => {
    const select = byId("sst-lumi-llm-connection");
    if (!select)
      return;
    select.innerHTML = "";
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = connections.length ? "Use default connection" : "No connections available";
    select.appendChild(emptyOption);
    for (const conn of connections) {
      const option = document.createElement("option");
      option.value = conn.id;
      option.textContent = `${conn.name} (${conn.provider}${conn.model ? " / " + conn.model : ""})${conn.is_default ? " [default]" : ""}`;
      select.appendChild(option);
    }
    if (config.secondaryLLMConnectionId) {
      select.value = config.secondaryLLMConnectionId;
    }
    ensureModelCombobox()?.update({
      connection: buildConnectionRef(config.secondaryLLMConnectionId)
    });
  };
  const setLLMStatus = (text, type = "") => {
    const el = byId("sst-lumi-llm-status");
    if (!el)
      return;
    el.textContent = text;
    el.className = "sst-lumi-llm-status" + (type ? ` sst-${type}` : "");
  };
  const hasPermission = (name) => grantedPermissions.includes(name);
  const updateRegenerateButton = () => {
    const btn = byId("sst-lumi-llm-regenerate");
    if (!btn)
      return;
    const llmAvailable = hasPermission("generation") && hasPermission("chat_mutation") && hasPermission("generation_parameters");
    btn.disabled = !(config.useSecondaryLLM && llmAvailable && currentChatId);
    btn.title = btn.disabled ? "Regenerate becomes available once a chat is open and the secondary LLM is enabled" : latestTrackerMessageId ? "Strip the existing tracker block and ask the secondary LLM to produce a fresh one" : "Run the secondary LLM against the latest assistant message";
  };
  const updatePermissionGatedControls = () => {
    const llmSection = byId("sst-lumi-llm-section");
    const llmEnable = byId("sst-lumi-llm-enable");
    if (llmSection) {
      const genGranted = hasPermission("generation");
      const mutGranted = hasPermission("chat_mutation");
      const paramsGranted = hasPermission("generation_parameters");
      const llmAvailable = genGranted && mutGranted && paramsGranted;
      llmSection.classList.toggle("sst-disabled", !llmAvailable);
      if (llmEnable)
        llmEnable.disabled = !llmAvailable;
      if (!llmAvailable) {
        const missing = [];
        if (!genGranted)
          missing.push("generation");
        if (!mutGranted)
          missing.push("chat_mutation");
        if (!paramsGranted)
          missing.push("generation_parameters");
        setLLMStatus(`Requires permission: ${missing.join(", ")}`, "error");
      }
    }
    updateRegenerateButton();
  };
  const applyTagInterceptor = () => {
    const signature = JSON.stringify([
      config.trackerTagName,
      config.codeBlockIdentifier,
      config.hideSimBlocks
    ]);
    if (removeTagInterceptor && tagInterceptorSignature === signature)
      return;
    if (removeTagInterceptor) {
      removeTagInterceptor();
      removeTagInterceptor = null;
    }
    removeTagInterceptor = ctx.messages.registerTagInterceptor({
      tagName: config.trackerTagName,
      attrs: { type: config.codeBlockIdentifier },
      removeFromMessage: config.hideSimBlocks
    }, (payload) => {
      const payloadChatId = payload.chatId || null;
      if (!isActivityForActiveChat(payloadChatId))
        return;
      if (typeof payload.content !== "string" || !payload.content.trim())
        return;
      const sourceContent = typeof payload.fullMatch === "string" ? payload.fullMatch : payload.content;
      const messageId = payload.messageId || null;
      if (!configReady || awaitingLatestTrackerChatId)
        return;
      if (!messageId)
        return;
      const isSelected = messageId === latestTrackerMessageId;
      const isNewest = messageId === ctx.messages.getLatestMessageId();
      if (!isSelected && !isNewest)
        return;
      if (!isSelected && !payload.isStreaming) {
        if (currentChatId)
          requestLatestTracker(currentChatId, true);
        return;
      }
      if (isSelected && payload.content === latestTrackerRaw) {
        retryLatestMessageRenderIntent(messageId);
        return;
      }
      handleTrackerPayload(payload.content, sourceContent, messageId);
    });
    tagInterceptorSignature = signature;
  };
  const syncControls = () => {
    mountTemplateOptions(config);
    const templateSelect = byId("sst-lumi-template");
    const tagInput = byId("sst-lumi-tag");
    const identifierInput = byId("sst-lumi-identifier");
    const hideInput = byId("sst-lumi-hide");
    const inlineInput = byId("sst-lumi-inline");
    const formatSelect = byId("sst-lumi-format");
    const retainInput = byId("sst-lumi-retain");
    if (templateSelect)
      templateSelect.value = config.templateId;
    if (tagInput)
      tagInput.value = config.trackerTagName;
    if (identifierInput)
      identifierInput.value = config.codeBlockIdentifier;
    if (hideInput)
      hideInput.checked = config.hideSimBlocks;
    if (inlineInput)
      inlineInput.checked = config.enableInlineTemplates;
    if (formatSelect)
      formatSelect.value = config.trackerFormat;
    if (retainInput)
      retainInput.value = String(config.retainTrackerCount);
    const cycleBiasSelect = byId("sst-lumi-cycle-bias");
    if (cycleBiasSelect)
      cycleBiasSelect.value = config.fertilityCycleBias;
    const llmEnable = byId("sst-lumi-llm-enable");
    const llmMsgCount = byId("sst-lumi-llm-msgcount");
    const llmTemp = byId("sst-lumi-llm-temp");
    const llmStrip = byId("sst-lumi-llm-strip");
    if (llmEnable)
      llmEnable.checked = config.useSecondaryLLM;
    if (llmMsgCount)
      llmMsgCount.value = String(config.secondaryLLMMessageCount);
    if (llmTemp)
      llmTemp.value = String(config.secondaryLLMTemperature);
    if (llmStrip)
      llmStrip.checked = config.secondaryLLMStripHTML;
    const tsEnable = byId("sst-lumi-ts-enable");
    const tsKey = byId("sst-lumi-ts-key");
    const tsModel = byId("sst-lumi-ts-model");
    const tsQuick = byId("sst-lumi-ts-quick");
    const tsVerify = byId("sst-lumi-ts-verify");
    const tsConception = byId("sst-lumi-ts-conception");
    const tsConfidence = byId("sst-lumi-ts-confidence");
    if (tsEnable)
      tsEnable.checked = config.typeSafeEnabled;
    if (tsKey)
      tsKey.value = config.typeSafeApiKey;
    if (tsModel)
      tsModel.value = config.typeSafeModel;
    if (tsQuick)
      tsQuick.checked = config.typeSafeQuickAppend;
    if (tsVerify)
      tsVerify.checked = config.typeSafeVerify;
    if (tsConception)
      tsConception.checked = config.typeSafeConception;
    if (tsConfidence)
      tsConfidence.value = String(config.typeSafeConfidenceFloor);
    populateConnectionDropdown();
    ensureModelCombobox()?.update({ value: config.secondaryLLMModel });
    updateRegenerateButton();
    renderInlinePacksList();
  };
  const renderInlinePacksList = () => {
    const list = byId("sst-lumi-packs-list");
    const countLabel = byId("sst-lumi-packs-count");
    if (!list)
      return;
    list.innerHTML = "";
    const packs = config.inlinePacks;
    if (countLabel)
      countLabel.textContent = `(${packs.length})`;
    for (let i = 0;i < packs.length; i += 1) {
      const pack = packs[i];
      const enabled = pack.enabled !== false;
      const name = typeof pack.templateName === "string" && pack.templateName.trim() ? pack.templateName : "Unnamed pack";
      const author = typeof pack.templateAuthor === "string" && pack.templateAuthor.trim() ? pack.templateAuthor : "Unknown";
      const templateCount = Array.isArray(pack.inlineTemplates) ? pack.inlineTemplates.length : 0;
      const row = document.createElement("div");
      row.className = `sst-lumi-pack-row${enabled ? "" : " sst-pack-disabled"}`;
      const info = document.createElement("div");
      info.className = "sst-lumi-pack-info";
      const nameEl = document.createElement("div");
      nameEl.className = "sst-lumi-pack-name";
      nameEl.textContent = name;
      const metaEl = document.createElement("div");
      metaEl.className = "sst-lumi-pack-meta";
      metaEl.textContent = `by ${author} · ${templateCount} template${templateCount === 1 ? "" : "s"}`;
      info.append(nameEl, metaEl);
      const toggleLabel = document.createElement("label");
      toggleLabel.className = "sst-lumi-pack-toggle";
      const toggleInput = document.createElement("input");
      toggleInput.type = "checkbox";
      toggleInput.checked = enabled;
      toggleInput.addEventListener("change", () => {
        ctx.sendToBackend({ type: "toggle_inline_pack", index: i, enabled: toggleInput.checked });
      });
      const toggleText = document.createElement("span");
      toggleText.textContent = "Enabled";
      toggleLabel.append(toggleInput, toggleText);
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "sst-lumi-pack-remove";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        ctx.sendToBackend({ type: "remove_inline_pack", index: i });
      });
      row.append(info, toggleLabel, removeBtn);
      list.appendChild(row);
    }
  };
  const injectIntoPanelBody = (html) => {
    const panelBody = byId("sst-lumi-body");
    if (!panelBody || !panelBody.isConnected)
      return;
    ctx.dom.inject(panelBody, html, "beforeend");
  };
  const clearMessageTrackerRender = (messageId) => {
    const mount = trackerMessageMounts.get(messageId);
    if (mount) {
      ctx.dom.uninject(mount);
      trackerMessageMounts.delete(messageId);
    }
    trackerMessageRenders.delete(messageId);
  };
  const pruneNonLatestMessageTrackers = () => {
    const latestId = latestTrackerMessageId;
    for (const [id, mount] of trackerMessageMounts) {
      if (id === latestId)
        continue;
      ctx.dom.uninject(mount);
      trackerMessageMounts.delete(id);
      trackerMessageRenders.delete(id);
    }
    updateRegenerateButton();
  };
  const clearLatestMessageRenderIntent = (messageId) => {
    if (!latestMessageRenderIntent)
      return;
    if (messageId && latestMessageRenderIntent.messageId !== messageId)
      return;
    latestMessageRenderIntent = null;
  };
  const retryLatestMessageRenderIntent = (messageId) => {
    if (!messageId || !latestMessageRenderIntent || latestMessageRenderIntent.messageId !== messageId)
      return;
    if (latestMessageRenderIntent.mode === "side_left" || latestMessageRenderIntent.mode === "side_right")
      return;
    renderTrackerIntoMessage(latestMessageRenderIntent.messageId, latestMessageRenderIntent.data, latestMessageRenderIntent.preset, latestMessageRenderIntent.previousData, latestMessageRenderIntent.mode);
    pruneNonLatestMessageTrackers();
  };
  const clearSideTrackerRender = () => {
    if (sideTrackerMount) {
      sideTrackerMount.remove();
      sideTrackerMount = null;
    }
    if (sideAppMount) {
      try {
        sideAppMount.mount.destroy();
      } catch {}
      sideAppMount = null;
    }
  };
  const bindSidePanelTabs = (rootEl) => {
    if (!rootEl)
      return;
    const wrapper = rootEl.querySelector(".sst-side-tracker-root");
    if (!wrapper)
      return;
    const flagged = wrapper;
    if (flagged.__sstTabsBound)
      return;
    flagged.__sstTabsBound = true;
    wrapper.addEventListener("click", (event) => {
      const target = event.target;
      const tab = target?.closest?.(".sim-tracker-tab");
      if (!tab || !wrapper.contains(tab))
        return;
      const charId = tab.getAttribute("data-character");
      if (charId === null)
        return;
      const wasActive = tab.classList.contains("active");
      wrapper.querySelectorAll(".sim-tracker-tab.active").forEach((el) => el.classList.remove("active"));
      wrapper.querySelectorAll(".sim-tracker-card.active").forEach((el) => el.classList.remove("active"));
      if (!wasActive) {
        tab.classList.add("active");
        const escaped = typeof window.CSS?.escape === "function" ? window.CSS.escape(charId) : charId.replace(/"/g, "\\\"");
        const card = wrapper.querySelector(`.sim-tracker-card[data-character="${escaped}"]`);
        if (card)
          card.classList.add("active");
      }
    });
  };
  const renderTrackerInSidebar = (data, preset, previousData, mode) => {
    const markup = buildTrackerMarkup(data, preset, previousData);
    if (!markup.html)
      return;
    const side = mode === "side_left" ? "left" : "right";
    if (hasPermission("app_manipulation")) {
      if (sideAppMount && sideAppMount.side === side) {
        const wrapper = sideAppMount.mount.root.querySelector(".sst-side-tracker-root");
        if (wrapper) {
          wrapper.innerHTML = markup.html;
        } else {
          sideAppMount.mount.root.innerHTML = `<div class="sst-side-tracker-root sst-side-${side}">${markup.html}</div>`;
        }
        bindSidePanelTabs(sideAppMount.mount.root);
        bindPulseThreadInteractions(sideAppMount.mount.root);
        return;
      }
      clearSideTrackerRender();
      try {
        const mount = ctx.ui.mountApp({
          className: `sst-app-side-panel sst-app-side-${side}`,
          position: side === "right" ? "end" : "start"
        });
        mount.root.innerHTML = `<div class="sst-side-tracker-root sst-side-${side}">${markup.html}</div>`;
        sideAppMount = { mount, side };
        bindSidePanelTabs(mount.root);
        bindPulseThreadInteractions(mount.root);
        return;
      } catch {}
    }
    clearSideTrackerRender();
    const sidebarRoot = ctx.ui.mount("sidebar");
    if (!sidebarRoot)
      return;
    const sideClass = mode === "side_left" ? "sst-side-left" : "sst-side-right";
    const wrapped = `<div class="sst-side-tracker-root ${sideClass}">${markup.html}</div>`;
    sideTrackerMount = ctx.dom.inject(sidebarRoot, wrapped, "beforeend");
    bindSidePanelTabs(sidebarRoot);
    bindPulseThreadInteractions(sidebarRoot);
  };
  const restoreFormControlState = (host) => {
    const checkboxes = Array.from(host.querySelectorAll('input[type="checkbox"][checked]'));
    for (const cb of checkboxes) {
      if (!cb.checked)
        cb.checked = true;
    }
    const radios = Array.from(host.querySelectorAll('input[type="radio"]'));
    const groups = new Map;
    for (const r of radios) {
      const name = r.name || "";
      let list = groups.get(name);
      if (!list) {
        list = [];
        groups.set(name, list);
      }
      list.push(r);
    }
    for (const group of groups.values()) {
      if (group.some((r) => r.checked))
        continue;
      const defaultChecked = group.find((r) => r.hasAttribute("checked"));
      if (defaultChecked)
        defaultChecked.checked = true;
    }
  };
  const showGeneratingIndicator = (messageId) => {
    pendingGeneratingIndicatorMessageId = messageId;
    const existing = trackerGeneratingIndicators.get(messageId);
    if (existing && existing.isConnected)
      return;
    const messageNode = ctx.dom.findMessageElement(messageId);
    if (!messageNode)
      return;
    const bubbleNode = messageNode.querySelector(':scope > div[class*="bubble"]') || messageNode.querySelector('div[class*="bubble"]') || messageNode;
    const host = `<div class="sst-tracker-generating" data-sst-generating-id="${messageId}" role="status" aria-live="polite">Generating tracker…</div>`;
    const mount = ctx.dom.inject(bubbleNode, host, "beforeend");
    trackerGeneratingIndicators.set(messageId, mount);
  };
  const hideGeneratingIndicator = (messageId) => {
    if (pendingGeneratingIndicatorMessageId === messageId) {
      pendingGeneratingIndicatorMessageId = null;
    }
    const mount = trackerGeneratingIndicators.get(messageId);
    if (mount)
      ctx.dom.uninject(mount);
    trackerGeneratingIndicators.delete(messageId);
  };
  const hideAllGeneratingIndicators = () => {
    for (const [, mount] of trackerGeneratingIndicators)
      ctx.dom.uninject(mount);
    trackerGeneratingIndicators.clear();
    pendingGeneratingIndicatorMessageId = null;
  };
  const retryGeneratingIndicator = (messageId) => {
    if (!messageId || pendingGeneratingIndicatorMessageId !== messageId)
      return;
    showGeneratingIndicator(messageId);
  };
  const sameRenderInputs = (a, data, preset, previousData, mode) => {
    if (!a)
      return false;
    if (a.preset.id !== preset.id || a.mode !== mode)
      return false;
    if (a.preset.htmlTemplate !== preset.htmlTemplate)
      return false;
    if (JSON.stringify(a.preset.extSettings) !== JSON.stringify(preset.extSettings))
      return false;
    if (JSON.stringify(a.data) !== JSON.stringify(data))
      return false;
    if (JSON.stringify(a.previousData) !== JSON.stringify(previousData))
      return false;
    return true;
  };
  const renderTrackerIntoMessage = (messageId, data, preset, previousData, mode) => {
    const cachedInputs = trackerMessageRenders.get(messageId);
    const existingMount = trackerMessageMounts.get(messageId);
    const stillMounted = !!existingMount && existingMount.isConnected;
    if (stillMounted && sameRenderInputs(cachedInputs, data, preset, previousData, mode)) {
      return;
    }
    if (stillMounted && cachedInputs && cachedInputs.preset.id === preset.id && cachedInputs.mode === mode) {
      const markup = buildTrackerMarkup(data, preset, previousData);
      if (!markup.html)
        return;
      existingMount.innerHTML = markup.html;
      trackerMessageRenders.set(messageId, { data, preset, previousData, mode });
      restoreFormControlState(existingMount);
      bindPulseThreadInteractions(existingMount);
      return;
    }
    hideGeneratingIndicator(messageId);
    clearMessageTrackerRender(messageId);
    const messageNode = ctx.dom.findMessageElement(messageId);
    if (!messageNode)
      return;
    const bubbleNode = messageNode.querySelector(':scope > div[class*="bubble"]') || messageNode.querySelector('div[class*="bubble"]') || messageNode;
    const markup = buildTrackerMarkup(data, preset, previousData);
    if (!markup.html)
      return;
    const host = `<div class="sst-message-tracker-host" data-sst-message-tracker-id="${messageId}">${markup.html}</div>`;
    const insertPos = mode === "message_top" ? "afterbegin" : "beforeend";
    const mount = ctx.dom.inject(bubbleNode, host, insertPos);
    trackerMessageMounts.set(messageId, mount);
    trackerMessageRenders.set(messageId, { data, preset, previousData, mode });
    restoreFormControlState(mount);
    bindPulseThreadInteractions(mount);
  };
  const handleTrackerPayload = (raw, sourceContent, messageId = null) => {
    if (!configReady) {
      if (!pendingTrackerPayload?.authoritative) {
        pendingTrackerPayload = {
          raw,
          sourceContent,
          messageId,
          chatId: currentChatId,
          authoritative: false
        };
      }
      return;
    }
    let comparisonData = previousTrackerData;
    if (messageId) {
      if (!trackerComparisonBaselines.has(messageId)) {
        trackerComparisonBaselines.clear();
        trackerComparisonBaselines.set(messageId, previousTrackerData);
      }
      comparisonData = trackerComparisonBaselines.get(messageId) || null;
      trackerMessageIds.add(messageId);
      latestTrackerMessageId = messageId;
      pruneNonLatestMessageTrackers();
    }
    const preset = getPresetById(config, config.templateId);
    const mountMode = resolveTrackerMountMode(preset);
    applyThemeClass(preset);
    const parsed = parseTrackerBlock(raw);
    if (!parsed) {
      setStatus("Tracker found (invalid JSON/YAML)");
      renderEmpty(raw);
      if (messageId) {
        clearLatestMessageRenderIntent(messageId);
        clearMessageTrackerRender(messageId);
      }
      return;
    }
    latestTrackerRaw = raw;
    latestTrackerSourceContent = sourceContent;
    setStatus(`Tracker updated (${preset.templateName})`);
    renderTracker(parsed, raw, preset, comparisonData, (html) => {
      injectIntoPanelBody(html);
    });
    if (mountMode === "side_left" || mountMode === "side_right") {
      clearLatestMessageRenderIntent();
      renderTrackerInSidebar(parsed, preset, comparisonData, mountMode);
      pruneNonLatestMessageTrackers();
      if (messageId)
        clearMessageTrackerRender(messageId);
    } else if (messageId) {
      latestMessageRenderIntent = {
        messageId,
        data: parsed,
        preset,
        previousData: comparisonData,
        mode: mountMode
      };
      clearSideTrackerRender();
      renderTrackerIntoMessage(messageId, parsed, preset, comparisonData, mountMode);
      pruneNonLatestMessageTrackers();
    }
    previousTrackerData = parsed;
  };
  const handleContent = (content, messageId = null) => {
    const raw = extractTrackerBlock(content, config.codeBlockIdentifier);
    if (!raw) {
      let wasLatest = false;
      if (messageId && trackerMessageIds.has(messageId)) {
        trackerMessageIds.delete(messageId);
        clearLatestMessageRenderIntent(messageId);
        clearMessageTrackerRender(messageId);
        if (latestTrackerMessageId === messageId) {
          latestTrackerMessageId = null;
          wasLatest = true;
          updateRegenerateButton();
        }
      }
      if (wasLatest) {
        previousTrackerData = null;
        latestTrackerRaw = null;
        latestTrackerSourceContent = null;
        latestContent = null;
        clearSideTrackerRender();
        trackerComparisonBaselines.clear();
        setStatus("No tracker tag in active swipe/edit");
        renderEmpty("No tracker tag found in this message version.");
      }
      return;
    }
    latestContent = content;
    handleTrackerPayload(raw, content, messageId);
  };
  const persistConfig = () => {
    ctx.sendToBackend({ type: "set_config", config });
  };
  const requestLatestTracker = (chatId, refresh = false) => {
    if (refresh)
      trackerSelectionRevision += 1;
    if (latestTrackerRequestsInFlight.has(chatId))
      return;
    const requestId = ++trackerRequestId;
    latestTrackerRequestsInFlight.set(chatId, { requestId, revision: trackerSelectionRevision });
    awaitingLatestTrackerChatId = chatId;
    ctx.sendToBackend({ type: "get_latest_tracker", chatId, requestId, refresh });
  };
  const refreshSelectionAfterConfigChange = () => {
    const nextKey = JSON.stringify([config.trackerTagName, config.codeBlockIdentifier]);
    if (trackerSelectionKey === nextKey)
      return;
    trackerSelectionKey = nextKey;
    pendingTrackerPayload = null;
    resetChatState();
    if (currentChatId)
      requestLatestTracker(currentChatId, true);
  };
  const requestInitialTrackerRehydrate = () => {
    if (initialTrackerRehydrateRequested)
      return;
    try {
      const active = ctx.getActiveChat();
      if (!active?.chatId)
        return;
      initialTrackerRehydrateRequested = true;
      if (!currentChatId)
        currentChatId = active.chatId;
      requestLatestTracker(active.chatId);
    } catch {}
  };
  const flushPendingTrackerPayload = () => {
    if (!configReady || awaitingLatestTrackerChatId || !pendingTrackerPayload)
      return;
    const pending = pendingTrackerPayload;
    pendingTrackerPayload = null;
    if (pending.chatId && currentChatId && pending.chatId !== currentChatId)
      return;
    handleTrackerPayload(pending.raw, pending.sourceContent, pending.messageId);
  };
  const backendUnsub = ctx.onBackendMessage((payload) => {
    const obj = payload;
    if (obj?.type === "tag_interceptor_config") {
      config = {
        ...config,
        trackerTagName: typeof obj.tagName === "string" ? sanitizeTagName(obj.tagName) : config.trackerTagName,
        codeBlockIdentifier: typeof obj.tagType === "string" ? sanitizeIdentifier(obj.tagType) : config.codeBlockIdentifier,
        hideSimBlocks: typeof obj.removeFromMessage === "boolean" ? obj.removeFromMessage : config.hideSimBlocks
      };
      configTrackerTagNameHint = config.trackerTagName;
      applyHideStyle();
      applyTagInterceptor();
      refreshSelectionAfterConfigChange();
      requestInitialTrackerRehydrate();
      return;
    }
    if (obj?.type === "command_result" && obj.payload && typeof obj.payload === "object") {
      showCommandResult(obj.payload);
      const cmd = obj.payload.command;
      if (typeof cmd === "string") {
        setStatus(`Handled /${cmd}`);
      }
      return;
    }
    if (obj?.type === "import_result") {
      const ok = Boolean(obj.ok);
      const message = typeof obj.message === "string" ? obj.message : ok ? "Import complete" : "Import failed";
      setStatus(message);
      return;
    }
    if (obj?.type === "config_error") {
      const message = typeof obj.message === "string" && obj.message.trim() ? obj.message.trim() : "Unknown error";
      const operation = obj.operation === "save" ? "Config save failed:" : CONFIG_ERROR_STATUS_PREFIX;
      setStatus(`${operation} ${message}`);
      return;
    }
    if (obj?.type === "config_saved") {
      setStatus("Settings saved");
      return;
    }
    if (obj?.type === "connections_list" && Array.isArray(obj.connections)) {
      connections = obj.connections;
      populateConnectionDropdown();
      if (connections.length) {
        setLLMStatus(`${connections.length} connection(s) available`);
      } else {
        const reason = typeof obj.error === "string" ? obj.error : "";
        setLLMStatus(reason || "No connections available", reason ? "error" : "");
      }
      return;
    }
    if (obj?.type === "secondary_generation_started") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId))
        return;
      setLLMStatus("Generating tracker data...", "generating");
      setStatus("Secondary LLM generating...");
      const startedId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (startedId)
        showGeneratingIndicator(startedId);
      return;
    }
    if (obj?.type === "secondary_generation_complete") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId))
        return;
      setLLMStatus(obj.via === "typesafe-fast-lane" ? "Tracker appended via TypeSafe quick path" : "Generation complete");
      const content = typeof obj.content === "string" ? obj.content : null;
      const messageId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (messageId)
        hideGeneratingIndicator(messageId);
      if (content)
        handleContent(content, messageId);
      return;
    }
    if (obj?.type === "secondary_generation_skipped") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId))
        return;
      setLLMStatus("No tracker changes needed (TypeSafe gate)");
      setStatus("Tracker unchanged — TypeSafe gate found no state changes.");
      const skippedId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (skippedId)
        hideGeneratingIndicator(skippedId);
      return;
    }
    if (obj?.type === "secondary_generation_error") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId))
        return;
      const msg = typeof obj.message === "string" ? obj.message : "Generation failed";
      setLLMStatus(msg, "error");
      const errorId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (errorId)
        hideGeneratingIndicator(errorId);
      return;
    }
    if (obj?.type === "tracker_history_latest") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!responseChatId)
        return;
      const request = latestTrackerRequestsInFlight.get(responseChatId);
      if (!request || typeof obj.requestId === "number" && request.requestId !== obj.requestId)
        return;
      latestTrackerRequestsInFlight.delete(responseChatId);
      if (responseChatId !== currentChatId)
        return;
      if (request.revision !== trackerSelectionRevision) {
        requestLatestTracker(responseChatId, true);
        return;
      }
      awaitingLatestTrackerChatId = null;
      pendingTrackerPayload = null;
      const entry = obj.entry;
      if (entry && typeof entry.payload === "string" && entry.payload.trim()) {
        const msgId = typeof entry.messageId === "string" ? entry.messageId : null;
        const previous = typeof entry.previousPayload === "string" ? parseTrackerBlock(entry.previousPayload) : null;
        const unchanged = msgId === latestTrackerMessageId && entry.payload === latestTrackerRaw && JSON.stringify(trackerComparisonBaselines.get(msgId || "") ?? null) === JSON.stringify(previous);
        if (unchanged) {
          retryLatestMessageRenderIntent(msgId);
          return;
        }
        latestContent = null;
        trackerComparisonBaselines.clear();
        if (msgId)
          trackerComparisonBaselines.set(msgId, previous);
        pendingTrackerPayload = {
          raw: entry.payload,
          sourceContent: entry.payload,
          messageId: msgId,
          chatId: responseChatId,
          authoritative: true
        };
        flushPendingTrackerPayload();
      } else {
        resetChatState();
        renderEmpty("No tracker tag found in this chat.");
      }
      return;
    }
    if (obj?.type === "permission_changed") {
      const allGranted = Array.isArray(obj.allGranted) ? obj.allGranted.filter((p) => typeof p === "string") : grantedPermissions;
      grantedPermissions = allGranted;
      renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
      updatePermissionGatedControls();
      return;
    }
    if (obj?.type !== "config" || !obj.config || typeof obj.config !== "object")
      return;
    const incoming = obj.config;
    grantedPermissions = Array.isArray(obj.grantedPermissions) ? obj.grantedPermissions.filter((p) => typeof p === "string") : grantedPermissions;
    requestedPermissions = Array.isArray(obj.requestedPermissions) ? obj.requestedPermissions.filter((p) => typeof p === "string") : requestedPermissions;
    runtimeSeededPresets = Array.isArray(obj.seededPresets) ? obj.seededPresets : runtimeSeededPresets;
    ephemeralPoolStatus = obj.ephemeralPoolStatus && typeof obj.ephemeralPoolStatus === "object" ? obj.ephemeralPoolStatus : null;
    config = {
      trackerTagName: typeof incoming.trackerTagName === "string" ? sanitizeTagName(incoming.trackerTagName) : DEFAULT_CONFIG.trackerTagName,
      codeBlockIdentifier: typeof incoming.codeBlockIdentifier === "string" ? sanitizeIdentifier(incoming.codeBlockIdentifier) : DEFAULT_CONFIG.codeBlockIdentifier,
      hideSimBlocks: typeof incoming.hideSimBlocks === "boolean" ? incoming.hideSimBlocks : DEFAULT_CONFIG.hideSimBlocks,
      templateId: typeof incoming.templateId === "string" ? incoming.templateId : DEFAULT_CONFIG.templateId,
      trackerFormat: incoming.trackerFormat === "yaml" ? "yaml" : "json",
      retainTrackerCount: typeof incoming.retainTrackerCount === "number" ? incoming.retainTrackerCount : DEFAULT_CONFIG.retainTrackerCount,
      enableInlineTemplates: typeof incoming.enableInlineTemplates === "boolean" ? incoming.enableInlineTemplates : DEFAULT_CONFIG.enableInlineTemplates,
      userPresets: Array.isArray(incoming.userPresets) ? incoming.userPresets : [],
      inlinePacks: Array.isArray(incoming.inlinePacks) ? incoming.inlinePacks : [],
      useSecondaryLLM: typeof incoming.useSecondaryLLM === "boolean" ? incoming.useSecondaryLLM : DEFAULT_CONFIG.useSecondaryLLM,
      secondaryLLMConnectionId: typeof incoming.secondaryLLMConnectionId === "string" ? incoming.secondaryLLMConnectionId : DEFAULT_CONFIG.secondaryLLMConnectionId,
      secondaryLLMModel: typeof incoming.secondaryLLMModel === "string" ? incoming.secondaryLLMModel : DEFAULT_CONFIG.secondaryLLMModel,
      secondaryLLMMessageCount: typeof incoming.secondaryLLMMessageCount === "number" ? incoming.secondaryLLMMessageCount : DEFAULT_CONFIG.secondaryLLMMessageCount,
      secondaryLLMTemperature: typeof incoming.secondaryLLMTemperature === "number" ? incoming.secondaryLLMTemperature : DEFAULT_CONFIG.secondaryLLMTemperature,
      secondaryLLMStripHTML: typeof incoming.secondaryLLMStripHTML === "boolean" ? incoming.secondaryLLMStripHTML : DEFAULT_CONFIG.secondaryLLMStripHTML,
      fertilityCycleBias: typeof incoming.fertilityCycleBias === "string" && FERTILITY_CYCLE_BIAS_VALUES.includes(incoming.fertilityCycleBias) ? incoming.fertilityCycleBias : DEFAULT_CONFIG.fertilityCycleBias,
      typeSafeEnabled: typeof incoming.typeSafeEnabled === "boolean" ? incoming.typeSafeEnabled : DEFAULT_CONFIG.typeSafeEnabled,
      typeSafeApiKey: typeof incoming.typeSafeApiKey === "string" ? incoming.typeSafeApiKey : DEFAULT_CONFIG.typeSafeApiKey,
      typeSafeModel: typeof incoming.typeSafeModel === "string" && incoming.typeSafeModel.trim() ? incoming.typeSafeModel.trim() : DEFAULT_CONFIG.typeSafeModel,
      typeSafeQuickAppend: typeof incoming.typeSafeQuickAppend === "boolean" ? incoming.typeSafeQuickAppend : DEFAULT_CONFIG.typeSafeQuickAppend,
      typeSafeVerify: typeof incoming.typeSafeVerify === "boolean" ? incoming.typeSafeVerify : DEFAULT_CONFIG.typeSafeVerify,
      typeSafeConception: typeof incoming.typeSafeConception === "boolean" ? incoming.typeSafeConception : DEFAULT_CONFIG.typeSafeConception,
      typeSafeConfidenceFloor: typeof incoming.typeSafeConfidenceFloor === "number" && Number.isFinite(incoming.typeSafeConfidenceFloor) ? Math.min(0.95, Math.max(0.3, incoming.typeSafeConfidenceFloor)) : DEFAULT_CONFIG.typeSafeConfidenceFloor
    };
    configReady = true;
    if (configRetryTimer) {
      clearTimeout(configRetryTimer);
      configRetryTimer = null;
    }
    syncControls();
    configTrackerTagNameHint = config.trackerTagName;
    applyHideStyle();
    applyTagInterceptor();
    refreshSelectionAfterConfigChange();
    applyThemeClass(getPresetById(config, config.templateId));
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
    updatePermissionGatedControls();
    if (latestContent) {
      handleContent(latestContent, latestTrackerMessageId);
    } else if (latestTrackerRaw) {
      handleTrackerPayload(latestTrackerRaw, latestTrackerSourceContent || latestTrackerRaw, latestTrackerMessageId);
    }
    if (shouldResetStatusAfterConfigLoad()) {
      setStatus(DEFAULT_PANEL_STATUS);
    }
    requestInitialTrackerRehydrate();
    flushPendingTrackerPayload();
    inlineProcessor.processAll();
  });
  const runInlinePass = (messageId) => {
    if (messageId)
      inlineProcessor.processMessage(messageId);
    else
      inlineProcessor.processAll();
  };
  const extractChatId = (payload) => {
    if (!payload || typeof payload !== "object")
      return null;
    const obj = payload;
    const direct = typeof obj.chatId === "string" ? obj.chatId : typeof obj.chat_id === "string" ? obj.chat_id : null;
    if (direct)
      return direct;
    const nested = obj.message;
    return typeof nested?.chatId === "string" ? nested.chatId : typeof nested?.chat_id === "string" ? nested.chat_id : null;
  };
  const handleChatSwitch = (chatId) => {
    if (!chatId || chatId === currentChatId)
      return;
    trackerSelectionRevision += 1;
    currentChatId = chatId;
    awaitingLatestTrackerChatId = chatId;
    pendingTrackerPayload = null;
    updateRegenerateButton();
    resetChatState();
    renderEmpty("When a message includes a tracker tag, cards will appear here.");
    requestLatestTracker(chatId);
    if (configReady) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        inlineProcessor.processAll();
      }));
    }
  };
  const isActivityForActiveChat = (activityChatId) => {
    let hostActiveChatId = null;
    try {
      const active = ctx.getActiveChat();
      hostActiveChatId = active?.chatId || null;
    } catch {}
    if (hostActiveChatId && hostActiveChatId !== currentChatId) {
      handleChatSwitch(hostActiveChatId);
    }
    const activeChatId = hostActiveChatId || currentChatId;
    if (!activeChatId) {
      if (activityChatId)
        handleChatSwitch(activityChatId);
      return true;
    }
    return !activityChatId || activityChatId === activeChatId;
  };
  const onEvent = (payload) => {
    if (!isActivityForActiveChat(extractChatId(payload)))
      return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true)
      return;
    if (context.content !== null && context.messageId && (context.messageId === latestTrackerMessageId || context.messageId === ctx.messages.getLatestMessageId())) {
      handleContent(context.content, context.messageId);
    }
    if (currentChatId)
      requestLatestTracker(currentChatId, true);
    runInlinePass(context.messageId);
  };
  const onSwipe = (payload) => {
    if (!isActivityForActiveChat(extractChatId(payload)))
      return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true)
      return;
    if (context.messageId)
      inlineProcessor.clearMessage(context.messageId);
    if (context.messageId && context.messageId === latestTrackerMessageId) {
      clearMessageTrackerRender(context.messageId);
      clearSideTrackerRender();
      clearLatestMessageRenderIntent();
      latestTrackerRaw = null;
      latestTrackerSourceContent = null;
      latestContent = null;
    }
    if (currentChatId)
      requestLatestTracker(currentChatId, true);
    runInlinePass(context.messageId);
  };
  const onMessageRendered = (payload) => {
    if (!isActivityForActiveChat(extractChatId(payload)))
      return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true)
      return;
    retryLatestMessageRenderIntent(context.messageId);
    retryGeneratingIndicator(context.messageId);
    runInlinePass(context.messageId);
  };
  const onMessageDeleted = (payload) => {
    if (!isActivityForActiveChat(extractChatId(payload)))
      return;
    const context = readMessageContext(payload);
    if (!context || !context.messageId)
      return;
    if (trackerMessageIds.has(context.messageId)) {
      trackerMessageIds.delete(context.messageId);
      clearLatestMessageRenderIntent(context.messageId);
      clearMessageTrackerRender(context.messageId);
    }
    trackerComparisonBaselines.delete(context.messageId);
    hideGeneratingIndicator(context.messageId);
    inlineProcessor.clearMessage(context.messageId);
    if (latestTrackerMessageId === context.messageId) {
      latestTrackerMessageId = null;
      previousTrackerData = null;
      trackerComparisonBaselines.clear();
      latestTrackerRaw = null;
      latestTrackerSourceContent = null;
      latestContent = null;
      clearSideTrackerRender();
      updateRegenerateButton();
    }
    if (currentChatId)
      requestLatestTracker(currentChatId, true);
  };
  const resetChatState = () => {
    previousTrackerData = null;
    trackerComparisonBaselines.clear();
    latestTrackerMessageId = null;
    latestTrackerRaw = null;
    latestTrackerSourceContent = null;
    latestContent = null;
    latestMessageRenderIntent = null;
    trackerMessageIds.clear();
    updateRegenerateButton();
    for (const mount of trackerMessageMounts.values())
      ctx.dom.uninject(mount);
    trackerMessageMounts.clear();
    trackerMessageRenders.clear();
    hideAllGeneratingIndicators();
    clearSideTrackerRender();
    inlineProcessor.destroy();
  };
  const generationUnsub = ctx.events.on("GENERATION_ENDED", onEvent);
  const messageUnsub = ctx.events.on("MESSAGE_SENT", onEvent);
  const messageEditedUnsub = ctx.events.on("MESSAGE_EDITED", onEvent);
  const messageSwipedUnsub = ctx.events.on("MESSAGE_SWIPED", onSwipe);
  const swipeEditedUnsub = ctx.events.on("SWIPE_EDITED", onSwipe);
  const messageDeletedUnsub = ctx.events.on("MESSAGE_DELETED", onMessageDeleted);
  const messageRenderedUnsub = ctx.events.on("CHARACTER_MESSAGE_RENDERED", onMessageRendered);
  const chatSwitchedUnsub = ctx.events.on("CHAT_SWITCHED", (payload) => {
    if (!payload || typeof payload !== "object")
      return;
    const obj = payload;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : null;
    handleChatSwitch(chatId);
  });
  const stopInlineObserver = inlineProcessor.observeDocument();
  const permissionUnsub = ctx.events.on("PERMISSION_CHANGED", (detail) => {
    if (!detail || typeof detail !== "object")
      return;
    const ev = detail;
    const allGranted = Array.isArray(ev.allGranted) ? ev.allGranted.filter((p) => typeof p === "string") : null;
    if (allGranted) {
      grantedPermissions = allGranted;
      renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
      updatePermissionGatedControls();
    }
  });
  const saveButton = byId("sst-lumi-save");
  const templateSelect = byId("sst-lumi-template");
  templateSelect?.addEventListener("change", () => {
    config = { ...config, templateId: templateSelect.value || DEFAULT_CONFIG.templateId };
    const preset = getPresetById(config, config.templateId);
    applyThemeClass(preset);
    const identifierInput = byId("sst-lumi-identifier");
    if (identifierInput && preset.extSettings?.codeBlockIdentifier) {
      identifierInput.value = String(preset.extSettings.codeBlockIdentifier);
    }
    if (latestContent) {
      handleContent(latestContent, latestTrackerMessageId);
    } else if (latestTrackerRaw) {
      handleTrackerPayload(latestTrackerRaw, latestTrackerSourceContent || latestTrackerRaw, latestTrackerMessageId);
    }
    inlineProcessor.processAll();
    setStatus(`Previewing template: ${preset.templateName}. Click Save Settings to keep it.`);
  });
  saveButton?.addEventListener("click", () => {
    const templateSelectLocal = byId("sst-lumi-template");
    const tagInput = byId("sst-lumi-tag");
    const identifierInput = byId("sst-lumi-identifier");
    const hideInput = byId("sst-lumi-hide");
    const inlineInput = byId("sst-lumi-inline");
    const formatSelect = byId("sst-lumi-format");
    const retainInput = byId("sst-lumi-retain");
    const cycleBiasSelect = byId("sst-lumi-cycle-bias");
    const selectedTemplate = templateSelectLocal?.value || DEFAULT_CONFIG.templateId;
    const preset = getPresetById(config, selectedTemplate);
    const fallbackId = preset.extSettings?.codeBlockIdentifier;
    const llmEnable = byId("sst-lumi-llm-enable");
    const llmConnection = byId("sst-lumi-llm-connection");
    const llmMsgCount = byId("sst-lumi-llm-msgcount");
    const llmTemp = byId("sst-lumi-llm-temp");
    const llmStrip = byId("sst-lumi-llm-strip");
    const tsEnable = byId("sst-lumi-ts-enable");
    const tsKey = byId("sst-lumi-ts-key");
    const tsModel = byId("sst-lumi-ts-model");
    const tsQuick = byId("sst-lumi-ts-quick");
    const tsVerify = byId("sst-lumi-ts-verify");
    const tsConception = byId("sst-lumi-ts-conception");
    const tsConfidence = byId("sst-lumi-ts-confidence");
    config = {
      ...config,
      templateId: selectedTemplate,
      trackerTagName: sanitizeTagName(tagInput?.value || "tracker"),
      codeBlockIdentifier: sanitizeIdentifier(identifierInput?.value || fallbackId || "sim"),
      hideSimBlocks: Boolean(hideInput?.checked),
      enableInlineTemplates: Boolean(inlineInput?.checked),
      trackerFormat: formatSelect?.value === "yaml" ? "yaml" : "json",
      retainTrackerCount: sanitizeRetainCount(retainInput?.value || "3"),
      useSecondaryLLM: Boolean(llmEnable?.checked),
      secondaryLLMConnectionId: llmConnection?.value || "",
      secondaryLLMModel: sanitizeSecondaryLLMModel(modelCombobox?.getValue() ?? ""),
      secondaryLLMMessageCount: Math.max(1, Math.min(50, Math.floor(Number(llmMsgCount?.value) || 5))),
      secondaryLLMTemperature: Math.max(0, Math.min(2, Number(llmTemp?.value) || 0.7)),
      secondaryLLMStripHTML: Boolean(llmStrip?.checked),
      fertilityCycleBias: FERTILITY_CYCLE_BIAS_VALUES.includes(cycleBiasSelect?.value || "") ? cycleBiasSelect.value : DEFAULT_CONFIG.fertilityCycleBias,
      typeSafeEnabled: Boolean(tsEnable?.checked),
      typeSafeApiKey: (tsKey?.value || "").trim(),
      typeSafeModel: (tsModel?.value || "").trim() || DEFAULT_CONFIG.typeSafeModel,
      typeSafeQuickAppend: Boolean(tsQuick?.checked),
      typeSafeVerify: Boolean(tsVerify?.checked),
      typeSafeConception: Boolean(tsConception?.checked),
      typeSafeConfidenceFloor: Math.min(0.95, Math.max(0.3, Number(tsConfidence?.value) || DEFAULT_CONFIG.typeSafeConfidenceFloor))
    };
    persistConfig();
    configTrackerTagNameHint = config.trackerTagName;
    applyTagInterceptor();
    inlineProcessor.processAll();
    setStatus("Saving settings...");
  });
  const exportButton = byId("sst-lumi-export");
  exportButton?.addEventListener("click", () => {
    const preset = getPresetById(config, config.templateId);
    downloadJson(`${preset.templateName.replace(/\s+/g, "_").toLowerCase()}_preset.json`, preset);
    setStatus("Preset exported");
  });
  const pickAndImport = async (statusPrefix) => {
    try {
      const files = await ctx.uploads.pickFile({
        accept: ["application/json", ".json"],
        multiple: false,
        maxSizeBytes: 3 * 1024 * 1024
      });
      const file = files[0];
      if (!file)
        return;
      const text = new TextDecoder().decode(file.bytes);
      ctx.sendToBackend({
        type: "import_preset_file",
        fileName: file.name,
        text
      });
      setStatus(`${statusPrefix} ${file.name}...`);
    } catch {
      setStatus("Import cancelled");
    }
  };
  const importPackButton = byId("sst-lumi-import-pack");
  importPackButton?.addEventListener("click", () => {
    pickAndImport("Importing pack");
  });
  const importButton = byId("sst-lumi-import");
  importButton?.addEventListener("click", () => {
    pickAndImport("Importing");
  });
  const llmConnectionSelect = byId("sst-lumi-llm-connection");
  llmConnectionSelect?.addEventListener("change", () => {
    ensureModelCombobox()?.update({
      connection: buildConnectionRef(llmConnectionSelect.value)
    });
  });
  const llmRegenerateBtn = byId("sst-lumi-llm-regenerate");
  llmRegenerateBtn?.addEventListener("click", () => {
    if (!currentChatId) {
      setLLMStatus("Open a chat first to regenerate", "error");
      return;
    }
    setLLMStatus("Regenerating tracker...", "generating");
    ctx.sendToBackend({
      type: "regenerate_secondary_tracker",
      chatId: currentChatId,
      messageId: latestTrackerMessageId ?? undefined
    });
  });
  ctx.permissions.getGranted().then((granted) => {
    grantedPermissions = granted;
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
  }).catch(() => {
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
  });
  ensureModelCombobox();
  ctx.sendToBackend({ type: "get_config" });
  ctx.sendToBackend({ type: "get_connections" });
  updatePermissionGatedControls();
  setStatus(LOADING_CONFIG_STATUS);
  renderEmpty("When a message includes a tracker tag, cards will appear here.");
  let configRetryTimer = null;
  const scheduleConfigRetry = () => {
    if (configReady)
      return;
    configRetryTimer = setTimeout(() => {
      if (!configReady) {
        ctx.sendToBackend({ type: "get_config" });
        scheduleConfigRetry();
      }
    }, 2000);
  };
  scheduleConfigRetry();
  readyGate.release();
  return () => {
    readyGate.dispose();
    panelRoot = null;
    if (modelCombobox) {
      modelCombobox.destroy();
      modelCombobox = null;
    }
    backendUnsub();
    generationUnsub();
    messageUnsub();
    messageEditedUnsub();
    messageSwipedUnsub();
    swipeEditedUnsub();
    messageDeletedUnsub();
    messageRenderedUnsub();
    chatSwitchedUnsub();
    stopInlineObserver();
    permissionUnsub();
    if (removeHideStyle)
      removeHideStyle();
    if (removeTagInterceptor)
      removeTagInterceptor();
    clearSideTrackerRender();
    for (const mount of trackerMessageMounts.values())
      ctx.dom.uninject(mount);
    trackerMessageMounts.clear();
    trackerMessageRenders.clear();
    hideAllGeneratingIndicators();
    inlineProcessor.destroy();
    removePanelStyle();
    ctx.dom.cleanup();
    if (configRetryTimer) {
      clearTimeout(configRetryTimer);
      configRetryTimer = null;
    }
  };
}
export {
  setup
};
