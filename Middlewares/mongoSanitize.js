/**
 * Recursively removes keys starting with '$' to prevent MongoDB operator injection.
 * Mutates the object in-place to support Express v5 read-only object properties.
 */
const clean = (obj) => {
  if (obj && typeof obj === "object") {
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        if (key.startsWith("$")) {
          delete obj[key];
        } else {
          clean(obj[key]);
        }
      }
    }
  }
  return obj;
};

const mongoSanitizer = (req, res, next) => {
  if (req.body) clean(req.body);
  if (req.query) clean(req.query);
  if (req.params) clean(req.params);
  next();
};

module.exports = {
  mongoSanitizer,
};
