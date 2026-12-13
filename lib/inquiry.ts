import { z } from "zod";
import { assessmentService, budgetOptions, undecidedService } from "@/content/inquiry";
import { services } from "@/content/services";

const optionalText = (length: number) => z.string().trim().max(length).optional().transform((value) => value || undefined);

const website = optionalText(240).refine((value) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Enter a website address beginning with https:// or http://.");

const serviceValues = new Set<string>([...services.map(({ id }) => id), assessmentService.id, undecidedService]);

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  business: optionalText(150),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  phone: optionalText(35),
  website,
  service: optionalText(80).refine((value) => !value || serviceValues.has(value), "Choose a service."),
  budget: z.union([z.enum(budgetOptions), z.literal("")], { error: "Choose a budget." }).optional().transform((value) => value || undefined),
  description: z.string().trim().min(20, "Tell us a little more about your project (at least 20 characters).").max(3000),
  startDate: z.union([z.iso.date(), z.literal("")]).optional().transform((value) => value || undefined),
  industry: z.enum(["restaurant", "retail", "clinic"]).optional(),
  sourceRoute: z.literal("/pricing").optional(),
  intent: z.literal("partner").optional(),
  faxNumber: z.string().max(200).optional(),
});
