import { crearDron, buscarAlerta } from '../models/dron.model.js';

export const makeDronUseCases = ({ dronDao, zonaDao }) => ({
  registrar: async (datos) => {
    const dron = crearDron(datos, new Date().toISOString());
    await dronDao.guardar(dron);

    const zonas = await zonaDao.listar();
    const alerta = buscarAlerta(dron, zonas);

    return { guardado: true, alerta };
  },

  listar: async () => dronDao.listar(),
});