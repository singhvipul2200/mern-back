/**
 * Recursively strip HTML and script tags from input data to prevent XSS.
 */
const sanitize = (data) => {
  if (typeof data === "string") {
    // Strip HTML tag brackets and content
    return data.replace(/<[^>]*>?/gm, "").trim();
  }
  if (Array.isArray(data)) {
    return data.map((item) => sanitize(item));
  }
  if (typeof data === "object" && data !== null) {
    const cleanObj = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        cleanObj[key] = sanitize(data[key]);
      }
    }
    return cleanObj;
  }
  return data;
};

const xssSanitizer = (req, res, next) => {
  if (req.body) req.body = sanitize(req.body);
  if (req.query) req.query = sanitize(req.query);
  if (req.params) req.params = sanitize(req.params);
  next();
};

module.exports = {
  xssSanitizer,
};
