import { AppError } from '../errors/AppError.js';

export const validate = (schemas, onInvalid) => (req, res, next) => {
  for (const key of ['params', 'query', 'body']) {
    if (!schemas[key]) continue;

    const result = schemas[key].safeParse(req[key]);

    if (!result.success) {
      if (onInvalid) return onInvalid(req, res);
      const detalle = result.error.issues
        .map((issue) => (issue.path.length ? `${issue.path.join('.')}: ${issue.message}` : issue.message))
        .join('; ');
      return next(AppError.badRequest(`Datos inválidos en ${key} (${detalle})`));
    }

    Object.defineProperty(req, key, { value: result.data, writable: true });
  }
  next();
};