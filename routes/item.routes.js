import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { idParamSchema } from '../schemas/common.schema.js';
import { itemSchema } from '../schemas/item.schema.js';

export const makeItemRouter = ({ itemController }) => {
  const router = Router();
  router.get('/', itemController.listar);
  router.get('/:id', validate({ params: idParamSchema }), itemController.obtener);
  router.post('/', validate({ body: itemSchema }), itemController.crear);
  router.put('/:id', validate({ params: idParamSchema, body: itemSchema }), itemController.reemplazar);
  return router;
};
