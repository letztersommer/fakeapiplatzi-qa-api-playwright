import * as z from 'zod';
import { Category } from './Category';

export const Products = z.array(
  z.object({
    id: z.number(),
    title: z.string(),
    slug: z.string(),
    price: z.number(),
    description: z.string(),
    category: Category,
    images: z.array(z.string()),
  }),
);