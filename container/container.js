import { Router } from 'express';
import { ItemMemoryDao } from '../dao/item.memory.dao.js';
import { makeItemUseCases } from '../usecases/item.usecases.js';
import { makeItemController } from '../controllers/item.controller.js';
import { makeItemRouter } from '../routes/item.routes.js';

export const makeContainer = () => {
  const itemDao = new ItemMemoryDao();
  const itemUseCases = makeItemUseCases({ itemDao });
  const itemController = makeItemController({ itemUseCases });

  const router = Router();
  router.get('/', (req, res) => res.status(200).json({ nombre: 'API del examen', recursos: ['/items'] }));
  router.use('/items', makeItemRouter({ itemController }));
  return router;
};
