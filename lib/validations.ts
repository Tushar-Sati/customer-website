import { z } from "zod";

export const bookingFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Must be a valid 10-digit Indian mobile number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  address: z.string().min(10, "Address must be at least 10 characters"),
  landmark: z.string().optional(),
  city: z.string().min(2, "City is required"),
  pincode: z.string().regex(/^\d{6}$/, "Must be a valid 6-digit pincode"),
  tvBrand: z.string().min(1, "Please select a TV brand"),
  tvModel: z.string().optional(),
  tvSize: z.string().optional(),
  tvType: z.string().optional(),
  issueCategory: z.string().min(1, "Please select a service category"),
  issueDescription: z.string().optional(),
  preferredDate: z.date().optional(),
  preferredSlot: z.string().optional(),
  urgencyLevel: z.enum(["Normal", "Urgent", "Emergency"]).default("Normal"),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
