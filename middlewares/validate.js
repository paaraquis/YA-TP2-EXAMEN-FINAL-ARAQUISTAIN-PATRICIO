import { AppError } from '../errors/AppError.js';

export const validate = (schemas) => (req, res, next) => {
  for (const key of ['params', 'query', 'body']) {
    if (!schemas[key]) continue;
    const result = schemas[key].safeParse(req[key]);
    if (!result.success) {
      const detalle = result.error.issues
        .map((i) => (i.path.length ? `${i.path.join('.')}: ${i.message}` : i.message))
        .join('; ');
      return next(AppError.badRequest(`Datos inválidos en ${key} (${detalle})`));
    }
    Object.defineProperty(req, key, { value: result.data, writable: true });
  }
  next();
};
