export class ItemMemoryDao {
  constructor() { this.items = []; this.nextId = 1; }
  async getAll() { return this.items.map((i) => ({ ...i })); }
  async getById(id) {
    const item = this.items.find((i) => i.id === id);
    return item ? { ...item } : null;
  }
  async create(data) {
    const item = { id: this.nextId++, ...data };
    this.items.push(item);
    return { ...item };
  }
  async update(id, data) {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) return null;
    this.items[index] = { ...this.items[index], ...data, id };
    return { ...this.items[index] };
  }
}