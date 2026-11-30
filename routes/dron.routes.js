import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { dronSchema } from '../schemas/dron.schema.js';

const noGuardado = (req, res) => res.status(400).json({ guardado: false });

export const makeDronRouter = ({ dronController }) => {
  const router = Router();

  router.post('/', validate({ body: dronSchema }, noGuardado), dronController.registrar);
  router.get('/', dronController.listar);

  return router;
};