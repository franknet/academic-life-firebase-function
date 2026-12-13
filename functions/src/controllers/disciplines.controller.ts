import { Request, Response } from "express";
import { ZodError } from "zod";
import { ExtractRequestSchema, RequestHeadersSchema } from "../schemas/request.schema";
import { ExtractorService } from "../services/extractor.service";

export class DisciplinesController {
  public static async extract(req: Request, res: Response): Promise<void> {
    try {
      const headersValidation = RequestHeadersSchema.safeParse(req.headers);
      if (!headersValidation.success) {
        res.status(400).json({
          success: false,
          error: "Invalid request headers",
          details: headersValidation.error.flatten(),
        });
        return;
      }

      const payloadValidation = ExtractRequestSchema.safeParse(req.body);

      if (!payloadValidation.success) {
        res.status(400).json({
          success: false,
          error: "Invalid request payload",
          details: payloadValidation.error.flatten(),
        });
        return;
      }

      const extractedData = await ExtractorService.extractDisciplinesFromHtml(
        payloadValidation.data
      );
      extractedData["userId"] = headersValidation.data["x-user-id"];

      res.status(200).json({
        success: true,
        data: extractedData,
      });
    } catch (error: any) {
      console.error("Error extracting student portal data:", error);

      if (error instanceof ZodError) {
        res.status(422).json({
          success: false,
          error: "Schema validation failure during parsing",
          details: error.flatten(),
        });
        return;
      }

      res.status(500).json({
        success: false,
        error: error.message || "An unexpected error occurred while processing HTML",
      });
    }
  }
}
