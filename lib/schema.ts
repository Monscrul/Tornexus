import { z } from "zod";
import { available, undecidedInterest } from "./content";
export const sizes = ["1–10", "11–50", "51–200", "201–500", "501+"];
export const methods = ["Email", "Video call arranged by email"];
export const interests = [...available, undecidedInterest];
const text = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[^\x00-\x1f]+$/);
export const schema = z.strictObject({
  name: text,
  company: text,
  email: z.email().max(254),
  industry: text,
  size: z.enum(sizes),
  service: z.enum(interests),
  concerns: z.string().trim().min(10).max(1500),
  method: z.enum(methods),
  consent: z.literal("on"),
  website: z.literal(""),
});
