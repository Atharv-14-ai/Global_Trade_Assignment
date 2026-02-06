const AppError = require('../utils/appError');
const { HTTP_STATUS } = require('../utils/constants');

const notFound = (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server!`, HTTP_STATUS.NOT_FOUND));
};

module.exports = notFound;