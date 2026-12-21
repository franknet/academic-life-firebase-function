import { z } from "zod";

export const ExtractRequestSchema = z.object({
  html: z.string().min(1, "HTML content is required and cannot be empty"),
  additionalInstructions: z.string().optional(),
});

export const RequestHeadersSchema = z.object({
  "x-user-id": z.string().min(1, "User ID is required"),
  "x-language": z.enum(["en", "pt"]).default("pt")
});

export type ExtractRequest = z.infer<typeof ExtractRequestSchema>;
export type RequestHeaders = z.infer<typeof RequestHeadersSchema>;


