'use server';

import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  contactType: z.enum(['business', 'individual'], { required_error: "Please select an option."}),
  city: z.string().min(2, "City is required."),
  phone: z.string().min(10, "Please enter a valid phone number.").optional().or(z.literal('')),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
  interestedProducts: z.array(z.string()).optional(),
  subject: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export async function submitContactForm(data: ContactFormData) {
  try {
    // In a real app, you would send an email, save to a DB, etc.
    console.log('New Lead Submitted:', data);
    return { success: true, message: 'Thank you for your message! We will get back to you soon.' };
  } catch (error) {
    console.error('Form submission error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}
