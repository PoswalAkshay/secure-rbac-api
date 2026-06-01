const errorHandler = (err, req, res, next) => {
  console.error(err);

  let status = err.status || 500;
  let message = err.message || 'Internal server error';

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.details[0]).message;
  } else if (err.name === 'MongoServerError' && err.code === 11000) {
    status = 400;
    message = 'Email already exists';
  }

  res.status(status).json({ success: false, message });
};

module.exports = { errorHandler };
