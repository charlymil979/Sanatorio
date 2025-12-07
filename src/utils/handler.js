// src/utils/handler.js

export const wrap = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err);

  res.status(err.status || 500).json({
    error: true,
    message: err.message || "Error interno del servidor"
  });
};
