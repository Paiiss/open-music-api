const { ClientError } = require('../exceptions');

const errorHandler = (err, req, res, _next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'fail',
      message: err.message,
    });
  }

  // Handle Multer errors for file upload
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      status: 'fail',
      message: 'Ukuran file maksimal 512KB',
    });
  }

  if (err.message && err.message.includes('harus berupa gambar')) {
    return res.status(400).json({
      status: 'fail',
      message: err.message,
    });
  }

  // Handle other multer errors
  if (err.name === 'MulterError') {
    return res.status(400).json({
      status: 'fail',
      message: err.message,
    });
  }

  // Server Error
  console.error(err);
  return res.status(500).json({
    status: 'error',
    message: 'Maaf, terjadi kegagalan pada server kami.',
  });
};

module.exports = errorHandler;
