import { AppError } from '../errors/AppError.js';
import { crearItem } from '../models/item.model.js';

export const makeItemUseCases = ({ itemDao }) => {
  const obtenerOFallar = async (id) => {
    const item = await itemDao.getById(id);
    if (!item) throw AppError.notFound(`Item ${id} no encontrado`);
    return item;
  };
  return {
    listar: () => itemDao.getAll(),
    obtener: (id) => obtenerOFallar(id),
    crear: (data) => itemDao.create(crearItem(data)),
    reemplazar: async (id, data) => {
      await obtenerOFallar(id);
      return itemDao.update(id, crearItem(data));
    },
  };
};
