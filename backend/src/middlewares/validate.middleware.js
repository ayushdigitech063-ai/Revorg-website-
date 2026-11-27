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
    const errorDetails = error.errors ? error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message
    })) : error.message;

    next(new ApiError(400, 'Validation Failed', errorDetails));
  }
};

module.exports = { validate };
