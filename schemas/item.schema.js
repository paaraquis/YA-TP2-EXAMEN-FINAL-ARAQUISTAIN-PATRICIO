import { z } from 'zod';
export const itemSchema = z.object({
  nombre: z.string().trim().min(2).max(50),
  descripcion: z.string().trim().max(200).optional(),
});
