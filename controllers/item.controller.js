export const makeItemController = ({ itemUseCases }) => ({
  listar: async (req, res) => res.status(200).json(await itemUseCases.listar()),
  obtener: async (req, res) => res.status(200).json(await itemUseCases.obtener(req.params.id)),
  crear: async (req, res) => res.status(201).json(await itemUseCases.crear(req.body)),
  reemplazar: async (req, res) =>
    res.status(200).json(await itemUseCases.reemplazar(req.params.id, req.body)),
});