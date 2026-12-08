import { z } from 'zod'

export const quoteIntentSchema = z.enum([
  'quote',
  'enquiry',
  'support',
  'suggestion',
  'custom',
  'other',
])

export const requirementSchema = z.enum([
  'interior',
  'exterior',
  'renovation',
  'smart-furniture',
])

export const quoteFormSchema = z.object({
  intent: quoteIntentSchema,
  name: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .min(8, 'Enter a valid mobile number')
    .max(20, 'Enter a valid mobile number'),
  email: z.string().trim().email('Enter a valid email address'),
  city: z.string().trim().min(2, 'Please enter your city or location'),
  requirement: z
    .string()
    .refine(
      (value) => requirementSchema.safeParse(value).success,
      'Select a requirement',
    ),
  message: z.string().trim().min(10, 'Please add a short message'),
  website: z.string().optional(),
})

export type QuoteFormValues = z.infer<typeof quoteFormSchema>

export const REQUIREMENT_OPTIONS = [
  { value: 'interior', label: 'Interior' },
  { value: 'exterior', label: 'Exterior' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'smart-furniture', label: 'Smart Furniture' },
] as const
