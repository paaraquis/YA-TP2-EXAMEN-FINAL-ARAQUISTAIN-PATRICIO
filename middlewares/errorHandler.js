import { AppError } from '../errors/AppError.js';

export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ errorMsg: err.message });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ errorMsg: 'El body no es un JSON válido' });
  }

  console.error(err);
  res.status(500).json({ errorMsg: 'Error interno del servidor' });
};