import * as z from 'zod';

export const UserSchema = z.object({
  id: z.number().int(),
  email: z.email('Invalid email format'),
  password: z.string(),
  name: z.string().trim(),
  role: z.enum(['customer', 'admin', 'guest']), // Assuming restricted roles based on common practice
  avatar: z.url('Invalid avatar URL format'),
});

export const Users = z.array(UserSchema);