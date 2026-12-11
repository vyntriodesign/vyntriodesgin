import { z } from 'zod';
import { isValidPhoneNumber } from 'libphonenumber-js';

export const PROJECT_TYPES = [
  'Website Design & Build',
  'E-Commerce Storefront',
  'Web Application / SaaS',
  '3D & Motion Experience',
  'Optimization & Retainer',
] as const;

export const BUDGET_RANGES = [
  '$5k – $15k',
  '$15k – $35k',
  '$35k – $75k',
  '$75k+',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];

export const enquiryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(80, 'Full name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address must be 254 characters or fewer.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required.')
    .refine((val) => isValidPhoneNumber(val), {
      message: 'Please enter a valid phone number with country code (e.g. +91 98765 43210).',
    }),
  company: z
    .string()
    .trim()
    .max(120, 'Company name must be 120 characters or fewer.')
    .optional()
    .default(''),
  projectType: z.enum(PROJECT_TYPES, {
    message: 'Please select a valid service.',
  }),
  budget: z.enum(BUDGET_RANGES, {
    message: 'Please select a valid budget range.',
  }),
  description: z
    .string()
    .trim()
    .min(30, 'Please share a project overview (at least 30 characters).')
    .max(2000, 'Project description must be 2,000 characters or fewer.'),
  website: z.string().max(0).optional().default(''),
});

export type EnquiryFormData = z.infer<typeof enquiryFormSchema>;

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormData | 'turnstile', string>>;

export type SubmissionStatus = 'IDLE' | 'VALIDATING' | 'SUBMITTING' | 'SUCCESS' | 'ERROR';

export interface EnquirySubmitResponse {
  ok: boolean;
  referenceId?: string;
  message?: string;
  partialDelivery?: boolean;
  error?: string;
}
