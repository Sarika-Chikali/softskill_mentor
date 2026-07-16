import { z } from "zod";

export const organizationTypes = ["School", "College", "Corporate", "Other"] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[0-9+\-\s()]{7,15}$/.test(val), "Enter a valid phone number."),
  organizationType: z.enum(organizationTypes, {
    error: "Please select an organization type.",
  }),
  program: z.string().trim().optional(),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
