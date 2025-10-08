import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().optional(),
  email: z
    .email({ message: "Email address is required" })
    .max(255, { message: "You have an uniquely long email address" })
    .trim(),
  password: z
    .string({ message: "Password is required for login" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(20, { message: "You have an uniquely long password" })
    .trim(),
});

export type User = z.infer<typeof UserSchema>;

export type VerifiedUser = Partial<User>;
