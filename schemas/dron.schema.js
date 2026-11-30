import { z } from 'zod';

export const dronSchema = z.object({
  id: z.string().regex(/^[A-Za-z0-9]{6}$/),
  latitud: z.number(),
  longitud: z.number(),
  altura: z.number().min(0),
});