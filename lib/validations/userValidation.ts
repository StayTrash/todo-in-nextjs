import z from 'zod'

export const user_Schema = z.object({
    username: z.string(),
    email: z.string().email(),
    password: z.string()
});

