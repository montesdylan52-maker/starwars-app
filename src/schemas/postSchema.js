import { z } from 'zod';

export const postSchema = z.object({
  title: z
    .string()
    .min(5, 'El título debe tener al menos 5 caracteres')
    .max(100, 'El título es muy largo'),
  body: z
    .string()
    .min(10, 'El contenido debe tener al menos 10 caracteres'),
});