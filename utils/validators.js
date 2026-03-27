const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  return password && password.length >= 6;
};

const validateAuctionData = (data) => {
  const errors = [];

  if (!data.title || !data.title.trim()) {
    errors.push('Title is required');
  }

  if (!data.description || !data.description.trim()) {
    errors.push('Description is required');
  }

  if (!data.category || !data.category.trim()) {
    errors.push('Category is required');
  }

  if (!data.startingPrice || data.startingPrice <= 0) {
    errors.push('Valid starting price is required');
  }

  if (!data.endTime) {
    errors.push('End time is required');
  } else if (new Date(data.endTime) <= new Date()) {
    errors.push('End time must be in the future');
  }

  return { isValid: errors.length === 0, errors };
};

module.exports = {
  validateEmail,
  validatePassword,
  validateAuctionData,
};
