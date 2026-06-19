/**
 * Joi Schema Validation Middleware
 * @param {Object} schema - Joi validation schema
 * @param {string} source - Request field to validate: 'body' | 'query' | 'params'
 */
const validateRequest = (schema, source = "body") => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source] ?? {}, {
      abortEarly: false, // Include all errors rather than stopping at the first failure
      stripUnknown: true, // Remove keys that are not defined in the schema
    });

    if (error) {
      const errorMsg = error.details.map((d) => d.message.replace(/['"]/g, "")).join(", ");
      return res.status(400).json({
        success: false,
        message: `Validation Error: ${errorMsg}`,
      });
    }

    // Replace request payload with Joi-sanitized values
    req[source] = value;
    next();
  };
};

module.exports = {
  validateRequest,
};
