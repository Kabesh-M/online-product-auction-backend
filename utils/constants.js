// Database and auction-related constants
const AUCTION_STATUS = {
  ACTIVE: 'active',
  ENDED: 'ended',
  CANCELLED: 'cancelled',
};

const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

const AUCTION_CATEGORIES = [
  'Electronics',
  'Jewelry',
  'Music',
  'Sports',
  'Books',
  'Art',
  'Furniture',
  'Collectibles',
  'Vehicles',
  'Fashion',
  'Home & Garden',
  'Other',
];

const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MIN_BID_INCREMENT: 1,
  MAX_TITLE_LENGTH: 200,
  MAX_DESCRIPTION_LENGTH: 5000,
};

const HTTP_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

module.exports = {
  AUCTION_STATUS,
  USER_ROLES,
  PAGINATION,
  AUCTION_CATEGORIES,
  VALIDATION,
  HTTP_CODES,
};
