export const makeDronController = ({ dronUseCases }) => ({
  registrar: async (req, res) => {
    const resultado = await dronUseCases.registrar(req.body);
    res.status(201).json(resultado);
  },

  listar: async (req, res) => {
    const drones = await dronUseCases.listar();
    res.status(200).json(drones);
  },
});