import { z } from 'zod';

export const commentSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre es muy largo'),
  body: z
    .string()
    .min(5, 'El comentario debe tener al menos 5 caracteres')
    .max(300, 'El comentario es muy largo'),
});