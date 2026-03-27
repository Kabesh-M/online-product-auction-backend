/**
 * Request/Response helper utilities
 */

// Success response formatter
const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// Error response formatter
const errorResponse = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    error: error.message || error,
    status: statusCode,
  });
};

// Validation error response
const validationErrorResponse = (res, errors) => {
  res.status(400).json({
    success: false,
    error: 'Validation failed',
    errors,
    status: 400,
  });
};

// Pagination helper
const getPaginationParams = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10));
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

// Auction time validation
const isAuctionExpired = (endTime) => {
  return new Date() > new Date(endTime);
};

// Time remaining helper
const getTimeRemaining = (endTime) => {
  const now = new Date();
  const end = new Date(endTime);
  const diff = end - now;

  if (diff <= 0) return null;

  return {
    milliseconds: diff,
    seconds: Math.floor((diff / 1000) % 60),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    hours: Math.floor((diff / 1000 / 60 / 60) % 24),
    days: Math.floor(diff / 1000 / 60 / 60 / 24),
  };
};

module.exports = {
  successResponse,
  errorResponse,
  validationErrorResponse,
  getPaginationParams,
  isAuctionExpired,
  getTimeRemaining,
};
