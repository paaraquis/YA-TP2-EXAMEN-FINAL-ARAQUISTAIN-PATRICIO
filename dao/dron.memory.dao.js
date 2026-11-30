export class DronMemoryDao {
  #drones = new Map();

  async guardar(dron) {
    this.#drones.set(dron.id, { ...dron });
    return { ...dron };
  }

  async listar() {
    return [...this.#drones.values()].map((dron) => ({ ...dron }));
  }
}