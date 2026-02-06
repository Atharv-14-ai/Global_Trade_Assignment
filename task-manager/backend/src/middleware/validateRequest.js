const AppError = require('../utils/appError');
const { HTTP_STATUS } = require('../utils/constants');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(', ');
      
      return next(new AppError(errorMessage, HTTP_STATUS.BAD_REQUEST));
    }

    next();
  };
};

module.exports = validateRequest;