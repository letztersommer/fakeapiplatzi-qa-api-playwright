import * as z from 'zod';

export const Category = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string(),
  slug: z.string(),
});