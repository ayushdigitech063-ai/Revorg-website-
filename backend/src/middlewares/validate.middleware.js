const { ApiError } = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    const issues = error.errors || error.issues;
    const errorDetails = issues ? issues.map((e) => ({
      field: Array.isArray(e.path) ? e.path.join('.') : e.path,
      message: e.message
    })) : error.message;

    next(new ApiError(400, 'Validation Failed', errorDetails));
  }
};

module.exports = { validate };
