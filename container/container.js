import { Router } from 'express';
import { DronMemoryDao } from '../dao/dron.memory.dao.js';
import { ZonaMemoryDao } from '../dao/zona.memory.dao.js';
import { makeDronUseCases } from '../usecases/dron.usecases.js';
import { makeDronController } from '../controllers/dron.controller.js';
import { makeDronRouter } from '../routes/dron.routes.js';

export const makeContainer = () => {
  const dronDao = new DronMemoryDao();
  const zonaDao = new ZonaMemoryDao();

  const dronUseCases = makeDronUseCases({ dronDao, zonaDao });
  const dronController = makeDronController({ dronUseCases });

  const router = Router();
  router.use('/drones', makeDronRouter({ dronController }));

  return router;
};