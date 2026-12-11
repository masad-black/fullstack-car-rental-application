import { z } from "zod";

const MIN_PASSWORD_LENGTH = 8;

export const passwordHint = `At least ${MIN_PASSWORD_LENGTH} characters.`;

const email = z
  .string()
  .trim()
  .min(1, { error: "Enter your email address." })
  .pipe(z.email({ error: "Enter an email address like name@example.com." }));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, { error: "Enter your password." }),
});

const passwords = z.object({
  password: z
    .string()
    .min(MIN_PASSWORD_LENGTH, { error: `Use at least ${MIN_PASSWORD_LENGTH} characters.` }),
  confirmPassword: z.string().min(1, { error: "Enter your password again." }),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, { error: "Enter your full name." }),
    email,
    ...passwords.shape,
  })
  .refine((account) => account.password === account.confirmPassword, {
    error: "The passwords don't match.",
    path: ["confirmPassword"],
    // Compare the passwords as soon as both are valid, even if other fields are still empty.
    when: (payload) => passwords.safeParse(payload.value).success,
  });

export type LoginFormValues = z.input<typeof loginSchema>;
export type LoginRequest = z.output<typeof loginSchema>;
export type RegisterFormValues = z.input<typeof registerSchema>;
export type RegisterRequest = z.output<typeof registerSchema>;
