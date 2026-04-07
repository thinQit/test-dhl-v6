import { z } from "zod";

export const contactSubmissionSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  company: z.string().min(2, "Company is required").max(120),
  email: z.string().email("Valid email is required").max(254),
  phone: z.string().max(40).optional().or(z.literal("")),
  topic: z.string().min(2).max(100).optional(),
  shipmentType: z.string().min(2).max(100).optional(),
  avgWeeklyShipments: z.string().min(1).max(50).optional(),
  originCountry: z.string().min(2).max(100).optional(),
  destinationCountries: z.string().min(2).max(300).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export const trackingQuerySchema = z.object({
  trackingNumber: z
    .string()
    .min(8, "Tracking number must be at least 8 characters")
    .max(32, "Tracking number must be at most 32 characters")
    .regex(/^[A-Za-z0-9]+$/, "Tracking number must be alphanumeric"),
});

export type TrackingQueryInput = z.infer<typeof trackingQuerySchema>;
